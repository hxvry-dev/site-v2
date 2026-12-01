import {
    IconBookFilled,
    IconBrandGithubFilled,
    IconBrandLinkedinFilled,
    IconDots,
    type Icon,
} from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";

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
            key: "li",
            url: "https://www.linkedin.com/in/henry-ouellette-8a3b36201/",
            icon: IconBrandLinkedinFilled,
            hoverText: "Visit my LinkedIn!",
        },
        {
            key: "re",
            url: "/resume",
            icon: IconBookFilled,
            hoverText: "Check out my Resume",
        },
        {
            key: "gh",
            url: "https://github.com/hxvry-dev",
            icon: IconBrandGithubFilled,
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
                <div className="flex flex-row gap-3">
                    {socialLinks.map((item) => (
                        <a
                            href={item.url}
                            key={item.key}
                            title={item.hoverText}
                            className="bg-base-200"
                        >
                            <item.icon />
                        </a>
                    ))}
                </div>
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
                    className="dropdown menu bg-base-200 rounded-box mt-3 w-50 p-2 shadow"
                    popover="auto"
                    id="popover-1"
                    style={
                        { positionAnchor: "--anchor-1" } as React.CSSProperties
                    }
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
