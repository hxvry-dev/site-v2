import {
	IconBookFilled,
	IconBrandGithubFilled,
	IconBrandLinkedinFilled,
	type Icon,
} from "@tabler/icons-react";

interface SocialLinkProps {
	key: string;
	url: string;
    icon: Icon;
    title?: string;
	hoverText?: string;
}
export const Footer = () => {
    const roundry = new URL(
        "../images/roundry_nobg.png?as=png&width=64",
        import.meta.url,
    ).href;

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
	return (
        <footer className="footer footer-center bg-base-300 text-base-content items-center p-4">
            <nav className="grid-flow-col gap-4 md:place-self-center">
                {socialLinks.map((item) => (
                    <a href={item.url} key={item.key} title={item.hoverText}>
                        <item.icon />
                    </a>
                ))}
            </nav>
        </footer>
    );
};
