import type { Metadata } from "next";
import IssueDetails from "@/components/forms/issue/IssueDetails";

export const metadata: Metadata = {
	title: "Alpha Apartments | Issue Details",
	description:
		"Authenticated uses can get the details of the issue they have raised. They can also delete the issue",
};

interface ParamsProps {
	params: {
		id: string;
	};
}

export default function IssueDetailPage({ params }: ParamsProps) {
	return (
		<div>
			<IssueDetails params={params}></IssueDetails>
		</div>
	);
}
