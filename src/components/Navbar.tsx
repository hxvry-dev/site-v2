import {
	type Icon,
	IconBookFilled,
	IconBrandGithubFilled,
	IconBrandLinkedinFilled,
	IconDots,
	IconPick,
} from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { ThemeController } from "./ThemeController";

interface SocialLinkProps {
	key: string;
	url: string;
	icon: Icon;
	title?: string;
	hoverText?: string;
}

export const Navbar = () => {
	const socialLinks: SocialLinkProps[] = [
		{
			key: "re",
			url: "/resume",
			icon: IconBookFilled,
			title: "Resume",
			hoverText: "Check out my Resume",
		},
		{
			key: "pr",
			url: "/projects",
			icon: IconPick,
			title: "Projects",
			hoverText: "Check out my projects",
		},
		{
			key: "li",
			url: "https://www.linkedin.com/in/henry-ouellette-8a3b36201/",
			icon: IconBrandLinkedinFilled,
			title: "LinkedIn",
			hoverText: "Visit my LinkedIn!",
		},
		{
			key: "gh",
			url: "https://github.com/hxvry-dev",
			icon: IconBrandGithubFilled,
			title: "GitHub",
			hoverText: "Visit my GitHub!",
		},
	];

	const popoverRef = useRef<HTMLUListElement>(null);
	const { key } = useLocation();

	useEffect(() => {
		if (key && popoverRef.current?.matches(":popover-open")) {
			popoverRef.current.hidePopover();
		}
	}, [key]);

	return (
		<div className="navbar bg-base-200">
			<div className="navbar-start">
				<ThemeController />
			</div>
			<div className="navbar-center">
				<NavLink to="/" className="font-logo text-2xl">
					HO
				</NavLink>
			</div>
			<div className="navbar-end">
				<button
					type="button"
					className="btn btn-ghost"
					popoverTarget="popover-1"
					style={{ anchorName: "--anchor-1" }}
				>
					<IconDots />
				</button>
				<ul
					ref={popoverRef}
					className="dropdown dropdown-end menu bg-base-200 rounded-box mt-5 w-50"
					popover="auto"
					id="popover-1"
					style={{ positionAnchor: "--anchor-1" } as React.CSSProperties}
				>
					{socialLinks.map((i) => (
						<li key={i.key}>
							<NavLink to={i.url} className="flex items-center gap-5">
								<i.icon />
								{i.title}
							</NavLink>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};
