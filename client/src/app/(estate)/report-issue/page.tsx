import CreateIssueForm from "@/components/forms/issue/CreateIssueForm";
import type { Metadata } from "next";
import { AuthFormHeader } from "@/components/forms/auth";

export const metadata: Metadata = {
	title: "Alpha Apartments | Create Apartment",
	description: "Authenticated users can add their apartment details",
};

export default function ReportIssuePage() {
	return (
		<div>
			<AuthFormHeader title="Report your issue!"></AuthFormHeader>
			<div className="mt-7 sm:mx-auto sm:w-full sm:max-w-[480px]">
				<div className="bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 py-12 shadow sm:rounded-lg sm:px-12 md:rounded-3xl">
					<CreateIssueForm></CreateIssueForm>
				</div>
			</div>
		</div>
	);
}
