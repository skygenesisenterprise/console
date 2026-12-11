import { console } from "@console/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		console({
			inspectorPort: false,
			persistState: false,
			types: { includeRuntime: false },
		}),
	],
});
