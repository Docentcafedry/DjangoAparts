import shockedFace from "@/../public/assets/icons/shocked face.svg";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
	return (
		<>
			<main className="flex h-screen flex-col items-center justify-center bg-black px-6 py-16 sm:py-24 lg:scroll-px-28">
				<Image
					src={shockedFace}
					alt="shocked face 404"
					height={200}
					width={200}
					priority
				/>
				<div className="mx-auto max-w-md text-center">
					<h1 className="text-platinum text-4xl font-bold tracking-tight sm:text-5xl">
						Page not found
					</h1>
					<p className="mt-6 text-xl leading-7 text-white sm:text-2xl">
						Sorry, we could not find the page you are looking for.
					</p>
					<div className="mt-10 flex justify-center gap-x-6">
						<Link
							href="/"
							className="bg-electricIndigo hover:bg-electricIndigoDark rounded-3xl text-lg font-semibold text-white shadow-sm hover:transition-all hover:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:px-3.5 sm:py-2.5 sm:text-2xl"
						>
							Go back home
						</Link>
					</div>
				</div>
			</main>
		</>
	);
}
