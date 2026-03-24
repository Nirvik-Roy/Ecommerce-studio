import django_filters
from .models import Product


class ProductFilter(django_filters.FilterSet):
    category = django_filters.CharFilter(field_name="category__slug")
    size = django_filters.CharFilter(method="filter_by_size")
    color = django_filters.CharFilter(method="filter_by_color")
    price_min = django_filters.NumberFilter(field_name="base_price", lookup_expr="gte")
    price_max = django_filters.NumberFilter(field_name="base_price", lookup_expr="lte")
    featured = django_filters.BooleanFilter(field_name="is_featured")
    material = django_filters.CharFilter(field_name="material", lookup_expr="icontains")

    class Meta:
        model = Product
        fields = [
            "category",
            "size",
            "color",
            "price_min",
            "price_max",
            "featured",
            "material",
        ]

    def filter_by_size(self, queryset, name, value):
        sizes = value.split(",")
        return queryset.filter(
            variants__size__in=sizes, variants__is_active=True
        ).distinct()

    def filter_by_color(self, queryset, name, value):
        colors = value.split(",")
        return queryset.filter(
            variants__color_name__in=colors, variants__is_active=True
        ).distinct()
