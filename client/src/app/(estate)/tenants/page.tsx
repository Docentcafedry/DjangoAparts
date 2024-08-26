"use client";
import React from "react";
import TenantsCards from "@/components/cards/TenantCards";
import ProtectedRoutes from "@/components/ProtectedRoutes";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Alpha Apartments | Tenants",
	description:
		"Authenticated users can view basic information about other tenants within the property. Tenants can also search for other tenants",
};

function TeenantsPageContent() {
	return (
		<div>
			<TenantsCards></TenantsCards>
		</div>
	);
}

export default function TeenantsPage() {
	return (
		<ProtectedRoutes>
			<TeenantsPageContent />
		</ProtectedRoutes>
	);
}
