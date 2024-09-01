import React from "react";
import { useGetUserProfileQuery } from "@/lib/redux/features/users/UsersApiSlice";
import { useGetSinglePostsQuery } from "@/lib/redux/features/posts/postApiSlice";
import { CardContent, CardDescription } from "../ui/card";
import Link from "next/link";
import { Button } from "../ui/button";

interface PostBodyProps {
	body: string | undefined;
	slug: string | undefined;
}

export default function PostBody({ body, slug }: PostBodyProps) {
	const { data: currentUser } = useGetUserProfileQuery();
	const { data } = useGetSinglePostsQuery(slug || "");

	const canUpdate =
		data?.post.author_username === currentUser?.profile.username;
	return (
		<CardContent className="border-b-eerieBlack dark:border-gray border-b border-dashed">
			<CardDescription className="mt-3">
				<div className="flex items-center space-x-2">
					<span className="text-lg-font-baby">{body}</span>
				</div>
				{canUpdate && (
					<Link href={`/post/update-post/${slug}`}>
						<Button className="lime-gradient text-babyPowder mt-3.5">
							Update Post
						</Button>
					</Link>
				)}
			</CardDescription>
		</CardContent>
	);
}
