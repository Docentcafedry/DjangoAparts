import ProtectedRoutes from "@/components/ProtectedRoutes";
import type { Metadata } from "next";
import Header from "@/components/profile/Header";
import { Tabs, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import About from "@/components/profile/About";
import Posts from "@/components/profile/Posts";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Issues from "@/components/forms/profile/Issues";
import AssignedIssues from "@/components/forms/profile/AssignedIssues";
import Reports from "@/components/profile/Reports";

export const metadata: Metadata = {
	title: "Alpha Apartments | User Profile",
	description: "Signed in users can view all their profile information",
};

function ProfilePageContent() {
	return (
		<>
			<div className="grid items-start gap-4 px-4 pb-4 md:gap-6 md:px-6">
				<Header></Header>
				<div className="w-full">
					<Tabs
						className="dark:border-eerieBlack rounded-lg border"
						defaultValue="about"
					>
						<TabsList className="bg-baby-rich flex justify-center gap-4">
							<TabsTrigger
								value="about"
								className="h3-semibold tab rounded-sm p-2"
							>
								About
							</TabsTrigger>
							<TabsTrigger
								value="posts"
								className="h3-semibold tab rounded-sm p-2"
							>
								Posts
							</TabsTrigger>
							<TabsTrigger
								value="my-issues"
								className="h3-semibold tab rounded-sm p-2"
							>
								My Issues
							</TabsTrigger>
							<TabsTrigger
								value="my-reports"
								className="h3-semibold tab rounded-sm p-2"
							>
								My Reports
							</TabsTrigger>
							<TabsTrigger
								value="assigned-issues"
								className="h3-semibold tab rounded-sm p-2"
							>
								Assigned Issues
							</TabsTrigger>
						</TabsList>

						<About />

						<Issues></Issues>

						<AssignedIssues />

						<Posts />

						<Reports></Reports>
					</Tabs>
				</div>
			</div>
			<div className="flex cursor-pointer flex-row justify-between">
				<Link href="/profile/edit">
					<Button className="h3-semibold electricIndigo-gradient text-babyPowder w-64 rounded-lg">
						Update Profile
					</Button>
				</Link>
				<Link href="/apartment">
					<Button className="h3-semibold electricIndigo-gradient text-babyPowder w-64 rounded-lg">
						Add Your Apartament
					</Button>
				</Link>
			</div>
		</>
	);
}

export default function ProfilePage() {
	return (
		<ProtectedRoutes>
			<ProfilePageContent />
		</ProtectedRoutes>
	);
}
