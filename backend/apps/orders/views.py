from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db import transaction
from decimal import Decimal
from .models import Order, OrderItem
from .serializers import OrderListSerializer, OrderDetailSerializer, CheckoutSerializer
from apps.cart.models import Cart
from apps.users.models import Address


class CheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        serializer = CheckoutSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)

        # Get user's cart
        cart = Cart.objects.filter(user=request.user).first()
        if not cart or not cart.items.exists():
            return Response(
                {"error": "Cart is empty."}, status=status.HTTP_400_BAD_REQUEST
            )

        # Get addresses
        shipping_address = Address.objects.get(
            pk=serializer.validated_data["shipping_address_id"]
        )
        billing_address = Address.objects.get(
            pk=serializer.validated_data["billing_address_id"]
        )

        # Validate stock and calculate totals
        cart_items = cart.items.select_related("variant__product").all()
        order_items_data = []
        subtotal = Decimal("0.00")

        for cart_item in cart_items:
            variant = cart_item.variant

            # Check stock (with lock to prevent race conditions)
            variant = type(variant).objects.select_for_update().get(pk=variant.pk)
            if variant.stock_quantity < cart_item.quantity:
                return Response(
                    {
                        "error": f"Insufficient stock for {variant.product.name} ({variant.size}/{variant.color_name}). Only {variant.stock_quantity} available."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            item_total = variant.effective_price * cart_item.quantity
            subtotal += item_total

            order_items_data.append(
                {
                    "variant": variant,
                    "product_name": f"{variant.product.name} - {variant.size} / {variant.color_name}",
                    "quantity": cart_item.quantity,
                    "unit_price": variant.effective_price,
                    "total_price": item_total,
                }
            )

        # Calculate totals
        tax = subtotal * Decimal("0.08")  # 8% tax rate (configurable)
        shipping_cost = (
            Decimal("0.00") if subtotal >= Decimal("100.00") else Decimal("9.99")
        )
        total = subtotal + tax + shipping_cost

        # Create order
        order = Order.objects.create(
            user=request.user,
            shipping_address={
                "full_name": shipping_address.full_name,
                "street": shipping_address.street,
                "city": shipping_address.city,
                "state": shipping_address.state,
                "zip_code": shipping_address.zip_code,
                "country": shipping_address.country,
            },
            billing_address={
                "full_name": billing_address.full_name,
                "street": billing_address.street,
                "city": billing_address.city,
                "state": billing_address.state,
                "zip_code": billing_address.zip_code,
                "country": billing_address.country,
            },
            subtotal=subtotal,
            tax=tax,
            shipping_cost=shipping_cost,
            total=total,
            notes=serializer.validated_data.get("notes", ""),
        )

        # Create order items and decrement stock
        for item_data in order_items_data:
            OrderItem.objects.create(order=order, **item_data)
            item_data["variant"].stock_quantity -= item_data["quantity"]
            item_data["variant"].save()

        # Clear cart
        cart.items.all().delete()

        return Response(
            OrderDetailSerializer(order).data, status=status.HTTP_201_CREATED
        )


class OrderListView(generics.ListAPIView):
    serializer_class = OrderListSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)


class OrderDetailView(generics.RetrieveAPIView):
    serializer_class = OrderDetailSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "order_number"

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)


class CancelOrderView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request, order_number):
        try:
            order = Order.objects.get(order_number=order_number, user=request.user)
        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND
            )

        if order.status not in ["pending", "confirmed"]:
            return Response(
                {"error": "Order cannot be cancelled in its current status."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Restore stock
        for item in order.items.all():
            if item.variant:
                item.variant.stock_quantity += item.quantity
                item.variant.save()

        order.status = "cancelled"
        order.save()

        return Response(
            {
                "message": "Order cancelled successfully.",
                "order_number": order.order_number,
                "status": order.status,
            }
        )
