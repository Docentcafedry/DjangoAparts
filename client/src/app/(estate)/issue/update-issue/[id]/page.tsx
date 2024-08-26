import React from "react";
import type { Metadata } from "next";
import { AuthFormHeader } from "@/components/forms/auth";
import UpdateIssueForm from "@/components/forms/issue/UpdateIssueForm";

export const metadata: Metadata = {
	title: "Alpha Apartments | Update Issue ",
	description:
		"Technicians assigned to an issue can update the status of the issue",
};

interface UpdateParamsProps {
	params: {
		id: string;
	};
}

export default function UpdateIssuePage({ params }: UpdateParamsProps) {
	return (
		<div>
			<AuthFormHeader
				title="Update Issue Status"
				linkText="Back to profile"
				linkHref="/profile"
			></AuthFormHeader>

			<div className="sm:ma-w-[480px] mt-7 sm:mx-auto sm:w-full">
				<div className="bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 py-12 shadow sm:rounded-lg sm:px-12 md:rounded-3xl">
					<UpdateIssueForm params={params}></UpdateIssueForm>
				</div>
			</div>
		</div>
	);
}
