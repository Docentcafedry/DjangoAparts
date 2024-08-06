"use client";
import { Button } from "../ui/button";
import React from "react";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { HomeIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { leftNavLinks } from "@/constants";
import Link from "next/link";
import Image from "next/image";
import { useAuthNavigation } from "@/app/hooks/useAuthNavigation";

function LefNavContent() {
	const pathname = usePathname();
	const { filteredNavLinks } = useAuthNavigation();

	return (
		<section className="flex flex-col gap-2 pt-3">
			{filteredNavLinks.map((linkItem) => {
				const isActive =
					(pathname.includes(linkItem.path) && pathname.length > 1) ||
					pathname === linkItem.path;
				return (
					<SheetClose asChild key={linkItem.label}>
						<Link
							href={linkItem.path}
							className={`${
								isActive
									? "electricIndigo-gradient text-babyPowder rounded-lg"
									: "text-baby_richBlack"
							} flex items-center justify-start gap-1 bg-transparent p-3`}
						>
							<Image
								src={linkItem.imgLocation}
								alt={linkItem.label}
								width={22}
								height={22}
								className={`${isActive ? "" : "invert-colors"}`}
							></Image>
							<p className={`${isActive ? "font-bold" : "font-normal"}`}></p>
							{linkItem.label}
						</Link>
					</SheetClose>
				);
			})}
		</section>
	);
}

export default function MobileMenu() {
	const { handleLogout, isAuthenticated } = useAuthNavigation();
	return (
		<Sheet>
			<SheetTrigger asChild className="cursor-pointer">
				<Image
					src="/assets/icons/mobile-menu.svg"
					alt="Mobile menu"
					width={36}
					height={36}
					className="invert-colors sm:hidden"
				></Image>
			</SheetTrigger>
			<SheetContent side={"left"} className="bg-baby_rich border-none">
				<Link href="/" className="flex items-center gap-1">
					<HomeIcon className="mr-2 size-11 text-lime-500"></HomeIcon>
					<p className="h2-bold text-baby_veryBlack font-robotoSlab">
						Omni <span className="text-lime-500">Apartments</span>
					</p>
				</Link>
				<div>
					<SheetClose asChild>
						<LefNavContent />
					</SheetClose>

					<SheetFooter>
						{isAuthenticated ? (
							<SheetClose asChild>
								<Link href="/register">
									<Button
										onClick={handleLogout}
										className="electricIndigo-gradient small-medium light-border-2 btn-tertiary text-babyPowder mt-4 min-h-[41px] w-full rounded-lg border px-4 py-3 shadow-none"
									>
										Logout
									</Button>
								</Link>
							</SheetClose>
						) : (
							<>
								<SheetClose asChild>
									<Link href="/register">
										<Button className="electricIndigo-gradient small-medium light-border-2 btn-tertiary text-babyPowder mt-4 min-h-[41px] w-full rounded-lg border px-4 py-3 shadow-none">
											Register
										</Button>
									</Link>
								</SheetClose>
								<SheetClose asChild>
									<Link href="/login">
										<Button className="lime-gradient small-medium light-border-2 btn-tertiary text-babyPowder min-h-[41px] w-full rounded-lg border px-4 py-3 shadow-none">
											Login
										</Button>
									</Link>
								</SheetClose>
							</>
						)}
					</SheetFooter>
				</div>
			</SheetContent>
		</Sheet>
	);
}
