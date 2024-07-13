from django.shortcuts import render
from core_apps.posts.models import Post, Reply
from core_apps.posts.filters import PostFilter
from core_apps.posts.permissions import CanCreateOrEditPost
from core_apps.posts.serializers import (
    PopularTagSerializer,
    PostSerializer,
    DownvotePostSerializer,
    UpvotePostSerializer,
    ReplySerializer,
    TopPostSerializer,
    PostByTagSerializer,
)
from django.db.models import Count
from rest_framework import generics, status, permissions
from rest_framework.pagination import PageNumberPagination
from core_apps.common.renderers import CustomJSONRenderer
from django.contrib.contenttypes.models import ContentType
from core_apps.common.models import ContentView
from django.utils import timezone
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404


class StandardResultsSetPagination(PageNumberPagination):
    page_size = 9
    page_size_query_param = "page_size"
    max_page_size = 100


class PostListAPIView(generics.ListAPIView):
    serializer_class = PostSerializer
    filter_class = PostFilter
    pagination_class = StandardResultsSetPagination
    permission_classes = [permissions.AllowAny]
    renderer_classes = [CustomJSONRenderer]
    object_label = "posts"

    def get_queryset(self):
        return Post.objects.annotate(replies_count=Count("replies")).order_by(
            "-upvotes", "-created_at"
        )


class MyPostsListAPIView(generics.ListAPIView):
    serializer_class = PostSerializer
    filter_class = PostFilter
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "posts"

    def get_queryset(self):
        return (
            Post.objects.filter(author=self.request.user)
            .annotate(replies_count=Count("replies"))
            .order_by("-upvotes", "-created_at")
        )


class PostDetailAPIView(generics.RetrieveAPIView):
    serializer_class = PostSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "post"
    lookup_field = "slug"

    def get_queryset(self):
        return Post.objects.annotate(replies_count=Count("replies"))

    def get_object(self):
        queryset = self.get_queryset()
        filter_fields = {self.lookup_field: self.kwargs[self.lookup_field]}
        post = generics.get_object_or_404(queryset, **filter_fields)
        self.record_post_view(post)
        return post

    def record_post_view(self, post: Post):
        content_type = ContentType.objects.get_for_model(post)
        viewer_ip = self.get_client_ip()
        user = self.request.user

        obj, created = ContentView.objects.update_or_create(
            content_type=content_type,
            user=user,
            object_id=post.pk,
            viewer_ip=viewer_ip,
            defaults={"last_viewed": timezone.now()},
        )

    def get_client_ip(self):
        x_forwarded_for = self.request.META.get("HTTP_X_FORWARDED_FOR")
        if x_forwarded_for:
            ip = x_forwarded_for.split(",")[0]
        else:
            ip = self.request.META.get("REMOTE_ADDR")
        return ip


class PostCreateAPIView(generics.CreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    renderer_classes = [CustomJSONRenderer]
    permission_classes = [CanCreateOrEditPost]
    object_label = "post"

    def perform_create(self, serializer) -> None:
        serializer.save()


class PostUpdateAPIView(generics.UpdateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    renderer_classes = [CustomJSONRenderer]
    object_label = "post"
    permission_classes = [CanCreateOrEditPost]
    lookup_field = "slug"

    def get_object(self):
        post = super().get_object()
        if (
            post.author != self.request.user
            and self.request.user.is_superuser is not True
        ):
            raise PermissionError("You do not have any rights to update this post")
        return post

    def perform_update(self, serializer):
        super().perform_update(serializer)
        self.post_instance = serializer.instance

    def update(self, request, *args, **kwargs):
        super().update(request, *args, **kwargs)
        updated_post = Post.objects.annotate(replies_count=Count("replies")).get(
            pk=self.post_instance.pk
        )

        resp_data = self.get_serializer(updated_post).data
        return Response(resp_data)


class BookmarkPostAPIView(APIView):
    def patch(self, request, slug):
        user = request.user
        post = get_object_or_404(Post, slug=slug)

        if user in post.bookmarked_by.all():
            return Response(
                {"message": "Post already bookmarked"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        post.bookmarked_by.add(user)
        return Response(
            {"message": "Post successfully bookmarked"}, status=status.HTTP_200_OK
        )


class UnBookmarkPostAPIView(APIView):
    def patch(self, request, slug):
        user = request.user
        post = get_object_or_404(Post, slug=slug)

        if user not in post.bookmarked_by.all():
            return Response(
                {"message": "You haven't bookmarked this post yet"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        post.bookmarked_by.remove(user)
        return Response(
            {"message": "Post successfully unbookmarked"}, status=status.HTTP_200_OK
        )


class BookmarkedPostAPIView(generics.ListAPIView):
    serializer_class = PostSerializer
    filter_class = PostFilter
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "posts"

    def get_queryset(self):
        user = self.request.user
        return Post.objects.annotate(replies_count=Count("replies")).filter(
            bookmarked_by=user
        )


class ReplyCreateAPIView(generics.CreateAPIView):
    queryset = Reply.objects.all()
    serializer_class = ReplySerializer
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "reply"

    def perform_create(self, serializer):
        post_id = self.kwargs.get("post_id")
        post = get_object_or_404(Post, id=post_id)
        user = self.request.user
        serializer.save(author=user, post=post)


class ReplyListAPIView(generics.ListAPIView):
    queryset = Reply.objects.all()
    serializer_class = ReplySerializer
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "replies"

    def get_queryset(self):
        post_id = self.kwargs.get("post_id")
        return Reply.objects.filter(post__id=post_id).order_by("-created_at")


class UpvotePostAPIView(APIView):
    def patch(self, request, post_id):
        post = get_object_or_404(Post, id=post_id)
        serializer = UpvotePostSerializer(
            post, data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Successfully upvoted post"}, status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DownvotePostAPIView(APIView):
    def patch(self, request, post_id):
        post = get_object_or_404(Post, id=post_id)
        serializer = DownvotePostSerializer(post, data={}, context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Successfully downvoted post"}, status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PopularTagsListAPIView(generics.ListAPIView):
    serializer_class = PopularTagSerializer
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "top_posts_tags"

    def get_queryset(self):
        return Post.get_popular_tags()


class TopPostsListAPIView(generics.ListAPIView):
    serializer_class = TopPostSerializer
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "top_posts"

    def get_queryset(self):
        return Post.objects.annotate(
            replies_count=Count("replies"), view_count=Count("content_views")
        ).order_by("-upvotes", "-content_views", "-replies_count")[:6]


class PostsByTagListAPIView(generics.ListAPIView):
    serializer_class = PostByTagSerializer
    pagination_class = StandardResultsSetPagination
    renderer_classes = [CustomJSONRenderer]
    object_label = "posts"

    def get_queryset(self):
        tag_slug = self.kwargs.get("tag_slug")
        return Post.objects.filter(tag__slug=tag_slug).annotate(
            replies_count=Count("replies")
        )
