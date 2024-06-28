from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth import get_user_model
from core_apps.users.forms import UserChangeForm, UserCreationForm

User = get_user_model()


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
    add_fieldsets = [
        (
            None,
            {
                "classes": ["wide"],
                "fields": ["email", "password"],
            },
        ),
    ]


admin.site.register(User, UserAdmin)
