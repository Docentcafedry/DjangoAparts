import { MessageCircleMoreIcon } from "lucide-react";
import TagList from "../TagList";
import { CardFooter } from "../ui/card";
import { getRepliesText } from "@/types/getRepliesText";

interface PostFooterProps {
	tags: string[] | undefined;
	replies_count: number | undefined;
}

export default function PostFooter({ tags, replies_count }: PostFooterProps) {
	return (
		<CardFooter className="border-b-eerieBlack dark:text-platinum flex items-center justify-between border-b border-dashed">
			<TagList tags={tags ?? []}></TagList>
			<div className="flex items-center gap-2">
				<MessageCircleMoreIcon className="tab-icon text-electricIndigo"></MessageCircleMoreIcon>
				<p>{getRepliesText(replies_count)}</p>
			</div>
		</CardFooter>
	);
}
