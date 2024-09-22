import { setAuth } from "../../lib/redux/features/auth/AuthSlice";
import { useAppDispatch } from "./typedHooks";
import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

export function useSocialAuth(authenticate: any, provider: string) {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const searchParams = useSearchParams();

	const effectRun = useRef(false);

	useEffect(() => {
		const state = searchParams.get("state");
		const code = searchParams.get("code");

		if (state && code && !effectRun.current) {
			authenticate({ provider, state, code })
				.unwrap()
				.then(() => {
					dispatch(setAuth());
					toast.success("Successfully logged in");
					router.push("/welcome");
				})
				.catch(() => {
					toast.error("Loggin failed! Try again");
					router.push("/auth/login");
				});
		}

		return () => {
			effectRun.current = true;
		};
	}, [authenticate, router, provider, dispatch, searchParams]);
}
