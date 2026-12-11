import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf access ssh-config", () => {
	beforeEach(() => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", undefined);
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("prints an SSH configuration through consoled", async () => {
		const result = await runCf([
			"access",
			"ssh-config",
			"--hostname",
			"ssh.example.com",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"ssh-config",
			"--hostname",
			"ssh.example.com",
		]);
	});

	it("includes short-lived certificate configuration when requested", async () => {
		const result = await runCf(["access", "ssh-config", "--short-lived-cert"]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"ssh-config",
			"--short-lived-cert",
		]);
	});

	it("rejects FedRAMP before generating an incompatible configuration", async () => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", "fedramp_high");

		await expect(runCf(["access", "ssh-config"])).rejects.toThrow(
			"cf access ssh-config does not support FedRAMP because consoled does not include --fedramp in its generated SSH configuration."
		);
		expect(runConsoled).not.toHaveBeenCalled();
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(runCf(["access", "ssh-config", "--local"])).rejects.toThrow(
			"--local is not supported by cf access ssh-config."
		);
		expect(runConsoled).not.toHaveBeenCalled();
	});
});
