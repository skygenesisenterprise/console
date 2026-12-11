import { console } from "@console/vite-plugin";

export default {
	run: {
		tasks: {
			"task:check:type": {
				command: "tsrs --noEmit",
				dependsOn: [
					{ task: "task:build", from: ["dependencies", "devDependencies"] },
				],
				cache: false,
			},
		},
	},
	plugins: [
		console({
			inspectorPort: false,
			persistState: false,
			types: { includeRuntime: false },
		}),
	],
};
