import { IconPalette } from "@tabler/icons-react";
import { useEffect, useState } from "react";

interface ThemeOptionProps {
	name: string;
	slug: string;
	customCss?: string;
}

const STORAGE_KEY = "app-theme";
const STYLE_TAG_ID = "custom-app-theme";

const BUILTIN_THEMES: ThemeOptionProps[] = [
	{ name: "Black", slug: "black" },
	{ name: "Light", slug: "light" },
	{ name: "Corporate", slug: "corporate" },
];

export const extractCssVariables = (rawCss: string): string => {
	const innerMatch = rawCss.match(/\{([\s\S]*)\}/);
	return (innerMatch ? innerMatch[1] : rawCss).trim();
};

export const ThemeController = () => {
	const [selectedTheme, setSelectedTheme] = useState<ThemeOptionProps>(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) return JSON.parse(saved);
		} catch {}
		return BUILTIN_THEMES[0];
	});

	const [customCss, setCustomCss] = useState<string>(
		() => selectedTheme.customCss || "",
	);

	useEffect(() => {
		const root = document.documentElement;
		let styleTag = document.getElementById(
			STYLE_TAG_ID,
		) as HTMLStyleElement | null;

		if (selectedTheme.slug === "black") {
			root.removeAttribute("data-theme");
			styleTag?.remove();
			localStorage.removeItem(STORAGE_KEY);
			return;
		}

		root.setAttribute("data-theme", selectedTheme.slug);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedTheme));

		if (selectedTheme.customCss) {
			if (!styleTag) {
				styleTag = document.createElement("style");
				styleTag.id = STYLE_TAG_ID;
				document.head.appendChild(styleTag);
			}
			styleTag.textContent = `[data-theme="${selectedTheme.slug}"] {\n${extractCssVariables(selectedTheme.customCss)}\n}`;
		} else {
			styleTag?.remove();
		}
	}, [selectedTheme]);

	const handleCustomCssChange = (value: string) => {
		setCustomCss(value);
		setSelectedTheme({ name: "Custom", slug: "custom", customCss: value });
	};

	return (
		<>
			<button
				type="button"
				className="btn btn-ghost"
				popoverTarget="popover-2"
				style={{ anchorName: "--anchor-2" } as React.CSSProperties}
			>
				<IconPalette />
			</button>
			<ul
				className="dropdown dropdown-start menu bg-base-200 rounded-box mt-5 w-50"
				popover="auto"
				id="popover-2"
				style={{ positionAnchor: "--anchor-2" } as React.CSSProperties}
			>
				{BUILTIN_THEMES.map((i) => (
					<li key={i.slug}>
						<label className="flex items-center gap-5">
							<input
								type="radio"
								className="radio radio-sm theme-controller"
								value={i.slug}
								checked={selectedTheme.slug === i.slug}
								onChange={() => setSelectedTheme(i)}
							/>
							<span>{i.name}</span>
						</label>
					</li>
				))}
				<div className="divider" />
				<li>
					<label className="flex items-center gap-5">
						<input
							type="radio"
							className="radio radio-sm theme-controller"
							value="custom"
							checked={selectedTheme.slug === "custom"}
							onChange={() =>
								setSelectedTheme({
									name: "Custom",
									slug: "custom",
									customCss,
								})
							}
						/>
						<span>Custom</span>
					</label>
				</li>

				{selectedTheme.slug === "custom" && (
					<div className="px-2 pt-1 pb-2">
						<textarea
							className="textarea textarea-bordered textarea-xs w-full font-mono"
							rows={4}
							placeholder="Paste daisyUI theme CSS..."
							value={customCss}
							onChange={(e) => handleCustomCssChange(e.target.value)}
						/>
					</div>
				)}
			</ul>
		</>
	);
};
