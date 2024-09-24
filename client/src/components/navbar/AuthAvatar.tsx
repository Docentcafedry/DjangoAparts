"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

import { useAuthNavigation } from "@/app/hooks/useAuthNavigation";
import { useUserProfile } from "@/app/hooks/useUserProfile";
import Link from "next/link";
import { BookMarked, CircleUser, LogOut, User, Users } from "lucide-react";

export default function AuthAvatar() {
	const { handleLogout } = useAuthNavigation();

	const { profile, isLoading, isError } = useUserProfile();

	if (isLoading) {
		return null;
	}

	if (isError) {
		return null;
	}

	return (
		<div>
			{profile && (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Avatar className="border-pumpkin cursor-pointer flex items-center justify-center px-2">
							<AvatarImage
								src={profile.avatar}
								alt="auth-image"
								height={28}
								width={28}
								className="rounded-lg"
							></AvatarImage>
							<AvatarFallback>
								<CircleUser className="dark:text-platinum size-8"></CircleUser>
							</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="flex flex-col gap-2 text-sm px-3">
						<DropdownMenuLabel className=" flex items-center justify-center border-b-2 py-2">
							Manage Account
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem className="auth-nav">
							<Link
								href="/profile"
								className="flex items-center justify-center gap-2"
							>
								<User />
								My Profile
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem className="auth-nav">
							<Link
								href="/tenants"
								className="flex items-center justify-center gap-2"
							>
								<Users />
								Tenants
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem className="auth-nav">
							<Link
								href="/bookmarks"
								className="flex items-center justify-center gap-2"
							>
								<BookMarked />
								My Bookmarks
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={handleLogout}
							className="auth-nav cursor-pointer"
						>
							<div className="flex items-center justify-center gap-2">
								<LogOut></LogOut>
								Log out
							</div>
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			)}
		</div>
	);
}
