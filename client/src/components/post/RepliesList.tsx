import { Reply } from "@/types";
import { useTheme } from "next-themes";
import { Avatar, AvatarImage } from "../ui/avatar";
import { formatDistanceToNow, parseISO } from "date-fns";

interface ReplyProps {
	reply: Reply;
}

export default function RepliesList({ reply }: ReplyProps) {
	const { theme } = useTheme();
	return (
		<div className="flex items-center gap-3">
			<Avatar>
				<AvatarImage
					src={
						reply.avatar ??
						(theme === "dark"
							? "/assets/icons/user-profile-circle.svg"
							: "/assets/icons/user-profile-light-circle.svg")
					}
					alt="Author's avatar"
					className="border-electricIndigo dark:border-pumpkin rounded-full border-2"
					width={35}
					height={35}
				></AvatarImage>
			</Avatar>
			<div>
				<p className="flex items-center gap-2">
					<span className="dark:text-platinum font-semibold">
						@{reply.author_username}
					</span>
					<span className="text-electricIndigo text-lg dark:text-lime-500">
						{formatDistanceToNow(parseISO(reply.created_at), {
							addSuffix: true,
						})}
					</span>
				</p>
				<p className="dark:text-platinum text-lg">{reply.body}</p>
			</div>
		</div>
	);
}
