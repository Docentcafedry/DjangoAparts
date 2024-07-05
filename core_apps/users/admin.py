from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth import get_user_model
from core_apps.users.forms import UserChangeForm, UserCreationForm
from django.utils.translation import gettext_lazy as _

User = get_user_model()


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    form = UserChangeForm
    add_form = UserCreationForm

    list_display = [
        "pkid",
        "username",
        "email",
        "first_name",
        "last_name",
        "is_superuser",
        "is_active",
    ]

    list_filter = ["is_superuser"]
    list_display_links = ["pkid", "email", "username"]
    ordering = ["pkid"]

    fieldsets = [
        ("Credential", {"fields": ["email", "password"]}),
        ("Personal info", {"fields": ["first_name", "last_name", "username"]}),
        ("Permissions", {"fields": ["is_superuser"]}),
    ]
    search_fields = ["email"]
    fieldsets = (
        (_("Login Credentials"), {"fields": ("email", "password")}),
        (_("Personal info"), {"fields": ("first_name", "last_name", "username")}),
        (
            _("Permissions and Groups"),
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
        (_("Important Dates"), {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "username",
                    "email",
                    "first_name",
                    "last_name",
                    "password1",
                    "password2",
                ),
            },
        ),
    )
