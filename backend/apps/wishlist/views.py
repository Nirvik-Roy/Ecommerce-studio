from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db import IntegrityError
from .models import WishlistItem
from .serializers import WishlistItemSerializer
from apps.products.models import ProductVariant


class WishlistListView(generics.ListAPIView):
    serializer_class = WishlistItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return WishlistItem.objects.filter(user=self.request.user).select_related(
            "variant__product"
        )


class AddToWishlistView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        variant_id = request.data.get("variant_id")
        if not variant_id:
            return Response(
                {"error": "variant_id is required."}, status=status.HTTP_400_BAD_REQUEST
            )

        try:
            variant = ProductVariant.objects.get(pk=variant_id, is_active=True)
        except ProductVariant.DoesNotExist:
            return Response(
                {"error": "Variant not found or inactive."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            item = WishlistItem.objects.create(user=request.user, variant=variant)
            return Response(
                WishlistItemSerializer(item).data, status=status.HTTP_201_CREATED
            )
        except IntegrityError:
            return Response(
                {"error": "Item already in wishlist."},
                status=status.HTTP_400_BAD_REQUEST,
            )


class RemoveFromWishlistView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            item = WishlistItem.objects.get(pk=pk, user=request.user)
        except WishlistItem.DoesNotExist:
            return Response(
                {"error": "Wishlist item not found."}, status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response({"message": "Item removed from wishlist."})


class ClearWishlistView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request):
        WishlistItem.objects.filter(user=request.user).delete()
        return Response({"message": "Wishlist cleared."})
