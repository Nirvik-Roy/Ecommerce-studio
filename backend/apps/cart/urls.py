from django.urls import path
from . import views

app_name = "cart"

urlpatterns = [
    path("", views.CartView.as_view(), name="cart-detail"),
    path("items/", views.AddToCartView.as_view(), name="add-to-cart"),
    path(
        "items/<int:pk>/", views.UpdateCartItemView.as_view(), name="update-cart-item"
    ),
    path(
        "items/<int:pk>/remove/",
        views.RemoveFromCartView.as_view(),
        name="remove-from-cart",
    ),
    path("clear/", views.ClearCartView.as_view(), name="clear-cart"),
    path("merge/", views.MergeCartView.as_view(), name="merge-cart"),
]
