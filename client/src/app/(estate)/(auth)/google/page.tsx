"use client";
import { useSocialAuth } from "@/app/hooks/useSocialsAuth";
import { useSocialAuthenticationMutation } from "@/lib/redux/features/auth/AuthApiSlice";
import { Suspense } from "react";
import Spinner from "@/components/Spinner";

export default function GoogleLoginPage() {
	return (
		<Suspense
			fallback={
				<div className="flex-center pt-32">
					<Spinner size="xl"></Spinner>
				</div>
			}
		>
			<GoogleLoginContent></GoogleLoginContent>
		</Suspense>
	);
}

function GoogleLoginContent() {
	const [googleAuthenticate] = useSocialAuthenticationMutation();
	useSocialAuth(googleAuthenticate, "google-oauth2");
	return null;
}
