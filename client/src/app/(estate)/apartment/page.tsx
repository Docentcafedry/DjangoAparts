import ApartmentCreateForm from "@/components/forms/apartment/ApartmentCreateForm";
import type { Metadata } from "next";
import { AuthFormHeader } from "@/components/forms/auth";

export const metadata: Metadata = {
	title: "Alpha Apartments | Create Apartment",
	description: "Authenticated users can add their apartment details",
};

export default function AddApartmentPage() {
	return (
		<div>
			<AuthFormHeader
				title="Add your apartment!"
				staticText="Want to go back?"
				linkHref="/profile"
				linkText="Back to Profile"
			></AuthFormHeader>
			<div className="mt-7 sm:mx-auto sm:w-full sm:max-w-[480px]">
				<div className="bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 py-12 shadow sm:rounded-lg sm:px-12 md:rounded-3xl">
					<ApartmentCreateForm></ApartmentCreateForm>
				</div>
			</div>
		</div>
	);
}
