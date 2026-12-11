import { addConsoleNetworkToRoot } from "@console/server";
import { describe, expect, it } from "vitest";

describe("addConsoleNetworkToRoot", () => {
	it("should create network object if networks is undefined", () => {
		const result = addConsoleNetworkToRoot(undefined);
		expect(result).toEqual({ "console-network": { external: true } });
	});

	it("should add network to an empty object", () => {
		const result = addConsoleNetworkToRoot({});
		expect(result).toEqual({ "console-network": { external: true } });
	});

	it("should not modify existing network configuration", () => {
		const existing = { "console-network": { external: false } };
		const result = addConsoleNetworkToRoot(existing);
		expect(result).toEqual({ "console-network": { external: true } });
	});

	it("should add network alongside existing networks", () => {
		const existing = { "other-network": { external: true } };
		const result = addConsoleNetworkToRoot(existing);
		expect(result).toEqual({
			"other-network": { external: true },
			"console-network": { external: true },
		});
	});
});
