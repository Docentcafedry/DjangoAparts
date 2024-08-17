import { vendored } from "next/dist/server/future/route-modules/app-page/module.compiled";
import dynamic from "next/dynamic";
import React, { useEffect } from "react";
import { Control, Controller, UseFormSetValue } from "react-hook-form";
import { TProfileSchema } from "@/lib/validationSchemas";
import { useGetUserProfileQuery } from "@/lib/redux/features/users/UsersApiSlice";
import { UserSearch } from "lucide-react";
import Select from "react-select";
import customStyles from "../selectStyles";

const ClientOnly = dynamic<{ children: React.ReactNode }>(
	() => Promise.resolve(({ children }) => <>{children}</>),
	{ ssr: false }
);

type Gender = "male" | "female" | "other";

function isGender(value: any): value is Gender {
	return ["male", "female", "other"].includes(value);
}

const genderOptions = [
	{ value: "male", label: "Male" },
	{ value: "female", label: "Female" },
	{ value: "other", label: "Other" },
];

interface GenderSelectProps {
	setValue: UseFormSetValue<TProfileSchema>;
	control: Control<TProfileSchema>;
}

export default function GenderSelectField({
	setValue,
	control,
}: GenderSelectProps) {
	const { data } = useGetUserProfileQuery();
	const profile = data?.profile;

	useEffect(() => {
		if (profile?.gender) {
			const genderValue = genderOptions.find(
				(option) => option.value === profile.gender
			);

			if (genderValue && isGender(genderValue.value)) {
				setValue("gender", genderValue.value);
			}
		}
	}, [profile, setValue]);

	return (
		<div>
			<label htmlFor="gender" className="h4-semibold dark:text-babyPowder">
				Gender
			</label>
			<div className="mt-1 flex items-center gap-3">
				<UserSearch className="dark:text-babyPowder size-8"></UserSearch>
				<ClientOnly>
					<Controller
						control={control}
						name="gender"
						render={({ field }) => (
							<Select
								className="mt-1 w-full"
								{...field}
								options={genderOptions}
								value={genderOptions.find(
									(option) => option.value === field.value
								)}
								onChange={(option) => field.onChange(option?.value)}
								instanceId="gender-select"
								styles={customStyles}
							></Select>
						)}
					></Controller>
				</ClientOnly>
			</div>
		</div>
	);
}
