import {
	buildGatewayErrorsEnv,
	getGatewayErrorsImage,
} from "@console/server";
import { describe, expect, test } from "vitest";

const dockerWithImage = (image: string) =>
	({
		getContainer: () => ({
			inspect: async () => ({ Config: { Image: image } }),
		}),
	}) as unknown as Parameters<typeof getGatewayErrorsImage>[0];

describe("buildGatewayErrorsEnv", () => {
	test("passes the validated page configuration to the sidecar", () => {
		const env = buildGatewayErrorsEnv({
			CONSOLE_GATEWAY_BRAND_NAME: "Acme",
			CONSOLE_GATEWAY_DOCS_URL: "https://docs.example.com",
			CONSOLE_GATEWAY_STATUS_URL: "https://status.example.com",
			CONSOLE_GATEWAY_SUPPORT_URL: "javascript:alert(1)",
			CONSOLE_GATEWAY_LOCALE: "fr",
			IS_CLOUD: "true",
		});

		expect(env).toContain("CONSOLE_GATEWAY_BRAND_NAME=Acme");
		expect(env).toContain(
			"CONSOLE_GATEWAY_DOCS_URL=https://docs.example.com/",
		);
		expect(env).toContain(
			"CONSOLE_GATEWAY_STATUS_URL=https://status.example.com/",
		);
		expect(env).toContain("CONSOLE_GATEWAY_LOCALE=fr");
		expect(env).toContain("CONSOLE_GATEWAY_PORT=8080");
		expect(env).toContain("IS_CLOUD=true");
		expect(env.some((value) => value.startsWith("CONSOLE_GATEWAY_SUPPORT_URL="))).toBe(
			false,
		);
	});

	test("uses safe defaults when no overrides are present", () => {
		const env = buildGatewayErrorsEnv({});
		expect(env).toContain("CONSOLE_GATEWAY_BRAND_NAME=Console");
		expect(env).toContain("CONSOLE_GATEWAY_LOCALE=en");
		expect(env).toContain("IS_CLOUD=false");
	});
});

describe("getGatewayErrorsImage", () => {
	test("prefers the explicit sidecar image", async () => {
		const image = await getGatewayErrorsImage(
			dockerWithImage("ignored:latest"),
			undefined,
			{ CONSOLE_GATEWAY_ERRORS_IMAGE: "node:24-alpine" },
		);
		expect(image).toBe("node:24-alpine");
	});

	test("reuses the running control-plane image", async () => {
		const image = await getGatewayErrorsImage(
			dockerWithImage("console:local"),
			undefined,
			{},
		);
		expect(image).toBe("console:local");
	});

	test("builds the image from CONSOLE_IMAGE and CONSOLE_VERSION", async () => {
		const image = await getGatewayErrorsImage(
			dockerWithImage("console:local"),
			"server-1",
			{
				CONSOLE_IMAGE: "ghcr.io/example/console",
				CONSOLE_VERSION: "v1.2.3",
			},
		);
		expect(image).toBe("ghcr.io/example/console:v1.2.3");
	});

	test("does not append a tag to an image that already has one", async () => {
		const image = await getGatewayErrorsImage(
			dockerWithImage("console:local"),
			"server-1",
			{ CONSOLE_IMAGE: "ghcr.io/example/console:canary" },
		);
		expect(image).toBe("ghcr.io/example/console:canary");
	});
});
