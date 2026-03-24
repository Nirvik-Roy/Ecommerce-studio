from rest_framework.permissions import BasePermission


class IsOwner(BasePermission):
    """Allow access only to the owner of the object."""

    def has_object_permission(self, request, view, obj):
        return obj.user == request.user


class IsStaff(BasePermission):
    """Allow access only to staff users."""

    def has_permission(self, request, view):
        return request.user and request.user.is_staff
