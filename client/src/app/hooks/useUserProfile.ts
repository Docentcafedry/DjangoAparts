import { useGetUserProfileQuery } from "@/lib/redux/features/users/UsersApiSlice";
import { useAppSelector } from "./typedHooks";

export function useUserProfile() {
	const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
	const { data, isLoading, isError } = useGetUserProfileQuery(undefined, {
		skip: !isAuthenticated,
	});
	return { profile: data?.profile, isLoading, isError };
}
