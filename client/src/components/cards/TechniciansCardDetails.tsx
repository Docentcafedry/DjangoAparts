import React from "react";
import { capitalizeFirstLetter } from "@/utils/capitalizeFirstLetter";
import { formatDate } from "@/utils/formatDate";
import { Briefcase, CalendarDays, Star, Map } from "lucide-react";

interface TechnicianCardDetailsProps {
	country_of_origin: string;
	occupation: string;
	date_joined: string;
	average_rating: number;
}
export default function TechniciansCardDetails({
	country_of_origin,
	occupation,
	date_joined,
	average_rating,
}: TechnicianCardDetailsProps) {
	return (
		<div>
			<p className="flex items-center gap-2">
				<Map className="card-icon"></Map>
				<span className="tab-font">Country Of Origin:</span>
				<span className="tab-font">{country_of_origin}</span>
			</p>
			<p className="flex items-center gap-2">
				<Briefcase className="card-icon"></Briefcase>
				<span className="tab-font">Occupation:</span>
				<span className="tab-font">{capitalizeFirstLetter(occupation)}</span>
			</p>
			<p className="flex items-center gap-2">
				<Star className="card-icon"></Star>
				<span className="tab-font">Average Rating:</span>
				<span className="flex items-center gap-2">
					{[...Array(5)].map((_, index) => {
						const ratingValue = index + 0.5;

						return (
							<span key={index}>
								{average_rating >= index + 1 ? (
									<Star className="text-pumpkin fill-current"></Star>
								) : average_rating >= ratingValue ? (
									<Star
										className="text-pumpkin fill-current"
										fillOpacity={0.5}
									></Star>
								) : (
									<Star className="text-gray fill-current"></Star>
								)}
							</span>
						);
					})}
				</span>
			</p>
			<p className="flex items-center gap-2">
				<CalendarDays className="tab-icon"></CalendarDays>
				<span className="tab-font">Date Joined:</span>
				<span className="tab-font">{formatDate(date_joined).toString()}</span>
			</p>
		</div>
	);
}
