import { addConsoleNetworkToService } from "@console/server";
import { describe, expect, it } from "vitest";

describe("addConsoleNetworkToService", () => {
	it("should add network to an empty array", () => {
		const result = addConsoleNetworkToService([]);
		expect(result).toEqual(["console-network", "default"]);
	});

	it("should not add duplicate network to an array", () => {
		const result = addConsoleNetworkToService(["console-network"]);
		expect(result).toEqual(["console-network", "default"]);
	});

	it("should add network to an existing array with other networks", () => {
		const result = addConsoleNetworkToService(["other-network"]);
		expect(result).toEqual(["other-network", "console-network", "default"]);
	});

	it("should add network to an object if networks is an object", () => {
		const result = addConsoleNetworkToService({ "other-network": {} });
		expect(result).toEqual({
			"other-network": {},
			"console-network": {},
			default: {},
		});
	});

	it("should not duplicate default network when already present", () => {
		const result = addConsoleNetworkToService(["default", "console-network"]);
		expect(result).toEqual(["default", "console-network"]);
	});
});
