import { writeFile } from "node:fs/promises";
import { runInTempDir } from "@console/workers-utils/test-helpers";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf access login", () => {
	runInTempDir();

	beforeEach(() => {
		vi.stubEnv("CONSOLE_API_TOKEN", undefined);
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", undefined);
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("restores dotenv credentials before starting consoled", async () => {
		await writeFile(
			".env",
			[
				"CONSOLE_API_TOKEN=file-token",
				"CONSOLE_COMPLIANCE_REGION=fedramp_high",
			].join("\n")
		);
		let inheritedApiToken: string | undefined;
		vi.mocked(runConsoled).mockImplementationOnce(async () => {
			inheritedApiToken = process.env.CONSOLE_API_TOKEN;
			return 0;
		});

		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"login",
			"https://app.example.com",
		]);
		expect(inheritedApiToken).toBeUndefined();
	});

	it("uses the FedRAMP Access flow for FedRAMP projects", async () => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"login",
			"https://app.example.com",
		]);
	});

	it("starts the Access login flow", async () => {
		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"login",
			"https://app.example.com",
		]);
	});

	it("forwards the global quiet flag to consoled login", async () => {
		const result = await runCf([
			"access",
			"login",
			"https://app.example.com",
			"--quiet",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"login",
			"--quiet",
			"https://app.example.com",
		]);
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(
			runCf(["access", "login", "https://app.example.com", "--local"])
		).rejects.toThrow("--local is not supported by cf access login.");
		expect(runConsoled).not.toHaveBeenCalled();
	});
});
