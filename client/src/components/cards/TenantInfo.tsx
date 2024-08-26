interface TenantInfoProps {
	label: string;
	value: string | number;
	icon: any;
}

export default function TenantInfo({
	label,
	value,
	icon: Icon,
}: TenantInfoProps) {
	return (
		<p className="flex items-center gap-2">
			<Icon className="card-icon"></Icon>
			<span className="tab-font">{label}:</span>
			<span className="tab-font">{value}</span>
		</p>
	);
}
