import AddRatingForm from "@/components/forms/add-rating/AddRatingForm";
import type { Metadata } from "next";
import { AuthFormHeader } from "@/components/forms/auth";

export const metadata: Metadata = {
	title: "Alpha Apartments | Add Rating",
	description:
		"Tenants can rate the technicians, if they are satisfied or dissatisfied with the services rendered to them",
};

export default function AddRatingPage() {
	return (
		<div>
			<AuthFormHeader
				title="Rate a Technician"
				staticText="Tell us what you think about the services rendered"
				linkText="Back to Technicians Page"
				linkHref="/technicians"
			></AuthFormHeader>
			<div className="mt-7 sm:msx-auto sm:w-full sm:max-w-[480px]">
				<div className="bg-lightGrey dark:bg-eerieBlueGrey rounded-xl px-6 py-12  shadow sm:px-12 sm:rounded-lg md:rounded-3xl">
					<AddRatingForm></AddRatingForm>
				</div>
			</div>
		</div>
	);
}
