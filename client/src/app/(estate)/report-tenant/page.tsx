import type { Metadata } from "next";
import CreateReportForm from "@/components/forms/report/CreateReportForm";
import { AuthFormHeader } from "@/components/forms/auth";

export const metadata: Metadata = {
	title: "Alpha Apartments | Report Tenant",
	description:
		"Tenants can report their fellow tenants in cases of misconduct or misbehavior",
};

export default function ReportTenantPage() {
	return (
		<div>
			<AuthFormHeader
				title="Report a tenant"
				staticText="All reports shall remain anonymous. We shall act accordingly, but shall not discolose details of who raised the concern"
				linkText="Back to profile"
				linkHref="/profle"
			></AuthFormHeader>
			<div className="mt-7 sm:mx-auto sm:w-full sm:max-w-[480px]">
				<div className="bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 py-12 shadow sm:rounded-xl sm:px-12 md:rounded-3xl">
					<CreateReportForm></CreateReportForm>
				</div>
			</div>
		</div>
	);
}
