"use client";
import { useGetUserProfileQuery } from "@/lib/redux/features/users/UsersApiSlice";
import Spinner from "../Spinner";
import { TabsContent } from "@radix-ui/react-tabs";
import { ProfileItem } from "./ProfileItem";

import {
	BadgeCheck,
	Briefcase,
	CalendarDays,
	Contact,
	Home,
	Hotel,
	Map,
	MapPinnedIcon,
	Star,
	UserRoundCheck,
} from "lucide-react";

import { capitalizeFirstLetter } from "@/utils/capitalizeFirstLetter";
import { formatDate } from "@/utils/formatDate";
import ProtectedRoutes from "../ProtectedRoutes";

function AboutContent() {
	const { data, isLoading } = useGetUserProfileQuery();
	const profile = data?.profile;
	console.log(profile);

	if (isLoading) {
		return (
			<div className="flex-center py-32">
				<Spinner size="xl"></Spinner>
			</div>
		);
	}

	return (
		<TabsContent value="about">
			<div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
				{/* column 1 */}
				<div className="space-y-3">
					<ProfileItem
						icon={<Contact className="tab-icon" />}
						label="Name"
						value={profile?.full_name || ""}
					/>
					<ProfileItem
						icon={<UserRoundCheck className="tab-icon" />}
						label="Gender"
						value={capitalizeFirstLetter(profile?.gender || "")}
					/>
					<ProfileItem
						icon={<CalendarDays className="tab-icon" />}
						label="Joined"
						value={formatDate(profile?.date_joined).toString() || ""}
					/>
					<ProfileItem
						icon={<BadgeCheck className="tab-icon" />}
						label="Reputation"
						value={`${profile?.reputation} out of 100` || ""}
					/>
					<ProfileItem
						icon={<Map className="tab-icon" />}
						label="Country"
						value={profile?.country_of_origin || ""}
					/>
					<ProfileItem
						icon={<MapPinnedIcon className="tab-icon" />}
						label="City"
						value={profile?.city_of_origin || ""}
					/>
				</div>
				{/* column 2 */}
				<div className="space-y-3">
					<ProfileItem
						icon={<Briefcase className="tab-icon" />}
						label="Occupation"
						value={capitalizeFirstLetter(profile?.occupation || "")}
					/>
					<ProfileItem
						icon={<Home className="tab-icon" />}
						label="Apartment"
						value={profile?.apartment?.unit_number || "None"}
					/>
					<ProfileItem
						icon={<Hotel className="tab-icon" />}
						label="Building"
						value={`${profile?.apartment?.building || "None"}, Floor: ${
							profile?.apartment?.floor || "None"
						} `}
					/>
					<ProfileItem
						icon={<Star className="tab-icon" />}
						label="Average Rating"
						value={
							profile?.average_rating?.toString().startsWith("[")
								? "0"
								: profile?.average_rating?.toString()
						}
					/>

					<div className="prose max-w-none">
						<p>
							<span className="tab-font">Bio:</span>
							<span className="dark:text-babyPowder">
								{profile?.bio || "You have not added any bio info yet!"}
							</span>
						</p>
					</div>
				</div>
			</div>
		</TabsContent>
	);
}

export default function About() {
	return (
		<ProtectedRoutes>
			<AboutContent></AboutContent>
		</ProtectedRoutes>
	);
}
