import AutFormHeader from "@/components/forms/auth/AuthFormHeader";
import UpdatePostForm from "@/components/forms/post/UpdatePostForm";

interface UpdateParmasProps {
	params: {
		slug: string;
	};
}

export default function UpdatePstPage({ params }: UpdateParmasProps) {
	return (
		<div>
			<AutFormHeader
				title="Update Post"
				staticText="Want to go back?"
				linkText="Back to Posts"
				linkHref="/welcome"
			></AutFormHeader>
			<div className="sm:msx-w-[480px] mt-7 sm:mx-auto sm:w-full">
				<div className="bg-lightGrey dark:bg-deepBlueGrey rounded-xl px-6 py-12 shadow sm:rounded-lg sm:px-12 md:rounded-3xl">
					<UpdatePostForm params={params}></UpdatePostForm>
				</div>
			</div>
		</div>
	);
}
