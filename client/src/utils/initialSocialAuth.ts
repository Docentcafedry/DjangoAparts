import { cache } from "react";
import { toast } from "react-toastify";

interface SocialAuthResponse {
	authorization_url: string;
}

export async function InitiateSocialAuth(provider: string, redirect: string) {
	try {
		const url = `http://localhost:8080/api/v1/auth/o/${provider}/?redirect_uri=http://localhost:8080/api/v1/auth/${redirect}`;

		const res = await fetch(url, {
			method: "GET",
			headers: { Accept: "application/json" },
			credentials: "include",
		});

		const data: SocialAuthResponse = await res.json();

		if (res.status === 200 && typeof window !== "undefined") {
			window.location.replace(data.authorization_url);
		} else {
			toast.error("Something went wrong during authorization");
		}
	} catch (e) {
		console.error(e);
		toast.error("An error occured!");
	}
}
