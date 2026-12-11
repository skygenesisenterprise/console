import type { inferRouterOutputs } from "@trpc/server";
import {
	BarChartHorizontalBigIcon,
	Bell,
	BlocksIcon,
	BookIcon,
	BotIcon,
	CircleHelp,
	ClipboardList,
	Clock,
	Folder,
	GalleryVerticalEnd,
	GitBranch,
	Globe,
	HardDrive,
	House,
	LayoutGrid,
	LogIn,
	Network,
	Package,
	PanelsTopLeft,
	Rocket,
	Server,
	ShieldCheck,
	Smartphone,
	Tags,
	Users,
	Vault,
	Waypoints,
	type LucideIcon,
} from "lucide-react";
import type { AppRouter } from "@/server/api/root";

type AuthQueryOutput = inferRouterOutputs<AppRouter>["user"]["get"];
type PermissionsOutput =
	inferRouterOutputs<AppRouter>["user"]["getPermissions"];

export type NavigationContext = {
	auth?: AuthQueryOutput;
	permissions?: PermissionsOutput;
};

export type NavigationItem = {
	/** Stable destination identifier, independent from its label and href. */
	id: string;
	label: string;
	href: string;
	icon: LucideIcon;
	activeTab?: string | null;
	activeRoutes?: Array<{ href: string; activeTab?: string | null }>;
	isEnabled?: (opts: NavigationContext) => boolean;
};

/**
 * A logical grouping inside a section.
 *
 * Groups are **structural only**: `SidebarNavigation` renders one flat list per
 * section, so group labels are not displayed. They exist to keep the shared
 * model readable and to preserve a stable ordering that both the sidebar and
 * the breadcrumb consume.
 */
export type NavigationGroup = {
	id: string;
	label: string;
	items: NavigationItem[];
	isEnabled?: (opts: NavigationContext) => boolean;
};
export type NavigationSection = {
	id: string;
	label: string;
	items: NavigationItem[];
	groups?: NavigationGroup[];
	isEnabled?: (opts: NavigationContext) => boolean;
};

export type ExternalNavigationItem = {
	id: string;
	label: string;
	href: string;
	icon: LucideIcon;
	isEnabled?: (opts: NavigationContext) => boolean;
};

export type Navigation = {
	sections: NavigationSection[];
	external: ExternalNavigationItem[];
};

type ActiveRoute = {
	href: string;
	activeTab?: string | null;
};

/**
 * Intrinsic properties of a destination: its identity, where it lives and how
 * it is reached. Presentation concerns (section, group, order and label
 * overrides) belong to the layouts below.
 */
type NavigationDestination = {
	label: string;
	href: string;
	icon: LucideIcon;
	activeTab?: string | null;
	activeRoutes?: readonly ActiveRoute[];
	isEnabled?: (opts: NavigationContext) => boolean;
};

/**
 * Every page reachable from the sidebar, declared once. The object key is the
 * stable destination id used by layouts and rendered as `NavigationItem.id`.
 */
const NAVIGATION_DESTINATIONS = {
	home: {
		label: "Home",
		href: "/dashboard/home",
		icon: House,
	},
	projects: {
		label: "Projects",
		href: "/dashboard/projects",
		icon: Folder,
	},
	monitoring: {
		label: "Monitoring",
		href: "/dashboard/monitoring",
		icon: BarChartHorizontalBigIcon,
	},
	services: {
		label: "Services",
		href: "/dashboard/overview",
		icon: LayoutGrid,
		activeTab: null,
		isEnabled: ({ permissions }) => !!permissions?.service.read,
	},
	deployments: {
		label: "Deployments",
		href: "/dashboard/deployments",
		icon: Rocket,
		activeTab: null,
		isEnabled: ({ permissions }) => !!permissions?.deployment.read,
	},
	schedules: {
		label: "Schedules",
		href: "/dashboard/schedules",
		icon: Clock,
		isEnabled: ({ permissions }) => !!permissions?.organization.update,
	},
	servers: {
		label: "Servers",
		href: "/dashboard/settings/servers",
		icon: Server,
		isEnabled: ({ permissions }) => !!permissions?.server.read,
	},
	docker: {
		label: "Docker",
		href: "/dashboard/docker",
		icon: BlocksIcon,
		activeTab: null,
		isEnabled: ({ permissions }) => !!permissions?.docker.read,
	},
	swarm: {
		label: "Swarm",
		href: "/dashboard/swarm",
		icon: Waypoints,
		isEnabled: ({ permissions }) => !!permissions?.docker.read,
	},
	networks: {
		label: "Networks",
		href: "/dashboard/networks",
		icon: Network,
		isEnabled: ({ permissions }) => !!permissions?.docker.read,
	},
	traefik: {
		label: "Traefik Manager",
		href: "/dashboard/traefik",
		icon: GalleryVerticalEnd,
		isEnabled: ({ permissions }) => !!permissions?.traefikFiles.read,
	},
	certificates: {
		label: "Certificates",
		href: "/dashboard/settings/certificates",
		icon: ShieldCheck,
		isEnabled: ({ permissions }) => !!permissions?.certificate.read,
	},
	sso: {
		label: "SSO",
		href: "/dashboard/settings/sso",
		icon: LogIn,
		isEnabled: ({ permissions }) => !!permissions?.organization.update,
	},
	secrets: {
		label: "Secrets Manager",
		href: "/dashboard/settings/secrets",
		icon: Vault,
		isEnabled: ({ permissions }) => !!permissions?.vaultProvider.create,
	},
	gitProviders: {
		label: "Git Providers",
		href: "/dashboard/settings/git-providers",
		icon: GitBranch,
		isEnabled: ({ permissions }) => !!permissions?.gitProviders.read,
	},
	containerRegistries: {
		label: "Container Registries",
		href: "/dashboard/settings/registry",
		icon: Package,
		isEnabled: ({ permissions }) => !!permissions?.registry.read,
	},
	dnsProviders: {
		label: "DNS Providers",
		href: "/dashboard/settings/dns",
		icon: Globe,
		isEnabled: ({ permissions }) => !!permissions?.dnsProvider.read,
	},
	objectStorage: {
		label: "Object Storage",
		href: "/dashboard/settings/destinations",
		icon: HardDrive,
		isEnabled: ({ permissions }) => !!permissions?.objectStorage.read,
	},
	aiProviders: {
		label: "AI Providers",
		href: "/dashboard/settings/ai",
		icon: BotIcon,
		isEnabled: ({ permissions }) => !!permissions?.organization.update,
	},
	webServer: {
		label: "Web Server",
		href: "/dashboard/settings/server",
		icon: PanelsTopLeft,
		isEnabled: ({ permissions }) => !!permissions?.organization.update,
	},
	team: {
		label: "Users",
		href: "/dashboard/settings/users",
		icon: Users,
		isEnabled: ({ permissions }) => !!permissions?.member.read,
	},
	sessions: {
		label: "Sessions",
		href: "/dashboard/settings/sessions",
		icon: Smartphone,
	},
	auditLogs: {
		label: "Audit Logs",
		href: "/dashboard/settings/audit-logs",
		icon: ClipboardList,
		isEnabled: ({ permissions }) => !!permissions?.auditLog.read,
	},
	tags: {
		label: "Tags",
		href: "/dashboard/settings/tags",
		icon: Tags,
		isEnabled: ({ permissions }) => !!permissions?.tag.read,
	},
	notifications: {
		label: "Notifications",
		href: "/dashboard/settings/notifications",
		icon: Bell,
		isEnabled: ({ permissions }) => !!permissions?.notification.read,
	},
} satisfies Record<string, NavigationDestination>;

type NavigationDestinationId = keyof typeof NAVIGATION_DESTINATIONS;

/**
 * A destination as it appears in the shared navigation tree.
 */
type NavigationPlacement = {
	destination: NavigationDestinationId;
	label?: string;
};

type NavigationGroupDefinition = {
	id: string;
	label: string;
	items: readonly NavigationPlacement[];
	isEnabled?: (opts: NavigationContext) => boolean;
};

type NavigationSectionId = "overview" | "infrastructure" | "organization";

type NavigationSectionDefinition = {
	id: NavigationSectionId;
	label: string;
	items?: readonly NavigationPlacement[];
	groups?: readonly NavigationGroupDefinition[];
	isEnabled?: (opts: NavigationContext) => boolean;
};

const NAVIGATION_SECTIONS: readonly NavigationSectionDefinition[] = [
	{
		id: "overview",
		label: "Overview",
		groups: [
			{
				id: "workspace",
				label: "Workspace",
				items: [{ destination: "home" }, { destination: "projects" }],
			},
			{
				id: "operations",
				label: "Operations",
				items: [{ destination: "monitoring" }],
			},
			{
				id: "delivery",
				label: "Delivery",
				items: [
					{ destination: "services" },
					{ destination: "deployments" },
					{ destination: "schedules" },
				],
			},
		],
	},
	{
		id: "infrastructure",
		label: "Infrastructure",
		groups: [
			{
				id: "compute-runtime",
				label: "Compute & Runtime",
				items: [
					{ destination: "servers" },
					{ destination: "docker" },
					{ destination: "swarm" },
				],
			},
			{
				id: "networking-edge",
				label: "Networking & Edge",
				items: [
					{ destination: "networks" },
					{ destination: "traefik" },
					{ destination: "dnsProviders" },
					{ destination: "webServer" },
				],
			},
			{
				id: "storage-data",
				label: "Storage & Data",
				items: [{ destination: "objectStorage" }],
			},
			{
				id: "security-secrets",
				label: "Security & Secrets",
				items: [
					{ destination: "certificates" },
					{ destination: "sso" },
					{ destination: "secrets" },
				],
			},
			{
				id: "integrations-providers",
				label: "Integrations & Providers",
				items: [
					{ destination: "gitProviders" },
					{ destination: "containerRegistries" },
					{ destination: "aiProviders" },
				],
			},
		],
	},
	{
		id: "organization",
		label: "Organization",
		groups: [
			{
				id: "members-access",
				label: "Members & Access",
				items: [
					{ destination: "team" },
					{ destination: "sessions" },
				],
			},
			{
				id: "governance",
				label: "Governance",
				items: [
					{ destination: "auditLogs" },
					{ destination: "tags" },
				],
			},
			{
				id: "account",
				label: "Account",
				items: [{ destination: "notifications" }],
			},
		],
	},
];

type ExternalNavigationDestination = {
	label: string;
	href: string;
	icon: LucideIcon;
	isEnabled?: (opts: NavigationContext) => boolean;
};

const EXTERNAL_DESTINATIONS = {
	documentation: {
		label: "Documentation",
		href: "https://docs.console.com/docs/core",
		icon: BookIcon,
	},
	support: {
		label: "Support",
		href: "https://console.com/community",
		icon: CircleHelp,
	},
} satisfies Record<string, ExternalNavigationDestination>;

type ExternalDestinationId = keyof typeof EXTERNAL_DESTINATIONS;

/** Externally hosted destinations, in rendered order. */
const EXTERNAL_LINKS: readonly {
	destination: ExternalDestinationId;
}[] = [{ destination: "documentation" }, { destination: "support" }];

function getRoute(href: string): { pathname: string; tab?: string } {
	const [pathname = "", query = ""] = href.split("?", 2);
	return {
		pathname,
		tab: new URLSearchParams(query).get("tab") ?? undefined,
	};
}

function normalizePathname(pathname: string): string {
	const normalized = pathname.replace(/\/+$/, "") || "/";
	if (
		normalized === "/dashboard/projects" ||
		normalized.startsWith("/dashboard/projects/")
	) {
		return normalized.replace(
			/^\/dashboard\/projects(?=\/|$)/,
			"/dashboard/project",
		);
	}
	return normalized;
}

function routeMatches(opts: {
	itemUrl: string;
	pathname: string;
	activeTab?: string | null;
	currentTab?: string;
}): boolean {
	const itemRoute = getRoute(opts.itemUrl);
	const currentPathname = normalizePathname(opts.pathname);
	const targetPathname = normalizePathname(itemRoute.pathname);
	if (
		currentPathname !== targetPathname &&
		!currentPathname.startsWith(`${targetPathname}/`)
	) {
		return false;
	}

	const expectedTab =
		opts.activeTab !== undefined ? opts.activeTab : itemRoute.tab;
	if (expectedTab === null) return opts.currentTab === undefined;
	if (expectedTab !== undefined) return opts.currentTab === expectedTab;
	return true;
}

export function isActiveRoute(opts: {
	itemUrl: string;
	pathname: string;
	activeTab?: string | null;
	currentTab?: string;
}): boolean {
	return routeMatches(opts);
}

type VisibilityRules = {
	isEnabled?: (opts: NavigationContext) => boolean;
};

/** Single visibility pass shared by sections, groups and destinations. */
function isVisible(
	node: VisibilityRules,
	context: NavigationContext,
): boolean {
	return node.isEnabled?.(context) ?? true;
}
function resolvePlacement(
	placement: NavigationPlacement,
	context: NavigationContext,
): NavigationItem | undefined {
	const destination: NavigationDestination =
		NAVIGATION_DESTINATIONS[placement.destination];

	if (!isVisible(destination, context)) return undefined;

	return {
		id: placement.destination,
		label: placement.label ?? destination.label,
		href: destination.href,
		icon: destination.icon,
		activeTab: destination.activeTab,
		activeRoutes: destination.activeRoutes
			? [...destination.activeRoutes]
			: undefined,
		isEnabled: destination.isEnabled,
	};
}

function resolveItems(
	placements: readonly NavigationPlacement[],
	context: NavigationContext,
): NavigationItem[] {
	const items: NavigationItem[] = [];
	for (const placement of placements) {
		const item = resolvePlacement(placement, context);
		if (item) items.push(item);
	}
	return items;
}

function resolveSection(
	section: NavigationSectionDefinition,
	context: NavigationContext,
): NavigationSection | undefined {
	if (!isVisible(section, context)) return undefined;

	const items = resolveItems(section.items ?? [], context);
	const groups: NavigationGroup[] = [];

	for (const group of section.groups ?? []) {
		if (!isVisible(group, context)) continue;
		const groupItems = resolveItems(group.items, context);
		if (groupItems.length === 0) continue;
		groups.push({
			id: group.id,
			label: group.label,
			items: groupItems,
			isEnabled: group.isEnabled,
		});
	}

	if (items.length === 0 && groups.length === 0) return undefined;

	return {
		id: section.id,
		label: section.label,
		items,
		groups: groups.length > 0 ? groups : undefined,
		isEnabled: section.isEnabled,
	};
}

export function createNavigation(opts: {
	auth?: AuthQueryOutput;
	permissions?: PermissionsOutput;
	whitelabeling?: {
		docsUrl?: string | null;
		supportUrl?: string | null;
	} | null;
}): Navigation {
	const context: NavigationContext = {
		auth: opts.auth,
		permissions: opts.permissions,
	};

	const external: ExternalNavigationItem[] = [];
	for (const { destination: id } of EXTERNAL_LINKS) {
		const destination: ExternalNavigationDestination =
			EXTERNAL_DESTINATIONS[id];
		if (!isVisible(destination, context)) continue;

		// Whitelabeling is matched by stable id rather than by mutable label.
		const href =
			id === "documentation" && opts.whitelabeling?.docsUrl
				? opts.whitelabeling.docsUrl
				: id === "support" && opts.whitelabeling?.supportUrl
					? opts.whitelabeling.supportUrl
					: destination.href;

		external.push({
			id,
			label: destination.label,
			href,
			icon: destination.icon,
			isEnabled: destination.isEnabled,
		});
	}

	const sections: NavigationSection[] = [];
	for (const section of NAVIGATION_SECTIONS) {
		const resolved = resolveSection(section, context);
		if (resolved) sections.push(resolved);
	}

	return { sections, external };
}

/**
 * Flat rendering order of a section: direct items first, then each group in
 * declaration order. The sidebar and the breadcrumb both use this helper so
 * they can never disagree about which entry comes first.
 */
export function navigationSectionItems(
	section: NavigationSection,
): NavigationItem[] {
	return [
		...section.items,
		...(section.groups?.flatMap((group) => group.items) ?? []),
	];
}

/**
 * Single source of truth for whether a rendered navigation entry is active.
 * It accounts for the item's primary route, its optional `activeRoutes`, the
 * `activeTab` overrides and the `?tab=` query parameter.
 */
export function isNavigationItemActive(
	item: NavigationItem,
	location: { pathname: string; tab?: string },
): boolean {
	return [
		{ href: item.href, activeTab: item.activeTab },
		...(item.activeRoutes ?? []),
	].some((route) =>
		isActiveRoute({
			itemUrl: route.href,
			pathname: location.pathname,
			activeTab: route.activeTab,
			currentTab: location.tab,
		}),
	);
}

export function findActiveNavigation(
	navigation: Navigation,
	location: { pathname: string; tab?: string },
): { section: NavigationSection; item: NavigationItem } | undefined {
	for (const section of navigation.sections) {
		const item = navigationSectionItems(section).find((candidate) =>
			isNavigationItemActive(candidate, location),
		);
		if (item) return { section, item };
	}

	return undefined;
}
