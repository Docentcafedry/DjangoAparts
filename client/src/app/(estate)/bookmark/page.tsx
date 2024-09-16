import BookmarkedPostsCards from "@/components/cards/BookmarkedPostsCards";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Alpha Apartments | Bookmarks",
	description: "Authenticated users can see the posts they have bookmarked",
};

export default function BookmarkedPostsPage() {
	return (
		<div>
			<BookmarkedPostsCards />
		</div>
	);
}
