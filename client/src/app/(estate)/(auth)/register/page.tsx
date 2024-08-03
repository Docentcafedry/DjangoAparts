"use client";
import React from "react";
import { AuthFormHeader } from "@/components/forms/auth";
import RegisterForm from "@/components/forms/auth/RegisterForm";

export default function RegisterPage() {
	return (
		<div>
			<AuthFormHeader
				title="Sign up for an account"
				staticText="Already have an account?"
				linkText="Login here"
				linkHref="/login"
			></AuthFormHeader>
			<div className="sm:max--w-[480px] mt-7 sm:mx-auto sm:w-full">
				<div className=" bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 shadow sm:rounded-lg sm:px-12 md:rounded-3xl content-center">
					<RegisterForm />
				</div>
			</div>
		</div>
	);
}
