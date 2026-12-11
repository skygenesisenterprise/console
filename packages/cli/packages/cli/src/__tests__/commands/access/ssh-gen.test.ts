import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf access ssh-gen", () => {
	beforeEach(() => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", undefined);
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("uses the FedRAMP Access flow for FedRAMP projects", async () => {
		vi.stubEnv("CONSOLE_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf([
			"access",
			"ssh-gen",
			"--hostname",
			"ssh.example.com",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"ssh-gen",
			"--hostname",
			"ssh.example.com",
		]);
	});

	it("generates a certificate through consoled", async () => {
		const result = await runCf([
			"access",
			"ssh-gen",
			"--hostname",
			"ssh.example.com",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"access",
			"ssh-gen",
			"--hostname",
			"ssh.example.com",
		]);
	});

	it("requires a hostname before starting consoled", async () => {
		await expect(runCf(["access", "ssh-gen"])).rejects.toThrow(
			"Missing required argument: hostname"
		);
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(
			runCf(["access", "ssh-gen", "--hostname", "ssh.example.com", "--local"])
		).rejects.toThrow("--local is not supported by cf access ssh-gen.");
		expect(runConsoled).not.toHaveBeenCalled();
	});

	it("propagates consoled's exit code", async () => {
		vi.mocked(runConsoled).mockResolvedValueOnce(7);

		const result = await runCf([
			"access",
			"ssh-gen",
			"--hostname",
			"ssh.example.com",
		]);

		expect(result.exitCode).toBe(7);
	});
});
