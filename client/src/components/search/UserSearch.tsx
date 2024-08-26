"use client";

import { Input } from "../ui/input";
import { setSearchTerm } from "@/lib/redux/features/users/UsersSlice";
import { useAppDispatch, useAppSelector } from "@/app/hooks/typedHooks";
import Image from "next/image";
import React from "react";

export default function UserSearch() {
	const dispatch = useAppDispatch();
	const searchTerm = useAppSelector((state) => state.user.searchTerm);

	const handleInputChanges = (event: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setSearchTerm(event.target.value));
	};

	return (
		<div className="bg-gray drk:bg-eerieBlack mb-3 flex min-h-[56px] w-full grow rounded-full">
			<Image
				src="/assets/icons/search.svg"
				alt="Search"
				width={24}
				height={24}
				className="mx-3"
			></Image>
			<Input
				placeholder="Search by username, first or last name"
				type="search"
				value={searchTerm}
				onChange={handleInputChanges}
				className="search-text no-focus dark:text-babyPowder border-none bg-transparent shadow-none outline-none"
			></Input>
		</div>
	);
}
