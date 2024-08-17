import { vendored } from "next/dist/server/future/route-modules/app-page/module.compiled";
import dynamic from "next/dynamic";
import React, { useEffect } from "react";
import { Control, Controller, UseFormSetValue } from "react-hook-form";
import { TProfileSchema } from "@/lib/validationSchemas";
import { useGetUserProfileQuery } from "@/lib/redux/features/users/UsersApiSlice";
import { Briefcase } from "lucide-react";
import Select from "react-select";
import customStyles from "../selectStyles";

const ClientOnly = dynamic<{ children: React.ReactNode }>(
	() => Promise.resolve(({ children }) => <>{children}</>),
	{ ssr: false }
);

type Occupation =
	| "mason"
	| "carpenter"
	| "plumber"
	| "roofer"
	| "painter"
	| "electrician"
	| "hvac"
	| "tenant";

function isOccupation(value: any): value is Occupation {
	return [
		"mason",
		"carpenter",
		"plumber",
		"roofer",
		"painter",
		"electrician",
		"hvac",
		"tenant",
	].includes(value);
}

interface OccupationSelectFieldProps {
	setValue: UseFormSetValue<TProfileSchema>;
	control: Control<TProfileSchema>;
}

const occupationOptions = [
	{ value: "mason", label: "Mason" },
	{ value: "carpenter", label: "Carpenter" },
	{ value: "plumber", label: "Plumber" },
	{ value: "roofer", label: "Roofer" },
	{ value: "painter", label: "Painter" },
	{ value: "electrician", label: "Electrician" },
	{ value: "hvac", label: "Hvac" },
	{ value: "tenant", label: "Tenant" },
];

export default function OccupationSelectField({
	setValue,
	control,
}: OccupationSelectFieldProps) {
	const { data } = useGetUserProfileQuery();
	const profile = data?.profile;

	useEffect(() => {
		if (profile) {
			const occupationValue = occupationOptions.find(
				(option) => option.value === profile.occupation
			);

			if (occupationOptions && isOccupation(occupationValue?.value)) {
				setValue("occupation", occupationValue.value);
			}
		}
	}, [setValue, profile]);

	return (
		<div>
			<label htmlFor="gender" className="h4-semibold dark:text-babyPowder">
				Occupation
			</label>
			<div className="mt-1 flex items-center gap-3">
				<Briefcase className="dark:text-babyPowder size-8"></Briefcase>
				<ClientOnly>
					<Controller
						control={control}
						name="occupation"
						render={({ field }) => (
							<Select
								className="mt-1 w-full"
								{...field}
								options={occupationOptions}
								value={occupationOptions.find(
									(option) => option.value === field.value
								)}
								onChange={(option) => field.onChange(option?.value)}
								instanceId="occupation-select"
								styles={customStyles}
							></Select>
						)}
					></Controller>
				</ClientOnly>
			</div>
		</div>
	);
}
