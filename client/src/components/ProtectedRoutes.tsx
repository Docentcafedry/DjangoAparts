"use client";
import { setAuth, logout } from "@/lib/redux/features/auth/AuthSlice";
import { useAppDispatch } from "@/app/hooks/typedHooks";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Spinner from "./Spinner";

export default function ProtectedRoutes({
	children,
}: {
	children: React.ReactNode;
}) {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const handleAuthState = async () => {
			const isLoggedIn = getCookie("logged_in") === "true";
			if (isLoggedIn) {
				dispatch(setAuth());
			} else {
				dispatch(logout());
				router.push("/login");
			}

			setIsLoading(false);
		};

		handleAuthState();
	}, [dispatch, router]);

	if (isLoading) {
		return (
			<div className="flex-center pt-32">
				<Spinner size="xl" />
			</div>
		);
	}
	return <>{children}</>;
}
