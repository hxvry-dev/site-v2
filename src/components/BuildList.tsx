import { NavLink } from "react-router";

interface DepListProps {
	id: number;
	name: string;
	desc: string;
	function: string;
	href: string;
	docs: string;
}

export const BuildList = () => {
	const depList: DepListProps[] = [
		{
			id: 0,
			name: "Biome",
			desc: "Biome serves as a drop-in replacement for both Prettier and ESLint.",
			function:
				"Handles linting and formatting of almost every code base shape and size.",
			href: "https://biomejs.dev/",
			docs: "https://biomejs.dev/",
		},
		{
			id: 1,
			name: "Parcel",
			desc: "Parcel serves as a drop-in replacement for Vite.",
			function:
				"Handles building the application both for production and for development environments.",
			href: "https://parceljs.org/",
			docs: "https://parceljs.org/recipes/react/",
		},
		{
			id: 2,
			name: "EmbedPDF",
			desc: "EmbedPDF serves as a drop-in solution for displaying PDF files online.",
			function: "Shows off my resume on my site.",
			href: "https://www.embedpdf.com/",
			docs: "https://www.embedpdf.com/docs/viewer/react/quick-start",
		},
		{
			id: 3,
			name: "React v19",
			desc: "React is the component-based Web architecture style popularized over the last 10 years or so.",
			function: "Handles displaying this content and site to you.",
			href: "https://react.dev/",
			docs: "https://react.dev/reference/react",
		},
		{
			id: 4,
			name: "React Router v8",
			desc: "My preferred routing solution. There are many like it. This one's mine.",
			function: "Handles routing user traffic around the app/site.",
			href: "https://reactrouter.com/",
			docs: "https://reactrouter.com/start/declarative/installation",
		},
		{
			id: 5,
			name: "DaisyUI",
			desc: "My component library of choice after ShadCN/UI. I wanted to branch out a bit.",
			function: "Handles some of the heavy theming for me.",
			href: "https://daisyui.com/",
			docs: "https://daisyui.com/docs/install/",
		},
	];
	return depList.map((i) => (
		<div key={i.id} className="card w-96 bg-base-100 card-md mx-auto">
			<div className="card-body">
				<h2 className="card-title">
					<NavLink
						to={i.href}
						className="border-b-2 border-transparent hover:border-orange-400 transition-colors"
					>
						{i.name}
					</NavLink>
				</h2>
				<div className="collapse bg-base-100 border border-base-300 duration-300 ease-in-out">
					<input type="checkbox" />
					<div className="collapse-title font-semibold">
						{i.desc}... Which means that it:
					</div>
					<div className="collapse-content text-sm">{i.function}</div>
				</div>
			</div>
		</div>
	));
};
