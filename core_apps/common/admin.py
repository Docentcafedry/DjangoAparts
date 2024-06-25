from django.contrib import admin
from core_apps.common.models import ContentView
from django.contrib.contenttypes.admin import GenericTabularInline


@admin.register(ContentView)
class ContentViewAdmin(admin.ModelAdmin):
    list_display = ["content_object", "user", "viewer_ip", "created_at"]


class ContentViewInline(GenericTabularInline):
    model = ContentView
    extra = 0
    readonly_fields = ["user", "viewer_ip", "created_at"]
