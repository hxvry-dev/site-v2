import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";

import "./App.css";

import { Home } from "./pages/Home";
import { RootLayout } from "./pages/RootLayout";
import { Soon } from "./pages/Soon";
import { Projects } from "./pages/Projects";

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
                        <Route path="*" element={<Soon />} />
                    </Route>
				</Routes>
			</BrowserRouter>
		</StrictMode>,
	);
}
