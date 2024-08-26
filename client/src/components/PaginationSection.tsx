"use client";

import { setCurrentPage } from "@/lib/redux/features/users/UsersSlice";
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
}

export default function PaginationSection({ totalPages }: PaginationProps) {
	const dispatch = useAppDispatch();
	const currentPage = useAppSelector((state) => state.user.page);

	const handlePreviousClock = () => {
		if (currentPage > 1) {
			dispatch(setCurrentPage(currentPage - 1));
		}
	};

	const handleNextClick = () => {
		if (currentPage < totalPages) {
			dispatch(setCurrentPage(currentPage + 1));
		}
	};

	return (
		<Pagination className="bg-platinum drk:bg-eerieBlack dark:text-platinum mt-4 rounded-full">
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
