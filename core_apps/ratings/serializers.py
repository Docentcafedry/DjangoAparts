from core_apps.ratings.models import Rating
from rest_framework import serializers


class RatingSerializer(serializers.ModelSerializer):
    rated_user_username = serializers.CharField(write_only=True)

    class Meta:
        model = Rating
        fields = ["id", "rated_user_username", "rating", "comment"]
        read_only_fields = ["id"]

    def create(self, validated_data):
        validated_data.pop("rated_user_username")
        rating = Rating.objects.create(**validated_data)
        return rating
