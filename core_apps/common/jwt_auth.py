import logging
from rest_framework_simplejwt.authentication import JWTAuthentication, AuthUser
from django.conf import settings
from rest_framework.request import Request
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import Token
from typing import Optional, Tuple

logger = logging.getLogger(__name__)


class CookieAuthentication(JWTAuthentication):
    def authenticate(self, request: Request) -> Optional[Tuple[AuthUser, Token]]:
        header = self.get_header(request)
        raw_token = None

        if header:
            raw_token = self.get_raw_token(header=header)
        elif settings.COOKIE_NAME in request.COOKIES:
            raw_token = request.COOKIES.get(settings.COOKIE_NAME)

        if raw_token is not None:
            try:
                validated_token = self.get_validated_token(raw_token)
                return self.get_user(validated_token), validated_token
            except TokenError as err:
                logger.error(f"Error occured while process of authentication: {err}")
        return None
