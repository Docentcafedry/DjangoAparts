"use client";

import {
	useGetUserProfileQuery,
	useUpdateUserProfileMutation,
} from "@/lib/redux/features/users/UsersApiSlice";
import { profileSchema, TProfileSchema } from "@/lib/validationSchemas";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import * as z from "zod";
import { extractErrorMessage } from "@/utils";
import { toast } from "react-toastify";
import { FormFieldComponent } from "../FormFieldComponent";
import OccupationSelectField from "./OccupationSelectField";
import GenderSelectField from "./GenderSelectField";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Spinner from "@/components/Spinner";
import { Button } from "@/components/ui/button";
import { Contact2Icon, UserCheck2, Map, MapPinnedIcon } from "lucide-react";

export default function EditProfileForm() {
	const { data } = useGetUserProfileQuery();
	const profile = data?.profile;

	const [avatar, setAvatar] = useState("");
	const [uploading, setUploading] = useState(false);

	const [updateUserProfile, { isLoading }] = useUpdateUserProfileMutation();

	const router = useRouter();

	const {
		register,
		handleSubmit,
		reset,
		setValue,
		control,
		formState: { errors },
	} = useForm<TProfileSchema>();

	useEffect(() => {
		if (profile) {
			reset({ ...profile });
		}
	}, [reset, profile]);

	const uploadFileHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
		if (!e.target.files) return;

		const file = e.target.files[0];
		const formData = new FormData();
		formData.append("avatar", file);

		setUploading(true);

		try {
			const config = { headers: { "Content-Type": "multipart/form-data" } };
			const { data } = await axios.patch(
				"/api/v1/profiles/user/avatar/",
				formData,
				config
			);
			setAvatar(data);
			setUploading(false);
		} catch (error) {
			console.error("Error uploading file:", error);
		} finally {
			setUploading(false);
		}
	};

	const onSubmit = async (values: z.infer<typeof profileSchema>) => {
		try {
			await updateUserProfile(values).unwrap();
			toast.success("Profile info was successfully updated!");
			router.push("/profile");
		} catch (error) {
			const errorMessage = extractErrorMessage(error);
			toast.error(errorMessage || "An error occured");
		}
	};

	return (
		<main>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="flex w-full flex-col gap-4"
			>
				<FormFieldComponent
					label="Username"
					placeholder="Username"
					register={register}
					errors={errors}
					name="username"
					startIcon={
						<UserCheck2 className="dark:text-babyPowder size-8"></UserCheck2>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="First Name"
					placeholder="First Name"
					register={register}
					errors={errors}
					name="first_name"
					startIcon={
						<Contact2Icon className="dark:text-babyPowder size-8"></Contact2Icon>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="Last Name"
					placeholder="Last Name"
					register={register}
					errors={errors}
					name="last_name"
					startIcon={
						<UserCheck2 className="dark:text-babyPowder size-8"></UserCheck2>
					}
				></FormFieldComponent>
				<GenderSelectField
					setValue={setValue}
					control={control}
				></GenderSelectField>
				<OccupationSelectField
					setValue={setValue}
					control={control}
				></OccupationSelectField>
				<FormFieldComponent
					label="Coutry Of Origin"
					placeholder="Country Of Origin"
					register={register}
					errors={errors}
					name="country_of_origin"
					startIcon={<Map className="dark:text-babyPowder size-8"></Map>}
				></FormFieldComponent>
				<FormFieldComponent
					label="City Of Origin"
					placeholder="City Of Origin"
					register={register}
					errors={errors}
					name="city_of_origin"
					startIcon={
						<MapPinnedIcon className="dark:text-babyPowder size-8"></MapPinnedIcon>
					}
				></FormFieldComponent>
				<FormFieldComponent
					label="Bio"
					placeholder="Bio"
					register={register}
					errors={errors}
					name="bio"
					isTextArea
				></FormFieldComponent>

				<Label className="h4-semibold dark:text-babyPowder" htmlFor="avatar">
					Avatar
				</Label>
				<div className="flex w-full cursor-pointer items-center">
					<div className="grow" style={{ maxWidth: "90%" }}>
						<Input
							accept="image/*"
							className="file:bg-eerieBlack dark:border-platinum dark:text-platinum cursor-pointer file:mr-3 file:rounded-md file:text-lime-500"
							id="avatar"
							name="avatar"
							type="file"
							onChange={uploadFileHandler}
						></Input>
					</div>

					{uploading && (
						<div className="shrink-0" style={{ width: "10%" }}>
							<Spinner size="sm"></Spinner>
						</div>
					)}
				</div>
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin mt-2 w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm"></Spinner> : `Update profile`}
				</Button>
			</form>
		</main>
	);
}
