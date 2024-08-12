"use client";
import OAuthButton from "./OAuthButton";
import { UseGoogle } from "@/utils";

export default function OAuthButtons() {
	return (
		<div className="mt-3 flex items-center justify-between">
			<OAuthButton provider="google" onClick={UseGoogle}>
				Sign in with Google
			</OAuthButton>
		</div>
	);
}
