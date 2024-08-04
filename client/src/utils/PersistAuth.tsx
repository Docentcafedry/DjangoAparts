"use client";

import { getCookie } from "cookies-next";

import { useAppDispatch } from "@/lib/redux/hooks/typedHooks";
import { useEffect } from "react";
import { setAuth, logout } from "@/lib/redux/features/auth/AuthSlice";

export default function PersistAuth() {
	const dispatch = useAppDispatch();

	useEffect(() => {
		const isLoggedIn = getCookie("logged_in") === "true";

		if (isLoggedIn) {
			dispatch(setAuth());
		} else {
			dispatch(logout());
		}
	}, [dispatch]);

	return null;
}
