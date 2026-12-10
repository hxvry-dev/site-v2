import { AboutMe } from "../components/AboutMe";
import { BuildList } from "../components/BuildList";

export const Home = () => {
	return (
		<div className="flex flex-col max-w-sm mx-auto text-wrap">
			<div className="hero">
				<div className="hero-content">
					<h1 className="font-mono p-5 text-2xl">
						Hi! &mdash; I&apos;m{" "}
						<div className="aura text-orange-400">
							<p className="bg-base-100 px-2 text-base-content">Henry.</p>
						</div>
					</h1>
				</div>
			</div>
			<div className="collapse bg-base-100 border border-base-300 duration-300 ease-in-out">
				<input type="checkbox" name="my-accordion-btn-1" />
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
			<div className="collapse bg-base-100 border border-base-300 duration-300 ease-in-out">
				<input type="checkbox" name="my-accordion-btn-2" />
				<div className="collapse-title font-semibold">Build List</div>
				<div className="collapse-content">
					<BuildList />
				</div>
			</div>
		</div>
	);
};
