"use client";
import {
	useReplyToPostMutation,
	useGetSinglePostsQuery,
} from "@/lib/redux/features/posts/postApiSlice";
import { toast } from "react-toastify";
import { createReplySchema, TCreateReplySchema } from "@/lib/validationSchemas";
import * as z from "zod";
import { extractErrorMessage } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FormFieldComponent } from "../FormFieldComponent";
import { Button } from "@/components/ui/button";
import React, { useDebugValue, useEffect } from "react";
import Spinner from "@/components/Spinner";

interface CreateReplyParamsProps {
	params: {
		slug: string;
	};
}

export default function CreateReplyForm({ params }: CreateReplyParamsProps) {
	const router = useRouter();

	const { data, isLoading: isLoadingGetPost } = useGetSinglePostsQuery(
		params.slug
	);

	const post = data?.post;

	const postId = post?.id;

	const [replyPost, { isLoading: isLoadingReplyPost }] =
		useReplyToPostMutation();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TCreateReplySchema>({
		resolver: zodResolver(createReplySchema),
		mode: "all",
		defaultValues: {
			body: "",
		},
	});

	const onSumbit = async (values: TCreateReplySchema) => {
		try {
			await replyPost({ postId, ...values }).unwrap();
			toast.success("Post was successfully replied!");
			router.push("/welcome");
		} catch (error) {
			const errMessage = extractErrorMessage(error);
			toast.error(errMessage || "An error occured");
		}
	};
	return (
		<div>
			<form
				noValidate
				className="flex w-full max-w-md flex-col gap-4 dark:text-black"
				onSubmit={handleSubmit(onSumbit)}
			>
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
					disabled={isLoadingReplyPost}
				>
					{isLoadingReplyPost ? <Spinner size="sm"></Spinner> : `Update post`}
				</Button>
			</form>
		</div>
	);
}
