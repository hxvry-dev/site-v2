import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";

import "./App.css";

import { BuildList } from "./components/BuildList";
import { IdleGame } from "./components/game/IdleGame";
import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { RootLayout } from "./pages/RootLayout";
import { Soon } from "./pages/Soon";

const container = document.getElementById("app");

if (container) {
	const root = createRoot(container);
	root.render(
		<StrictMode>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<RootLayout />}>
						<Route index element={<Home />} />
						<Route path="projects" element={<Projects />} />
						<Route path="build-list" element={<BuildList />} />
						<Route path="idle-game" element={<IdleGame />} />
						<Route path="*" element={<Soon />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</StrictMode>,
	);
}
