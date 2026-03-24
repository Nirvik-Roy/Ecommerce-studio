from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db import transaction
from .models import Cart, CartItem
from apps.products.models import ProductVariant
from .serializers import CartSerializer, AddToCartSerializer


def get_or_create_cart(request):
    """Get or create cart for user or session."""
    if request.user.is_authenticated:
        cart, created = Cart.objects.get_or_create(user=request.user, session_key="")
    else:
        session_key = request.session.session_key
        if not session_key:
            request.session.create()
            session_key = request.session.session_key
        cart, created = Cart.objects.get_or_create(session_key=session_key, user=None)
    return cart


class CartView(generics.RetrieveAPIView):
    serializer_class = CartSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        return get_or_create_cart(self.request)


class AddToCartView(APIView):
    permission_classes = [AllowAny]

    @transaction.atomic
    def post(self, request):
        serializer = AddToCartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cart = get_or_create_cart(request)
        variant_id = serializer.validated_data["variant_id"]
        quantity = serializer.validated_data["quantity"]

        variant = ProductVariant.objects.get(pk=variant_id)

        # Check stock
        existing_item = CartItem.objects.filter(cart=cart, variant=variant).first()
        total_quantity = quantity + (existing_item.quantity if existing_item else 0)

        if variant.stock_quantity < total_quantity:
            return Response(
                {"error": f"Only {variant.stock_quantity} items available in stock."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if existing_item:
            existing_item.quantity = total_quantity
            existing_item.save()
            item = existing_item
        else:
            item = CartItem.objects.create(
                cart=cart, variant=variant, quantity=quantity
            )

        return Response(
            {
                "message": "Item added to cart.",
                "item_id": item.id,
                "quantity": item.quantity,
                "cart_total": str(cart.subtotal),
            },
            status=status.HTTP_201_CREATED,
        )


class UpdateCartItemView(APIView):
    permission_classes = [AllowAny]

    @transaction.atomic
    def patch(self, request, pk):
        cart = get_or_create_cart(request)

        try:
            item = CartItem.objects.get(pk=pk, cart=cart)
        except CartItem.DoesNotExist:
            return Response(
                {"error": "Cart item not found."}, status=status.HTTP_404_NOT_FOUND
            )

        quantity = request.data.get("quantity")
        if quantity is None or quantity < 1:
            return Response(
                {"error": "Quantity must be at least 1."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if item.variant.stock_quantity < quantity:
            return Response(
                {
                    "error": f"Only {item.variant.stock_quantity} items available in stock."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        item.quantity = quantity
        item.save()

        return Response(
            {
                "message": "Cart item updated.",
                "item_id": item.id,
                "quantity": item.quantity,
                "cart_total": str(cart.subtotal),
            }
        )


class RemoveFromCartView(APIView):
    permission_classes = [AllowAny]

    def delete(self, request, pk):
        cart = get_or_create_cart(request)

        try:
            item = CartItem.objects.get(pk=pk, cart=cart)
        except CartItem.DoesNotExist:
            return Response(
                {"error": "Cart item not found."}, status=status.HTTP_404_NOT_FOUND
            )

        item.delete()

        return Response(
            {
                "message": "Item removed from cart.",
                "cart_total": str(cart.subtotal),
            }
        )


class ClearCartView(APIView):
    permission_classes = [AllowAny]

    def delete(self, request):
        cart = get_or_create_cart(request)
        cart.items.all().delete()

        return Response({"message": "Cart cleared."})


class MergeCartView(APIView):
    """Merge guest cart into user cart on login."""

    def post(self, request):
        if not request.user.is_authenticated:
            return Response(
                {"error": "Authentication required."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        session_key = request.session.session_key
        if not session_key:
            return Response({"message": "No guest cart to merge."})

        guest_cart = Cart.objects.filter(session_key=session_key, user=None).first()
        if not guest_cart:
            return Response({"message": "No guest cart to merge."})

        user_cart, _ = Cart.objects.get_or_create(user=request.user, session_key="")

        with transaction.atomic():
            for guest_item in guest_cart.items.all():
                existing = CartItem.objects.filter(
                    cart=user_cart, variant=guest_item.variant
                ).first()
                if existing:
                    existing.quantity += guest_item.quantity
                    existing.save()
                else:
                    CartItem.objects.create(
                        cart=user_cart,
                        variant=guest_item.variant,
                        quantity=guest_item.quantity,
                    )
            guest_cart.delete()

        return Response(
            {
                "message": "Cart merged successfully.",
                "cart_total": str(user_cart.subtotal),
            }
        )
