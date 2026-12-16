import { AboutMe } from "../components/AboutMe";
import { BuildList } from "../components/BuildList";

export const Home = () => {
	return (
		<>
			<div className="flex flex-col max-w-md mx-auto">
				<div className="hero min-h-fit my-15">
					<div className="hero-content">
						<h1 className="font-mono m-5 text-2xl">
							Hi! &mdash; I&apos;m{" "}
							<div className="aura aura-sm inline-grid overflow-hidden">
								<span className="badge badge-lg bg-base-100 text-base-content font-mono text-2xl h-auto py-0.5 px-2.5">
									Henry
								</span>
							</div>
						</h1>
					</div>
				</div>
				<div className="collapse bg-base-100 border border-base-300 duration-300 ease-in-out">
					<input type="checkbox" />
					<div className="flex collapse-title font-semibold justify-between items-center">
						<div>A little about me!</div>
						<div className="italic font-extralight">(click)</div>
					</div>
					<div className="collapse-content">
						<AboutMe />
					</div>
				</div>
				<div className="divider" />
				<div>
					I decided to re-work my <span className="font-bold">entire</span>{" "}
					website on a whim, and in doing so, decided to use a completely new
					stack (to me). If you&apos;re at all interested in checking that out,
					you can check out the build list here:
				</div>
				<div className="divider" />
			</div>
			<div className="flex flex-col max-w-lg mx-auto">
				<div className="collapse bg-base-100 border border-base-300 duration-300 ease-in-out">
					<input type="checkbox" />
					<div className="collapse-title font-semibold underline max-w-fit mx-auto">
						Build List
					</div>
					<div className="collapse-content">
						<BuildList />
					</div>
				</div>
			</div>
		</>
	);
};
