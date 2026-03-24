from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Address


class AddressInline(admin.TabularInline):
    model = Address
    extra = 0


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ["email", "username", "is_verified", "is_staff", "date_joined"]
    list_filter = ["is_verified", "is_staff", "is_active"]
    search_fields = ["email", "username"]
    ordering = ["-date_joined"]
    inlines = [AddressInline]

    fieldsets = (
        (None, {"fields": ("email", "username", "password")}),
        ("Personal info", {"fields": ("phone_number", "date_of_birth", "is_verified")}),
        (
            "Permissions",
            {
                "fields": (
                    "is_active",
                    "is_staff",
                    "is_superuser",
                    "groups",
                    "user_permissions",
                )
            },
        ),
    )

    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": ("email", "username", "password1", "password2"),
            },
        ),
    )


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ["user", "type", "full_name", "city", "state", "is_default"]
    list_filter = ["type", "country", "is_default"]
    search_fields = ["full_name", "city", "user__email"]
