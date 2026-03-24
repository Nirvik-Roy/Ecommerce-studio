from .base import *

DEBUG = True

ALLOWED_HOSTS = ["*"]

# CORS - allow all in development
CORS_ALLOW_ALL_ORIGINS = True

# Email console backend for development
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"
