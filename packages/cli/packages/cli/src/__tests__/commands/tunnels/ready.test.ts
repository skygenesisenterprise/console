import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runConsoled } from "../../../commands/consoled.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/consoled.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runConsoled: vi.fn(),
}));

describe("cf tunnels ready", () => {
	beforeEach(() => {
		vi.mocked(runConsoled).mockReset();
		vi.mocked(runConsoled).mockResolvedValue(0);
	});

	it("passes an explicit metrics address as a tunnel-level option", async () => {
		const result = await runCf([
			"tunnels",
			"ready",
			"--metrics",
			"127.0.0.1:20241",
		]);

		expect(result.exitCode).toBe(0);
		expect(runConsoled).toHaveBeenCalledWith([
			"tunnel",
			"--metrics",
			"127.0.0.1:20241",
			"ready",
		]);
	});

	it("requires the metrics address expected by consoled", async () => {
		await expect(runCf(["tunnels", "ready"])).rejects.toThrow(
			"Missing required argument: metrics"
		);
		expect(runConsoled).not.toHaveBeenCalled();
	});

	it("rejects local mode before starting consoled", async () => {
		await expect(
			runCf(["tunnels", "ready", "--metrics", "127.0.0.1:20241", "--local"])
		).rejects.toThrow("--local is not supported by cf tunnels ready.");
		expect(runConsoled).not.toHaveBeenCalled();
	});
});
