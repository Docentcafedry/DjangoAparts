import PostTagsCards from "@/components/cards/PostTagsCards";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: " Alpha Apartments | Post Tags",
	description: "Authenticated users can see the tags details of a post",
};

interface SlugParamsProps {
	params: {
		tagSlug: string;
	};
}

export default function TagPostsPage({ params }: SlugParamsProps) {
	return (
		<div>
			<PostTagsCards params={params}></PostTagsCards>
		</div>
	);
}
