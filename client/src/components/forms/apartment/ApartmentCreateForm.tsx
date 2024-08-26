"use client";

import { apartmentCreateSchema } from "@/lib/validationSchemas";
import type { TApartmentCreateSchema } from "@/lib/validationSchemas";
import { useCreateApartmentMutation } from "@/lib/redux/features/apartment/apartmentApiSlice";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "react-toastify";
import { FormFieldComponent } from "../FormFieldComponent";
import { BuildingOfficeIcon, HomeIcon } from "@heroicons/react/24/solid";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { register } from "module";
import { extractErrorMessage } from "@/utils";
import { Home } from "lucide-react";

export default function ApartmentCreateForm() {
	const router = useRouter();
	const [createApartment, { isLoading }] = useCreateApartmentMutation();

	const {
		register,
		handleSubmit,
		reset,
		control,
		formState: { errors },
	} = useForm<TApartmentCreateSchema>({
		resolver: zodResolver(apartmentCreateSchema),
		mode: "all",
		defaultValues: {
			unit_number: "",
			building: "",
			floor: 1,
		},
	});

	const onSubmit = async (values: z.infer<typeof apartmentCreateSchema>) => {
		try {
			createApartment(values).unwrap();
			toast.success("Apartment successfully created!");
			router.push("/profile");
			reset();
		} catch (error) {
			const errMessage = extractErrorMessage(error);
			toast.error(errMessage || "An error occured");
		}
	};

	return (
		<main>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col w-full max-w-md gap-4"
			>
				<FormFieldComponent
					label="Building"
					register={register}
					name="building"
					errors={errors}
					placeholder="Building"
					startIcon={
						<BuildingOfficeIcon className="dark:text-babyPowder size-8"></BuildingOfficeIcon>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="Apartment unit number"
					register={register}
					name="unit_number"
					errors={errors}
					placeholder="Apartment unit number"
					startIcon={
						<HomeIcon className="dark:text-babyPowder size-8"></HomeIcon>
					}
				></FormFieldComponent>
				<label htmlFor="floor" className="h4-semibold dark:text-babyPowder">
					Apartment Floor
				</label>
				<Controller
					name="floor"
					control={control}
					render={({ field }) => (
						<input
							{...field}
							id="floor"
							type="number"
							onChange={(e) => field.onChange(parseInt(e.target.value))}
							className="flex h-10 w-full rounded-md border px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 outline-none focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
						></input>
					)}
				></Controller>
				{errors.floor && (
					<p className="text-sm text-red-500">{errors.floor.message}</p>
				)}
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm"></Spinner> : `Add apartment`}
				</Button>
			</form>
		</main>
	);
}
