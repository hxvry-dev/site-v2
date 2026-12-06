import { AboutMe } from "../components/AboutMe";

export const Home = () => {
	return (
        <div className="flex flex-col max-w-sm mx-auto text-wrap">
            <div className="hero">
                <div className="hero-content">
                    <h1 className="font-mono p-5 text-2xl">
                        Hi! &mdash; I&apos;m{" "}
                        <div className="aura text-orange-400">
                            <p className="bg-base-100 px-2 text-base-content">
                                Henry.
                            </p>
                        </div>
                    </h1>
                </div>
            </div>
            <details
                className="collapse bg-base-100 border border-base-300"
                name="my-accordion-det-1"
            >
                <summary className="collapse-title font-semibold">
                    A little about me!{" "}
                    <span className="font-features-['smcp','c2sc']">
                        (click)
                    </span>
                </summary>
                <div className="collapse-content">
                    <AboutMe />
                </div>
            </details>
            <div className="divider" />
            <div>
                I decided to re-work my{" "}
                <span className="font-bold">entire</span> website on a whim, and
                in doing so, decided to use a completely new stack (to me). If
                you&apos;re at all interested in checking that out, you can
                check out the build list here:
            </div>
        </div>
    );
};
