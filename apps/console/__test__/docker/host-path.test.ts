import { mapPathToHostTree } from "@console/server/utils/docker/host-path";
import { describe, expect, it } from "vitest";

const BASE_PATH = "/etc/console";
const VOLUME_PATH = "/var/lib/docker/volumes/console-config/_data";

describe("mapPathToHostTree", () => {
	it("leaves a path outside the configuration tree alone", () => {
		expect(mapPathToHostTree("/srv/data", BASE_PATH, VOLUME_PATH)).toBe(
			"/srv/data",
		);
	});

	it("leaves a sibling directory that only shares the prefix alone", () => {
		expect(
			mapPathToHostTree("/etc/console-old/torrc", BASE_PATH, VOLUME_PATH),
		).toBe("/etc/console-old/torrc");
	});

	it("keeps the path when the tree is mounted at the same path", () => {
		expect(
			mapPathToHostTree("/etc/console/onion/abc/torrc", BASE_PATH, BASE_PATH),
		).toBe("/etc/console/onion/abc/torrc");
	});

	it("maps the path onto the source the daemon mounts", () => {
		expect(
			mapPathToHostTree(
				"/etc/console/onion/abc/torrc",
				BASE_PATH,
				VOLUME_PATH,
			),
		).toBe(`${VOLUME_PATH}/onion/abc/torrc`);
	});

	it("maps the configuration root itself", () => {
		expect(mapPathToHostTree(BASE_PATH, BASE_PATH, VOLUME_PATH)).toBe(
			VOLUME_PATH,
		);
	});
});
