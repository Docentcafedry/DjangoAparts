import React from "react";
import { CardDescription } from "../ui/card";
import Tooltip from "../Tooltip";
import { BookMarkedIcon, ThumbsUpIcon, ThumbsDownIcon } from "lucide-react";

interface PostActionProps {
	upvotesNumber: number | undefined;
	downVotesNumber: number | undefined;
	handleUpvote: () => void;
	handleDownVote: () => void;
	handleBookmarkPost: () => void;
	isUpvoteLoading: boolean;
	isDownvoteLoading: boolean;
	isBookmarkLoading: boolean;
}

export default function PostActions({
	upvotesNumber,
	downVotesNumber,
	handleUpvote,
	handleBookmarkPost,
	handleDownVote,
	isBookmarkLoading,
	isDownvoteLoading,
	isUpvoteLoading,
}: PostActionProps) {
	return (
		<CardDescription className="mt-2">
			<p className="flex items-center gap-2">
				<Tooltip position="right" content="Upvote this post">
					<button onClick={handleUpvote} disabled={isUpvoteLoading}>
						<ThumbsUpIcon className="tab-icon text-electricIndigo hidden sm:block"></ThumbsUpIcon>
					</button>
				</Tooltip>
				<span className="text-babyPowder text-xl">{upvotesNumber}</span>
				<Tooltip content="Downvote this post">
					<button onClick={handleDownVote} disabled={isDownvoteLoading}>
						<ThumbsDownIcon className="tab-icon text-electricIndigo hidden sm:block" />
					</button>
				</Tooltip>
				<span className="text-xl-font-baby">{downVotesNumber}</span>
				<Tooltip content="Bookmark this post">
					<button onClick={handleBookmarkPost} disabled={isBookmarkLoading}>
						<BookMarkedIcon className="tab-icon text-electricIndigo hidden sm:block" />
					</button>
				</Tooltip>
			</p>
		</CardDescription>
	);
}
