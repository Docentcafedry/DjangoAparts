import React from "react";

interface ProfileIemProps {
	icon: React.ReactNode;
	label: string;
	value: string | any;
}

export function ProfileItem({ icon, label, value }: ProfileIemProps) {
	return (
		<div className="flex items-center gap-2">
			{icon}
			<span className="font-semibold">
				<span className="tab-font">{label}:</span>
				<span className="dark:text-babyPowder">{value}</span>
			</span>
		</div>
	);
}
