from django.apps import apps
from django.contrib.auth.models import UserManager as DjangoUserManager
from django.utils.translation import gettext_lazy as _
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.contrib.auth.models import make_password


def validate_email_address(email: str):
    try:
        validate_email(email)
    except ValidationError:
        raise ValidationError(_("Bad email was provided"))


class UserManager(DjangoUserManager):
    def _create_user(self, username: str, email: str, password: str, **extra_fields):
        email = self.normalize_email(email)
        validate_email_address(email)
        global_user_model = apps.get_model(
            self.model._meta.app_label, self.model._meta.object_name
        )
        username = global_user_model.normalize_username(username)
        user = self.model(username=username, email=email, **extra_fields)
        user.password = make_password(password)
        user.save()
        return user

    def create_user(self, username: str, email: str, password: str, **extra_fields):
        if not username or not email or not password:
            raise ValueError(_("Username, Email, Password must be provided"))
        extra_fields.setdefault("is_staff", False)
        extra_fields.setdefault("is_superuser", False)
        return self._create_user(
            username=username, email=email, password=password, **extra_fields
        )

    def create_superuser(
        self, username: str, email: str, password: str, **extra_fields
    ):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError(_("Superuser must have attribute is_staff True"))
        if extra_fields.get("is_superuser") is not True:
            raise ValueError(_("Superuser must have attribute is_staff True"))
        return self._create_user(
            username=username, email=email, password=password, **extra_fields
        )
