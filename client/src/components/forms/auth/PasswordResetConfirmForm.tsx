"use client";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailIcon } from "lucide-react";
import { useResetPasswordConfirmMutation } from "@/lib/redux/features/auth/AuthApiSlice";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { extractErrorMessage } from "@/utils";
import { toast } from "react-toastify";
import { FormFieldComponent } from "@/components/forms/FormFieldComponent";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/Spinner";
import {
	passwordResetConfirmSchema,
	TPasswordResetConfirmSchema,
} from "@/lib/validationSchemas";

export default function PasswordResetConfirmForm() {
	const router = useRouter();
	const { uid, token } = useParams();

	const [resetPasswordConfirm, { isLoading }] =
		useResetPasswordConfirmMutation();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TPasswordResetConfirmSchema>({
		resolver: zodResolver(passwordResetConfirmSchema),
		mode: "all",
		defaultValues: {
			uid: uid as string,
			token: token as string,
			new_password: "",
			re_new_password: "",
		},
	});

	const onSubmit = async (
		values: z.infer<typeof passwordResetConfirmSchema>
	) => {
		try {
			await resetPasswordConfirm({
				...values,
				uid: uid as string,
				token: token as string,
			}).unwrap();
			router.push("/login");
			toast.success("Your password was reset successfully!");
			reset();
		} catch (e) {
			const errorMessage = extractErrorMessage(e);
			toast.error(errorMessage || "An error occurred");
		}
	};

	return (
		<div>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				className="flex w-full max-w-md flex-col gap-4"
			>
				<FormFieldComponent
					label="Password"
					name="new_password"
					register={register}
					errors={errors}
					placeholder="New password"
					isPassword={true}
				/>

				<FormFieldComponent
					label="Password Confirm"
					name="re_new_password"
					register={register}
					errors={errors}
					placeholder="Confirm New Password"
					isPassword={true}
				/>
				<Button
					type="submit"
					className="h4-semibold bg-eerieBlack dark:bg-pumpkin w-full text-white"
					disabled={isLoading}
				>
					{isLoading ? <Spinner size="sm" /> : `Submit`}
				</Button>
			</form>
		</div>
	);
}
