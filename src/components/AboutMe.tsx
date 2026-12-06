export const AboutMe = () => {
	const aboutMe: string[] = [
        `I'm a passionate software developer located in the heart of Monroe County, New York.`,
        `I have extensive experience in the Customer Service and Information Technology spaces, and like to think of myself as a self-starting, achievement-based over-achiever.`,
        `I thrive in dynamic and fast-paced work environments where precision and expertise are expected.`,
    ];
    return (
        <ul className="list-disc list-inside">
            {aboutMe.map((i) => (
                <li key={i} className="py-5 font-code font-bold">
                    {i}
                </li>
            ))}
        </ul>
    );
};
