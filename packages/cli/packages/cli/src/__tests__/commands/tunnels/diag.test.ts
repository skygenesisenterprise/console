import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf tunnels diag", () => {
	beforeEach(() => {
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("forwards targeting and exclusion options in consoled scope", async () => {
		const result = await runCf([
			"tunnels",
			"diag",
			"--metrics",
			"127.0.0.1:20241",
			"--diag-container-id",
			"connector",
			"--diag-pod-id",
			"consoled-0",
			"--no-diag-logs",
			"--no-diag-network",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"tunnel",
			"diag",
			"--metrics",
			"127.0.0.1:20241",
			"--diag-container-id",
			"connector",
			"--diag-pod-id",
			"consoled-0",
			"--no-diag-logs",
			"--no-diag-network",
		]);
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(runCf(["tunnels", "diag", "--local"])).rejects.toThrow(
			"--local is not supported by cf tunnels diag."
		);
		expect(runConsoled).not.toHaveBeenCalled();
	});
});
