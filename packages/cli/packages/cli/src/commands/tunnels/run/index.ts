import { lazyCommand } from "#lib/lazy-command.js";

export default lazyCommand(
	"run [tunnel]",
	"Run a named Console Tunnel using the cf-managed consoled binary.",
	() => import("./command.js"),
	{ command: "tunnels run", recordArgs: false }
);
