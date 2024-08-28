"use client";

import { useReportTenantMutation } from "@/lib/redux/features/reports/reportApiSlice";
import {
	reportCreateSchema,
	TReportCreateSchema,
} from "@/lib/validationSchemas";
import { extractErrorMessage } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FormFieldComponent } from "../FormFieldComponent";
import { Contact2Icon, FlagIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";

export default function CreateReportForm() {
	const router = useRouter();
	const [reportTenat, { isLoading }] = useReportTenantMutation();
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TReportCreateSchema>({
		resolver: zodResolver(reportCreateSchema),
		mode: "all",
	});

	const onSubmit = async (values: TReportCreateSchema) => {
		try {
			await reportTenat(values).unwrap();
			toast.success(
				"Your report has been received. The management shall take action immediately"
			);
			reset();
			router.push("/profile");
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
				className="flex w-full max-w-md flex-col gap-4 dark:text-black"
			>
				<FormFieldComponent
					label="Title"
					name="title"
					placeholder="Title"
					register={register}
					errors={errors}
					startIcon={
						<Contact2Icon className="dark:text-babyPowder size-8"></Contact2Icon>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="Tenant's Username"
					name="reported_user_username"
					placeholder="Tenant username"
					register={register}
					errors={errors}
					startIcon={
						<Contact2Icon className="dark:text-babyPowder size-8"></Contact2Icon>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="Description"
					name="description"
					placeholder="Description"
					register={register}
					errors={errors}
					startIcon={
						<FlagIcon className="dark:text-babyPowder size-8"></FlagIcon>
					}
					isTextArea={true}
				></FormFieldComponent>
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin mt-2 w-full text-white"
					disabled={isLoading}
				>
					Report Tenant
				</Button>
			</form>
		</main>
	);
}
