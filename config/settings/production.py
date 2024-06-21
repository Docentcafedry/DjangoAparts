from os import getenv, path
from dotenv import load_dotenv
from .base import *
from .base import BASE_DIR

local_env_file = path.join(BASE_DIR / ".envs" / ".env.local")

if path.isfile(local_env_file):
    load_dotenv(local_env_file)


SECRET_KEY = getenv("DJANGO_SECRET_KEY")

# SECURITY WARNING: don't run with debug turned on in production!

ALLOWED_HOSTS = []


ADMIN_URL = getenv("ADMIN_URL")
ADMINS = [("Omni Alexey Vlasenko", "lesba.vlasenko.97@gmail.com"),]