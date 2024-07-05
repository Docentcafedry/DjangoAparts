from rest_framework import generics
from rest_framework import serializers
from core_apps.reports.models import Report
from core_apps.reports.serializers import ReportSerializer
from core_apps.common.renderers import CustomJSONRenderer


class ReportCreateAPIView(generics.CreateAPIView):
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "report"

    def perform_create(self, serializer: serializers.Serializer):
        serializer.save(reported_by=self.request.user)


class ReportListAPIView(generics.ListAPIView):
    serializer_class = ReportSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "reports"

    def get_queryset(self):
        user = self.request.user
        return Report.objects.filter(reported_by=user)
