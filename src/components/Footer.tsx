import { NavLink, useLocation } from "react-router";

export const Footer = () => {
	const location = useLocation();
	const pathnames = location.pathname.split("/").filter((x) => x);
	return (
		<footer className="footer footer-center fixed bottom-0 left-0 right-0 z-50 bg-base-300 text-base-content p-4 shadow-md">
			<div className="breadcrumbs text-sm">
				<ul>
					<li className="link link-accent">
						<NavLink to="/">Home</NavLink>
					</li>
					{pathnames.map((value, index) => {
						const isLast = index === pathnames.length - 1;
						const to = `/${pathnames.slice(0, index + 1).join("/")}`;

						// Format slug: "account-settings" -> "Account Settings"
						const label = decodeURIComponent(value)
							.replace(/-/g, " ")
							.replace(/\b\w/g, (char) => char.toUpperCase());

						return (
							<li key={to} className="link">
								{isLast ? (
									<span>{label}</span>
								) : (
									<NavLink to={to}>{label}</NavLink>
								)}
							</li>
						);
					})}
				</ul>
			</div>
		</footer>
	);
};
