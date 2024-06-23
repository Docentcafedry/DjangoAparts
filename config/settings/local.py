from os import getenv, path
from dotenv import load_dotenv
from .base import *
from .base import BASE_DIR

local_env_file = path.join(BASE_DIR / ".envs" / ".env.local")

if path.isfile(local_env_file):
    load_dotenv(local_env_file)


LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {
        "verbose": {
            "format": "%(levelname)s %(name)-12s %(asctime)s %(module)s %(process)d %(thread)d %(message)s"
        }
    },
    "handlers": {
        "console": {
            "level": "DEBUG",
            "class": "logging.StreamHandler",
            "formatter": "verbose",
        }
    },
    "root": {"level": "INFO", "handlers": ["console"]},
}


SITE_NAME = getenv("SITE_NAME")
SECRET_KEY = getenv("DJANGO_SECRET_KEY", "hwoyL4jVkW_yhJX56yG5ldUSpYdHHyzkFuSAZK7aGSRDMxKOWv8")

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True

ALLOWED_HOSTS = ["localhost", "127.0.0.1", "0.0.0.0"]

CORS_ALLOWED_ORIGINS = [
    'http://localhost:8080',
]



EMAIL_BACKEND = 'djcelery_email.backends.CeleryEmailBackend'
ADMIN_URL = getenv("ADMIN_URL")
EMAIL_HOST = getenv("EMAIL_HOST")
EMAIL_PORT = getenv("EMAIL_HOST")
DEFAULT_FROM_EMAIL = getenv("DEFAULT_FROM_EMAIL")
DOMAIN = getenv("DOMAIN")