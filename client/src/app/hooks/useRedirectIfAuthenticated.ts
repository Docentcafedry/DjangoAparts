import { useAppSelector } from "./typedHooks";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useRedirectIfAuthenticated() {
	const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
	const router = useRouter();

	useEffect(() => {
		if (isAuthenticated) {
			router.push("/welcome");
		}
	}, [isAuthenticated, router]);
}
