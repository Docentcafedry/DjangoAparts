"use client";
import React from "react";
import { useCreatePostMutation } from "@/lib/redux/features/posts/postApiSlice";
import { postSchema, TPostSchema } from "@/lib/validationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { extractErrorMessage } from "@/utils";
import { toast } from "react-toastify";
import { FormFieldComponent } from "../FormFieldComponent";
import { FileText, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";
import ProtectedRoutes from "@/components/ProtectedRoutes";

function CreatePostFormContent() {
	const [createPost, { isLoading }] = useCreatePostMutation();
	const router = useRouter();

	const {
		register,
		control,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm<TPostSchema>({
		resolver: zodResolver(postSchema),
		mode: "all",
		defaultValues: {
			title: "",
			tags: [],
			body: "",
		},
	});

	const handleInputKeyDown = (
		e: React.KeyboardEvent<HTMLInputElement>,
		field: any
	) => {
		if (e.key === "Enter" && field.name === "tags") {
			e.preventDefault();
			const target = e.target as HTMLInputElement;
			const targetValue = target.value.trim();

			if (targetValue !== "" && !field.value.includes(targetValue)) {
				setValue("tags", [...field.value, targetValue], {
					shouldValidate: true,
				});

				target.value = "";
			}
		}
	};

	const handleRemoveTag = (tagToRemove: string, field: any) => {
		const updatedTags = field.value.filter(
			(tag: string) => tag !== tagToRemove
		);
		setValue("tags", updatedTags, { shouldValidate: true });
	};

	const onSubmit = async (values: TPostSchema) => {
		try {
			await createPost(values).unwrap();
			toast.success("Your post have been added!");
			router.push("/profile");
		} catch (error) {
			const errMessage = extractErrorMessage(error);
			toast.error(errMessage || "An error occured");
		}
	};

	return (
		<main>
			<form
				onSubmit={handleSubmit(onSubmit)}
				noValidate
				className="gap-4 flex w-full max-w-md flex-col"
			>
				<FormFieldComponent
					label="Title"
					name="title"
					register={register}
					errors={errors}
					placeholder="Post Title"
					startIcon={<FileText className="dark:text-babyPowder size-8" />}
				/>
				<FormFieldComponent
					label="Body"
					name="body"
					register={register}
					errors={errors}
					placeholder="Ask a question or share what you have in mind..."
					isTextArea
				/>
				<label htmlFor="tags" className="h4-semibold dark:text-babyPowder">
					{" "}
					Tags (Press Enter to add a tag)
				</label>
				<Controller
					name="tags"
					control={control}
					render={({ field }) => (
						<>
							<div>
								{field.value.map((tag: string, index: number) => (
									<Badge
										key={index}
										className="border-veryBlack dark:border-pumpkin mb-2 mr-2 inline-flex items-center border dark:text-lime-500"
									>
										{tag}
										<button
											type="button"
											onClick={() => handleRemoveTag(tag, field)}
											className="ml-1.5 cursor-pointer text-red-600 dark:text-red-600"
										>
											<XIcon className="size-5" />
										</button>
									</Badge>
								))}
							</div>
							<input
								type="text"
								id="tags"
								placeholder="Add your tags..."
								onKeyDown={(e) => handleInputKeyDown(e, field)}
								className="flex h-10 w-full rounded-md border px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							/>
						</>
					)}
				/>
				{errors.tags && errors.tags.message && (
					<p className="text-sm text-red-500">{errors.tags.message}</p>
				)}

				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm" /> : `Create Your Post`}
				</Button>
			</form>
		</main>
	);
}

export default function CreatePostForm() {
	return (
		<ProtectedRoutes>
			<CreatePostFormContent></CreatePostFormContent>
		</ProtectedRoutes>
	);
}
