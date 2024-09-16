"use client";
import React from "react";
import { ChevronRight } from "lucide-react";
import {
	useGetTopPostsQuery,
	useGetPopularTagsQuery,
} from "@/lib/redux/features/posts/postApiSlice";
import Link from "next/link";

export default function RightNavBar() {
	const { data, isLoading } = useGetTopPostsQuery();
	const { data: tagsData, isLoading: isLoadingTas } = useGetPopularTagsQuery();
	const topPosts = data?.top_posts.results;
	return (
		<section className="bg-baby_rich line-border custom-scrollbar shadow-platinum sticky right-0 top-0 flex h-screen w-[280px] flex-col justify-between overflow-auto border-1 p-6 pt-36 max-xl:hidden dark:shadow-none">
			<div>
				<h3 className="h3-semibold dark:text-platinum">Top Posts</h3>
				<div className="mt-7 flex flex-col gap-[30px] w-full">
					{topPosts && topPosts.length > 0 ? (
						topPosts.map((post) => (
							<Link
								key={post.id}
								href={`/post/${post.slug}`}
								className="flex cursor-pointer items-center justify-between gap-7"
							>
								<p className="hover:text-electricIndigo dark:text-platinum dark:hover:text-lime-500">
									{post.title.length > 20
										? post.title.substring(0, 20)
										: post.title}
									<ChevronRight className="tab-icon text-pumpkin"></ChevronRight>
								</p>
							</Link>
						))
					) : (
						<p className="h2-semibold dark:text-lime-500">No Top Post Found</p>
					)}
				</div>
			</div>
			<div>
				<h3 className="h3-semibold dark:text-lime-500">Popular Tags</h3>
				<div className="mt-7 flex w-full flex-col gap-[30px]">
					{tagsData && tagsData.popular_tags.results.length > 0 ? (
						tagsData?.popular_tags.results.slice(0, 5).map((tag) => (
							<Link
								key={tag.slug}
								href={`/tags/${tag.slug}`}
								className="flex cursor-pointer items-center gap-2"
							>
								<div className="flex items-center gap-2">
									<span className="hover:text-electricIndigo dark:text-platinum dark:hover:text-pumpkin">
										{tag.name}
									</span>
									<span className="dark:text-platinum">({tag.post_count})</span>
								</div>
								<ChevronRight className="tab-icon text-pumpkin"></ChevronRight>
							</Link>
						))
					) : (
						<p className="h2-semibold dark:text-lime-500">
							No Popular Tags Found
						</p>
					)}
				</div>
			</div>
		</section>
	);
}
