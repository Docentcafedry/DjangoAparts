export function capitalizeFirstLetter(input: string | undefined): string {
	if (!input) return "No input provided";

	return input.charAt(0).toUpperCase() + input.slice(1);
}
