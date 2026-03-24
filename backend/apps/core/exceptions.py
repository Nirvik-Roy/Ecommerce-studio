from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    """Custom exception handler for consistent error responses."""
    response = exception_handler(exc, context)

    if response is not None:
        response.data = {
            "status": "error",
            "message": response.data.get("detail", "An error occurred")
            if isinstance(response.data, dict)
            else str(response.data),
            "errors": response.data
            if not isinstance(response.data, dict) or "detail" not in response.data
            else None,
        }

    return response
