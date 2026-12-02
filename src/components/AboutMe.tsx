interface AboutMeProps {
	facts: string[];
}

export const AboutMe = () => {
	const aboutMe: AboutMeProps = { facts: ["test 1", "test 2", "test 3"] };
	return (
		<div>
			<ul className="list-disc">
				{aboutMe.facts.map((i) => (
					<li key={i}>{i}</li>
				))}
			</ul>
		</div>
	);
};
