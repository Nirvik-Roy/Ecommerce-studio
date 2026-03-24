from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            "id",
            "variant",
            "product_name",
            "quantity",
            "unit_price",
            "total_price",
        ]
        read_only_fields = fields


class OrderListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "status",
            "payment_status",
            "subtotal",
            "total",
            "created_at",
        ]
        read_only_fields = fields


class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "status",
            "shipping_address",
            "billing_address",
            "subtotal",
            "tax",
            "shipping_cost",
            "total",
            "payment_status",
            "notes",
            "items",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields


class CheckoutSerializer(serializers.Serializer):
    shipping_address_id = serializers.IntegerField()
    billing_address_id = serializers.IntegerField()
    notes = serializers.CharField(required=False, allow_blank=True, default="")

    def validate_shipping_address_id(self, value):
        from apps.users.models import Address

        user = self.context["request"].user
        try:
            Address.objects.get(pk=value, user=user, type="shipping")
        except Address.DoesNotExist:
            raise serializers.ValidationError("Shipping address not found.")
        return value

    def validate_billing_address_id(self, value):
        from apps.users.models import Address

        user = self.context["request"].user
        try:
            Address.objects.get(pk=value, user=user, type="billing")
        except Address.DoesNotExist:
            raise serializers.ValidationError("Billing address not found.")
        return value
