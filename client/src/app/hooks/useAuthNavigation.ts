import { leftNavLinks } from "@/constants";
import { useLogoutUserMutation } from "@/lib/redux/features/auth/AuthApiSlice";
import { logout } from "@/lib/redux/features/auth/AuthSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks/typedHooks";
import { extractErrorMessage } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function useAuthNavigation() {
	const dispatch = useAppDispatch();
	const [logoutUser] = useLogoutUserMutation();
	const { isAuthenticated } = useAppSelector((state) => state.auth);
	const router = useRouter();

	const handleLogout = async () => {
		try {
			await logoutUser().unwrap();
			dispatch(logout());
			router.push("/login");
			toast.success("Logged out!");
		} catch (e) {
			const errorMessage = extractErrorMessage(e);
			toast.error(errorMessage || "An error occured");
		}
	};

	const filteredNavLinks = leftNavLinks.filter((link) => {
		if (
			link.path === "/profile" ||
			link.path === "/tenants" ||
			link.path === "/bookmark" ||
			link.path === "/report-issue" ||
			link.path === "/report-tenant" ||
			link.path === "/technicians" ||
			link.path === "/add_post"
		) {
			return isAuthenticated;
		}

		return true;
	});

	return { isAuthenticated, handleLogout, filteredNavLinks };
}
