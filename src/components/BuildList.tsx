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

	return (
		<div className="max-w-lg mx-auto mt-5 space-y-5">
			<h1 className="text-base-content font-mono text-2xl text-center">
				Build List
			</h1>
			<div className="overflow-x-auto border border-base-content">
				<table className="table table-zebra">
					<thead>
						<tr>
							<th>Name</th>
							<th>Description</th>
							<th>Links</th>
						</tr>
					</thead>
					<tbody>
						{depList.map((i) => (
							<tr key={i.id}>
								<td>
									<NavLink to={i.href} className="link whitespace-nowrap">
										{i.name}
									</NavLink>
								</td>
								<td className="max-w-xs overflow-x-auto">{i.desc}</td>
								<td>
									<div className="flex flex-col gap-1">
										<NavLink to={i.docs} className="link link-secondary">
											Documentation
										</NavLink>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};
