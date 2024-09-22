"use client";
import { useAddRatngMutation } from "@/lib/redux/features/rating/ratingApiSlice";
import {
	ratingCreateSchema,
	TRatingCreateSchema,
} from "@/lib/validationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { extractErrorMessage } from "@/utils";
import { toast } from "react-toastify";
import { FormFieldComponent } from "../FormFieldComponent";
import { UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";
import React, { useEffect, useState } from "react";

export default function AddRatingForm() {
	const [addRating, { isLoading, isError }] = useAddRatngMutation();
	const router = useRouter();

	const {
		register,
		control,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm<TRatingCreateSchema>({
		resolver: zodResolver(ratingCreateSchema),
		mode: "all",
	});
	const [username, setUsername] = useState("");

	useEffect(() => {
		const queryParams = new URLSearchParams(window.location.search);
		const ratedUserUsername = queryParams.get("username");
		if (ratedUserUsername) {
			setValue("rated_user_username", ratedUserUsername);
			setUsername(ratedUserUsername);
		}
	}, [setValue]);

	const onSubmit = async (data: TRatingCreateSchema) => {
		try {
			await addRating(data).unwrap();
			toast.success("Your rating has been added!");
			router.push("/technicians");
		} catch (error) {
			const errMessage = extractErrorMessage(error);
			toast.error(errMessage || "An error occured");
		}
	};

	return (
		<div>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="flex w-full flex-col gap-4"
			>
				<FormFieldComponent
					label={`${username}'s username`}
					name="rated_user_username"
					register={register}
					errors={errors}
					startIcon={
						<UserCog className="dark:text-babyPowder size-8"></UserCog>
					}
					disabled
				></FormFieldComponent>
				<label htmlFor="rating" className="h4-semibold dark:text-babyPowder">
					Rating
				</label>
				<Controller
					name="rating"
					control={control}
					render={({ field }) => (
						<input
							{...field}
							id="rating"
							type="number"
							placeholder="Choose a value"
							onChange={(e) => field.onChange(parseInt(e.target.value))}
							className="flex h-10 w-full rounded-md border px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
						></input>
					)}
				></Controller>
				{errors.rating && (
					<p className="text-sm text-red-500">{errors.rating.message}</p>
				)}
				<FormFieldComponent
					label="Comment"
					name="comment"
					errors={errors}
					register={register}
					placeholder="Tell us why you have given the rating, it will help us improve service delivery"
					isTextArea
				></FormFieldComponent>
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm"></Spinner> : `Add rating`}
				</Button>
			</form>
		</div>
	);
}
