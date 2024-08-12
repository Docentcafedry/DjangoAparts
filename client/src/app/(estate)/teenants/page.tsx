"use client";
import React from "react";
import Spinner from "@/components/Spinner";
import { useGetAllUsersQuery } from "@/lib/redux/features/users/UsersApiSlice";
import ProtectedRoutes from "@/components/ProtectedRoutes";

function TeenantsPageContent() {
	const { data, isLoading } = useGetAllUsersQuery({});

	if (isLoading) {
		return (
			<div className="flex-center pt-32">
				<Spinner size="xl" />
			</div>
		);
	}

	return (
		<div>
			<h1 className="dark:text-pumpkin text-6xl">Teenants</h1>
			{data && data.profiles.results.length > 0 ? (
				data.profiles.results.map((teenant) => (
					<p key={teenant.id} className="text-2xl dark:text-lime-500">
						{teenant.full_name} {teenant.occupation}
					</p>
				))
			) : (
				<p>No teenants found</p>
			)}
		</div>
	);
}

export default function TeenantsPage() {
	return (
		<ProtectedRoutes>
			<TeenantsPageContent />
		</ProtectedRoutes>
	);
}
