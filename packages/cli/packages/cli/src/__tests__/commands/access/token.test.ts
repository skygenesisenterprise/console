import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf access token", () => {
	beforeEach(() => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", undefined);
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("prints a token through consoled", async () => {
		const result = await runCf(["access", "token", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"token",
			"https://app.example.com",
		]);
	});

	it("requires an application URL", async () => {
		await expect(runCf(["access", "token"])).rejects.toThrow(
			"Not enough non-option arguments"
		);
		expect(runConsoled).not.toHaveBeenCalled();
	});

	it("uses the FedRAMP Access flow from the compliance context", async () => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf(["access", "token", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"token",
			"https://app.example.com",
		]);
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(
			runCf(["access", "token", "https://app.example.com", "--local"])
		).rejects.toThrow("--local is not supported by cf access token.");
		expect(runConsoled).not.toHaveBeenCalled();
	});
});
