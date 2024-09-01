export function geViewText(count: number | undefined) {
	return `${count} ${count === 1 ? "View" : "Views"}`;
}
