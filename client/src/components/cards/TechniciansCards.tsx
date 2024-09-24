"use client";
import React from "react";
import { useGetAllTechnicansQuery } from "@/lib/redux/features/users/UsersApiSlice";
import Spinner from "../Spinner";
import TechniciansCardDetails from "./TechniciansCardDetails";
import { useAppSelector } from "@/app/hooks/typedHooks";
import { useTheme } from "next-themes";
import UserSearch from "../search/UserSearch";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";
import { Avatar, AvatarImage } from "../ui/avatar";
import Link from "next/link";
import { Button } from "../ui/button";
import PaginationSection from "../PaginationSection";

export default function TechniciansCards() {
	const searchTerm = useAppSelector((state) => state.user.searchTerm);
	const page = useAppSelector((state) => state.user.page);
	const { theme } = useTheme();

	const { data, isLoading } = useGetAllTechnicansQuery({ searchTerm, page });

	const techniciansCount = data?.non_tenant_profiles.count || 0;
	const pagesCount = Math.ceil(techniciansCount / 9);

	if (isLoading) {
		return (
			<div className="flex-center pt-32">
				<Spinner size="xl"></Spinner>
			</div>
		);
	}

	return (
		<div>
			<UserSearch></UserSearch>
			<h1 className="flex-center font-robotoSlab dark:text-pumpkin text-5xl">
				All technicians - ({data?.non_tenant_profiles.results.length})
			</h1>
			<div className="mt-4 grid cursor-pointer grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{data?.non_tenant_profiles &&
				data.non_tenant_profiles.results.length > 0 ? (
					data.non_tenant_profiles.results.map((technician) => (
						<Card key={technician.id}>
							<CardContent className="dark:border-gray rounded-lg border">
								<CardHeader className="flex-center w-full">
									<Avatar>
										<AvatarImage
											className="rounded-full"
											alt="Technician photo"
											src={
												technician.avatar || theme === "dark"
													? "/assets/icons/user-profile-circle.svg"
													: "/assets/icons/user-profile-light-circle.svg"
											}
											width={100}
											height={100}
										></AvatarImage>
									</Avatar>
									<CardTitle className="flex-center h2-semibold font-robotoSlab dark:text-pumpkin">
										{technician.full_name}
									</CardTitle>
								</CardHeader>
								<CardTitle className="flex-center">
									<p className="h4-semibold dark:text-lime-500">
										@{technician.username}
									</p>
								</CardTitle>
								<CardDescription className="mt-2 grid">
									<TechniciansCardDetails
										country_of_origin={technician.country_of_origin}
										occupation={technician.occupation}
										date_joined={technician.date_joined}
										average_rating={technician.average_rating.reating_avg}
									></TechniciansCardDetails>
								</CardDescription>
								<div className="flex-center">
									<Link href={`/add-rating?username=${technician.username}`}>
										<Button
											size="sm"
											className="electricIndigo-gradient text-babyPowder mt-3"
										>
											Give me a Rating
										</Button>
									</Link>
								</div>
							</CardContent>
						</Card>
					))
				) : (
					<p className="h2-semibold dark:text-lime-500">
						No technicians(s) found!
					</p>
				)}
			</div>
			<PaginationSection
				totalPages={pagesCount}
				entityType="user"
			></PaginationSection>
		</div>
	);
}
