from django.urls import path
from . import views

app_name = "wishlist"

urlpatterns = [
    path("", views.WishlistListView.as_view(), name="wishlist-list"),
    path("add/", views.AddToWishlistView.as_view(), name="add-to-wishlist"),
    path(
        "<int:pk>/", views.RemoveFromWishlistView.as_view(), name="remove-from-wishlist"
    ),
    path("clear/", views.ClearWishlistView.as_view(), name="clear-wishlist"),
]
