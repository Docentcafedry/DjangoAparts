import logging
from typing import Any

from django.http import Http404
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.request import Request
from rest_framework.response import Response
from django.contrib.contenttypes.models import ContentType
from django.core.exceptions import ObjectDoesNotExist

from core_apps.apartments.models import Apartment
from core_apps.common.models import ContentView
from core_apps.common.renderers import CustomJSONRenderer
from .emails import send_issue_confirmation_email, send_issue_resolved_email
from .models import Issue
from .serializers import IssueSerializer, IssueStatusUpdateSerializer


logger = logging.getLogger(__name__)


class IsStaffOrSuperUser(permissions.BasePermission):
    def __init__(self):
        self.message = None

    def has_permission(self, request, view):
        is_authorised = (
            request.user
            and request.user.is_authenticated
            and (request.user.is_staff or request.user.is_superuser)
        )

        if not is_authorised:
            self.message = "Access to this information is restricted only for staff and admin users only!"

        return is_authorised


class IssueListAPIView(generics.ListAPIView):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer
    renderer_classes = [CustomJSONRenderer]
    permission_classes = [IsStaffOrSuperUser]
    object_label = "issues"


class AssignedIssuesListView(generics.ListAPIView):
    serializer_class = IssueSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "assigned_issues"

    def get_queryset(self):
        user = self.request.user
        return Issue.objects.filter(assigned_to=user)


class MyIssuesListAPIView(generics.ListAPIView):
    serializer_class = IssueSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "my_issues"

    def get_queryset(self):
        user = self.request.user
        return Issue.objects.filter(reported_by=user)


class IssueCreateAPIView(generics.CreateAPIView):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "issue"

    def perform_create(self, serializer: IssueSerializer):
        apartment_id = self.kwargs.get("apartment_id")

        if not apartment_id:
            raise ValidationError("You must provide apartment id!")

        try:
            apartment = Apartment.objects.get(id=apartment_id, tenant=self.request.user)
        except ObjectDoesNotExist:
            raise PermissionDenied(
                "You do not have rights to issue this apartment or there is no such apartment!"
            )
        issue = serializer.save(reported_by=self.request.user, apartment=apartment)

        send_issue_confirmation_email(issue=issue)


class IssueDetailAPIView(generics.RetrieveAPIView):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer
    lookup_field = "id"
    renderer_classes = [CustomJSONRenderer]
    object_label = "issue"

    def get_object(self):
        issue = super().get_object()
        user = self.request.user

        if not (
            issue.reported_by == user
            or user.is_superuser
            or user.is_staff
            or issue.assigned_to == user
        ):
            raise PermissionDenied("You do not have rights to view this issue!")
        self.record_issue_view(issue)
        return issue

    def record_issue_view(self, issue):
        content_type = ContentType.objects.get_for_model(issue)
        viewer_ip = self.get_viewer_ip()
        user = self.request.user

        obj, created = ContentView.objects.update_or_create(
            content_type=content_type,
            object_id=issue.pk,
            viewer_ip=viewer_ip,
            defaults={"last_viewed": timezone.now()},
        )

    def get_viewer_ip(self):
        x_forwared_for = self.request.META.get("HTTP_X_FORWARED_FOR")
        if x_forwared_for:
            viewer_ip = x_forwared_for.split(",")[0]
        else:
            viewer_ip = self.request.META.get("REMOTE_ADDR")
        return viewer_ip


class IssueUpdateAPIView(generics.UpdateAPIView):
    queryset = Issue.objects.all()
    lookup_field = "id"
    serializer_class = IssueStatusUpdateSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "issue"

    def get_object(self) -> Issue:
        issue = super().get_object()
        user = self.request.user

        if not (user.is_staff or user == issue.assigned_to):
            logger.warning(
                f"Unauthorized issue status update attempt by user {user.get_full_name} on issue {issue.title}"
            )
            raise PermissionDenied("You do not have permission to update the issue")
        send_issue_resolved_email(issue)
        return issue


class IssueDeleteAPIView(generics.DestroyAPIView):
    queryset = Issue.objects.all()
    lookup_field = "id"
    serializer_class = IssueSerializer

    def get_object(self) -> Issue:
        try:
            issue = super().get_object()
        except Http404:
            raise Http404("Issue not found") from None
        user = self.request.user
        if not (user == issue.reported_by or user.is_staff):
            logger.warning(
                f"Unauthorized delete attempt by user {user.get_full_name} on issue {issue.title}"
            )
            raise PermissionDenied("You do not have permission to delete this issue")
        return issue

    def delete(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        super().delete(request, *args, **kwargs)
        return Response(status=status.HTTP_204_NO_CONTENT)
