"use client";

import { useGetMyAssignedIssuesQuery } from "@/lib/redux/features/issue/issueApiSlice";
import React from "react";
import Spinner from "@/components/Spinner";
import IssueCard from "@/components/cards/IssueCard";
import { TabsContent } from "@radix-ui/react-tabs";

export default function AssignedIssues() {
	const { data, isLoading } = useGetMyAssignedIssuesQuery("");
	const myAssignedIssues = data?.assigned_issues;

	if (isLoading) {
		return (
			<div className="flex-center pt-32">
				<Spinner size="xl"></Spinner>
			</div>
		);
	}

	return (
		<TabsContent value="assigned-issues">
			<h2 className="h2-semibold flex-center font-robotoSlab dark:text-pumpkin text-xl">
				Total {myAssignedIssues?.count}
			</h2>
			<div className="grid mt-4 cursor-pointer grid-cols-1 gap-4 p-1.5 md:grid-cols-2 lg:grid-cols-3">
				{myAssignedIssues && myAssignedIssues.results.length > 0 ? (
					myAssignedIssues.results.map((issue) => (
						<IssueCard issue={issue} key={issue.id}></IssueCard>
					))
				) : (
					<p className="h2-semibold dark:text-lime-500">
						You have not any assigned issues yet
					</p>
				)}
			</div>
		</TabsContent>
	);
}
