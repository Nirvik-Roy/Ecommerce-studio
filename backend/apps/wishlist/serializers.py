from rest_framework import serializers
from .models import WishlistItem
from apps.products.models import ProductVariant
from apps.products.serializers import ProductVariantSerializer


class WishlistItemSerializer(serializers.ModelSerializer):
    variant = ProductVariantSerializer(read_only=True)
    variant_id = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.filter(is_active=True),
        source="variant",
        write_only=True,
    )

    class Meta:
        model = WishlistItem
        fields = ["id", "variant", "variant_id", "added_at"]
        read_only_fields = ["id", "added_at"]
