import { IconDots } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";

export const Navbar = () => {
	const popoverRef = useRef<HTMLUListElement>(null);
	const { key } = useLocation();

	useEffect(() => {
		if (key && popoverRef.current?.matches(":popover-open")) {
			popoverRef.current.hidePopover();
		}
	}, [key]);

	return (
		<div className="navbar bg-base-200">
			<div className="navbar-start"></div>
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
					className="dropdown menu bg-base-200 rounded-box mt-3 w-50 p-2 shadow"
					popover="auto"
					id="popover-1"
					style={{ positionAnchor: "--anchor-1" } as React.CSSProperties}
				>
					<li>
						<NavLink to="/">Home</NavLink>
					</li>
					<li>
						<NavLink to="/resume">Resume</NavLink>
					</li>
					<li>
						<NavLink to="/idle-game">Idle Game v3</NavLink>
					</li>
				</ul>
			</div>
		</div>
	);
};
