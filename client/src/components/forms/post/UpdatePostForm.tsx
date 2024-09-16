"use client";
import {
	useGetSinglePostsQuery,
	useUpdatePostMutation,
} from "@/lib/redux/features/posts/postApiSlice";
import { toast } from "react-toastify";
import { postUpdateSchema, TPostUpdateSchema } from "@/lib/validationSchemas";
import * as z from "zod";
import { extractErrorMessage } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FormFieldComponent } from "../FormFieldComponent";
import { Button } from "@/components/ui/button";
import React, { useDebugValue, useEffect } from "react";
import { Text } from "lucide-react";
import Spinner from "@/components/Spinner";

interface UpdatePostParamsProps {
	params: {
		slug: string;
	};
}

export default function UpdatePostForm({ params }: UpdatePostParamsProps) {
	const router = useRouter();

	const { data, isLoading: isLoadingGetPost } = useGetSinglePostsQuery(
		params.slug
	);

	const post = data?.post;

	const postSlug = params.slug;

	const [updatePost, { isLoading: isLoadingUpdatePost }] =
		useUpdatePostMutation();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TPostUpdateSchema>({
		resolver: zodResolver(postUpdateSchema),
	});

	const onSumbit = async (values: TPostUpdateSchema) => {
		try {
			await updatePost({ postSlug, ...values }).unwrap();
			toast.success("Post was successfully updated!");
			router.push("/welcome");
		} catch (error) {
			const errMessage = extractErrorMessage(error);
			toast.error(errMessage || "An error occured");
		}
	};

	useEffect(() => {
		if (post) {
			reset({ ...post });
		}
	}, [post, reset]);

	if (isLoadingGetPost) {
		return (
			<div className="flex-center mt-32">
				<Spinner size="xl"></Spinner>
			</div>
		);
	}
	return (
		<main>
			<form
				noValidate
				className="flex w-full max-w-md flex-col gap-4 dark:text-black"
				onSubmit={handleSubmit(onSumbit)}
			>
				<FormFieldComponent
					name="title"
					label="Title"
					placeholder="Title"
					register={register}
					errors={errors}
					startIcon={<Text className="dark:text-babyPowder size-8" />}
				></FormFieldComponent>
				<FormFieldComponent
					name="body"
					label="Content"
					register={register}
					errors={errors}
					isTextArea={true}
				></FormFieldComponent>
				<Button
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin w-full text-white"
					type="submit"
					disabled={isLoadingUpdatePost}
				>
					{isLoadingUpdatePost ? <Spinner size="sm"></Spinner> : `Update post`}
				</Button>
			</form>
		</main>
	);
}
