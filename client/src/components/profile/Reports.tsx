"use client";

import React from "react";
import Spinner from "../Spinner";
import { TabsContent } from "../ui/tabs";
import {
	Card,
	CardContent,
	CardDescription,
	CardTitle,
	CardFooter,
	CardHeader,
} from "../ui/card";
import { useGetMyReportsQuery } from "@/lib/redux/features/reports/reportApiSlice";
import { Badge } from "../ui/badge";
import { formatDate } from "@/utils/formatDate";

export default function Reports() {
	const { data, isLoading } = useGetMyReportsQuery();
	const myReports = data?.reports;

	if (isLoading) {
		return (
			<div className="flex-center pt-32">
				<Spinner size="xl"></Spinner>
			</div>
		);
	}
	return (
		<TabsContent value="my-reports">
			<h2 className="h2-semibold flex-center font-robotoSlab dark:text-pumpkin text-xl">
				Total: {myReports?.count}
			</h2>
			<div className="mt-4 grid cursor-pointer grid-cols-1 gap-4 p-1.5  md:grid-cols-2 lg:grid-cols-3">
				{myReports && myReports.results.length > 0 ? (
					myReports.results.map((report) => (
						<Card
							key={report.id}
							className="hover:border-pumpkin dark:border-gray hover:dark:border-platinum rounded-xl border border-dashed"
						>
							<CardHeader>
								<CardTitle className="flex-center h3-semibold font-robotoSlab dark:text-lime-500">
									{report.title}
								</CardTitle>
							</CardHeader>
							<CardContent>
								<CardDescription className="dark:text-platinum">
									<p className="h4-semiibold">{report.description}</p>
								</CardDescription>
							</CardContent>
							<CardFooter className="dark:text-babyPowder flex flex-row justify-between gap-0.5">
								<span className="dark:text-pumpkin font-bold">
									Created on:{" "}
								</span>
								<Badge className="bg-eerieBlack text-babyPowder dark:bg-electricIndigo dark:text-babyPowder">
									{formatDate(report.created_at).toString()}
								</Badge>
							</CardFooter>
						</Card>
					))
				) : (
					<p className="h2-semibold dark:text-lime-500">
						You have not reported any Tenant yet!
					</p>
				)}
			</div>
		</TabsContent>
	);
}
