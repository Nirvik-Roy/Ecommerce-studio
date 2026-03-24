from django.urls import path
from . import views

app_name = "products"

urlpatterns = [
    path("categories/", views.CategoryListView.as_view(), name="category-list"),
    path(
        "categories/<slug:slug>/",
        views.CategoryDetailView.as_view(),
        name="category-detail",
    ),
    path(
        "featured/", views.FeaturedProductListView.as_view(), name="featured-products"
    ),
    path("search/", views.ProductSearchView.as_view(), name="product-search"),
    path("<slug:slug>/", views.ProductDetailView.as_view(), name="product-detail"),
    path("", views.ProductListView.as_view(), name="product-list"),
]
