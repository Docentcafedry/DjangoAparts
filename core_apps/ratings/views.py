from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.exceptions import PermissionDenied, ValidationError, NotFound
from django.contrib.auth import get_user_model
from rest_framework.response import Response
from core_apps.common.renderers import CustomJSONRenderer
from core_apps.profiles.models import Profile
from core_apps.ratings.serializers import RatingSerializer

User = get_user_model()


class RatingCreateAPIView(generics.CreateAPIView):
    serializer_class = RatingSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "rating"

    def create(self, request, *args, **kwargs):
        serializer: RatingSerializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        rated_user_username = serializer.validated_data.get("rated_user_username")

        try:
            rated_user = User.objects.get(username=rated_user_username)
        except User.DoesNotExist:
            raise NotFound(f"User with username {rated_user_username} does not exist")

        rating_user = request.user

        if rating_user == rated_user:
            raise PermissionDenied("You can't rate yourself")

        try:
            rated_user_occupation = rated_user.profile.occupation
            rating_user_occupation = rating_user.profile.occupation
        except Profile.DoesNotExist:
            raise ValidationError("Both users must have a valid occupation")

        if (
            rating_user_occupation == Profile.Occupation.TENANT
            and rated_user_occupation == Profile.Occupation.TENANT
        ):
            raise PermissionDenied("You cant rate a tenant")

        allowed_occupations = [
            Profile.Occupation.Carpenter,
            Profile.Occupation.Electrician,
            Profile.Occupation.Plumber,
            Profile.Occupation.HVAC,
            Profile.Occupation.Mason,
            Profile.Occupation.Roofer,
            Profile.Occupation.Painter,
        ]

        if (
            rating_user_occupation in allowed_occupations
            or rated_user_occupation not in allowed_occupations
        ):
            raise PermissionDenied(
                "Only tenant has permission to rate worker user, not conversely"
            )

        rating = serializer.save(rating_user=rating_user, rated_user=rated_user)

        serializer = self.get_serializer(rating)
        headers = self.get_success_headers(serializer.data)

        return Response(
            serializer.data, status=status.HTTP_201_CREATED, headers=headers
        )
