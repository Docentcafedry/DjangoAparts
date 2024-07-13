from django.urls import path
from core_apps.posts.views import (
    BookmarkedPostAPIView,
    UnBookmarkPostAPIView,
    PostListAPIView,
    PostCreateAPIView,
    PostDetailAPIView,
    PostUpdateAPIView,
    ReplyListAPIView,
    ReplyCreateAPIView,
    BookmarkPostAPIView,
    UpvotePostAPIView,
    DownvotePostAPIView,
    MyPostsListAPIView,
    PopularTagsListAPIView,
    TopPostsListAPIView,
    PostsByTagListAPIView,
)

urlpatterns = [
    path("", PostListAPIView.as_view(), name="post-list"),
    path("tags/<str:tag_slug>/", PostsByTagListAPIView.as_view(), name="post-list-tag"),
    path("top-posts/", TopPostsListAPIView.as_view(), name="top-posts"),
    path("popular-tags/", PopularTagsListAPIView.as_view(), name="popular-tags-posts"),
    path("create/", PostCreateAPIView.as_view(), name="create-post"),
    path("my-posts/", MyPostsListAPIView.as_view(), name="my-posts"),
    path("<slug:slug>/", PostDetailAPIView.as_view(), name="post-detail"),
    path("<slug:slug>/update/", PostUpdateAPIView.as_view(), name="post-update"),
    path("<slug:slug>/bookmark/", BookmarkPostAPIView.as_view(), name="bookmark-post"),
    path(
        "<slug:slug>/unbookmark/",
        UnBookmarkPostAPIView.as_view(),
        name="unbookmark-post",
    ),
    path("bookmarked/posts/", BookmarkedPostAPIView.as_view(), name="bookmarked-posts"),
    path("<uuid:post_id>/replies/", ReplyListAPIView.as_view(), name="post-relies"),
    path(
        "<uuid:post_id>/create/reply/",
        ReplyCreateAPIView.as_view(),
        name="create-reply",
    ),
    path("<uuid:post_id>/upvote/", UpvotePostAPIView.as_view(), name="upvote-post"),
    path(
        "<uuid:post_id>/downvote/", DownvotePostAPIView.as_view(), name="downvote-post"
    ),
]
