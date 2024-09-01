"use client";

import { setCurrentPage as setUserCurrentPage } from "@/lib/redux/features/users/UsersSlice";
import { setCurrentPage as setPostCurrentPage } from "@/lib/redux/features/posts/postSlice";
import { useAppDispatch, useAppSelector } from "@/app/hooks/typedHooks";
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "./ui/pagination";

interface PaginationProps {
	totalPages: number;
	entityType: "user" | "post";
}

export default function PaginationSection({
	totalPages,
	entityType,
}: PaginationProps) {
	const dispatch = useAppDispatch();
	const currentPage = useAppSelector((state) =>
		entityType === "user" ? state.user.page : state.post.page
	);

	const setCurrentPageAction =
		entityType === "user" ? setUserCurrentPage : setPostCurrentPage;

	const handlePreviousClock = () => {
		if (currentPage > 1) {
			dispatch(setCurrentPageAction(currentPage - 1));
		}
	};

	const handleNextClick = () => {
		if (currentPage < totalPages) {
			dispatch(setCurrentPageAction(currentPage + 1));
		}
	};

	return (
		<Pagination className="bg-platinum dark:bg-eerieBlack dark:text-platinum mt-4 rounded-full">
			<PaginationContent>
				<PaginationItem className="cursor-pointer">
					<PaginationPrevious
						onClick={handlePreviousClock}
					></PaginationPrevious>
				</PaginationItem>
				<PaginationItem>
					<PaginationLink className="h3-semibold font-robotoSlab dark:text-veryBlack inline-flex items-center rounded-md border border-transparent bg-lime-500">
						{currentPage}
					</PaginationLink>
				</PaginationItem>
				<PaginationItem className="cursor-pointer">
					<PaginationNext onClick={handleNextClick}></PaginationNext>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}
