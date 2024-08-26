"use client";

import { useUpdateIssueMutation } from "@/lib/redux/features/issue/issueApiSlice";
import { issueUpdateSchema, TIssueUpdateSchema } from "@/lib/validationSchemas";
import { extractErrorMessage } from "@/utils";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Select from "react-select";
import { statusOptions } from "@/constants";
import customStyles from "../selectStyles";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";

const ClientOnly = dynamic<{ children: React.ReactNode }>(
	() => Promise.resolve(({ children }) => <>{children}</>),
	{ ssr: false }
);

interface UpdateIssueProps {
	params: {
		id: string;
	};
}

export default function UpdateIssueForm({ params }: UpdateIssueProps) {
	const [updateIssue, { isLoading }] = useUpdateIssueMutation();
	const router = useRouter();

	const {
		register,
		handleSubmit,
		control,
		reset,
		formState: { errors },
	} = useForm<TIssueUpdateSchema>();
	const onSubmit = async (formValues: TIssueUpdateSchema) => {
		const valuesWithIssueId = { ...formValues, issueId: params.id };

		try {
			await updateIssue(valuesWithIssueId).unwrap();
			toast.success(
				"The issue successfully updated. A notification email is sent to tenant"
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
				<div>
					<label htmlFor="status" className="h4-semibold dark:text-babyPowder">
						Status
					</label>
					<div className="mt-1 flex items-center gap-3 text-sm">
						<ClientOnly>
							<Controller
								control={control}
								name="status"
								render={({ field }) => (
									<Select
										className="mt-1 w-full"
										{...field}
										options={statusOptions}
										value={statusOptions.find(
											(status) => status.value === field.value
										)}
										onChange={(option) => field.onChange(option?.value)}
										instanceId="status-select"
										styles={customStyles}
									></Select>
								)}
							></Controller>
						</ClientOnly>
					</div>
					{errors.status && (
						<p className="mt-2 text-sm text-red-500">{errors.status.message}</p>
					)}
				</div>
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin mt-2 w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm" /> : `Update`}
				</Button>
			</form>
		</main>
	);
}
