<div align="center">

<h1>The Enterprise Console</h1>

<p><strong>The central management and operational control plane of Sky Genesis Enterprise.</strong></p>

<p>A governed interface for administering, observing and orchestrating SGE products, infrastructure and communities while preserving the autonomy of each connected system.</p>

<p>
  <a href="https://console.skygenesisenterprise.com">Console</a> ·
  <a href="https://api.skygenesisenterprise.com">API</a> ·
  <a href="https://status.skygenesisenterprise.com">Status</a> ·
  <a href="https://mcp.skygenesisenterprise.com">MCP</a> ·
  <a href="https://github.com/skygenesisenterprise/console/issues">Issues</a>
</p>

<p>
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache--2.0-4c9aff"></a>
  <a href="https://nodejs.org"><img alt="Node.js 24" src="https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white"></a>
  <a href="https://pnpm.io"><img alt="pnpm 12" src="https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white"></a>
  <a href="https://discord.gg/GUkDugVh34"><img alt="Discord" src="https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white"></a>
</p>

</div>

---

## Overview

SGE Console is the internal platform through which Sky Genesis Enterprise
intends to coordinate administration, operational visibility and approved
actions across its software, cloud, infrastructure and community ecosystem.
It is designed as a **central management and operational control plane**,
not as a replacement for the products it manages.

The platform's direction is to connect systems through explicit APIs and
provider adapters. Each product remains responsible for its own data and
runtime; Console should consume only the resources and operations that its
integration is authorized to use.

### Vision and objectives

- Give authorized SGE collaborators a consistent view of operational
  resources and events.
- Provide governed workflows for approved administrative and operational
  actions.
- Integrate SGE products and infrastructure providers through maintainable,
  permission-aware interfaces.
- Keep authentication, authorization, auditability and service ownership
  explicit at every integration boundary.
- Preserve the technical autonomy of connected products rather than coupling
  Console to their internal databases.

## Product surfaces and implementation status

The hostnames below describe the intended service boundaries. DNS, routing,
production availability and access policy are deployment concerns and are not
proven by the presence of a URL in this README.

| Surface | Intended responsibility | Current repository status |
| --- | --- | --- |
| **Console** — `console.skygenesisenterprise.com` | Private administration interface for authorized SGE collaborators. | `apps/console` contains the main Next.js application, tRPC/API routes, authentication and resource-management interfaces. Production account provisioning must still enforce the SGE-only access policy. |
| **API** — `api.skygenesisenterprise.com` | Public, documented contract exposing only explicitly approved resources and operations. | The application contains tRPC/OpenAPI surfaces. `apps/api` is a separate API-key-protected deployment-event service, not by itself the complete public SGE API. The public hostname and its allowlisted contract must be verified in deployment configuration. |
| **MCP** — `mcp.skygenesisenterprise.com` | Scoped access for approved AI clients and agents. | `packages/mcp` contains a separate MCP worker implementation, but it is outside the root pnpm workspace. Its current deployment configuration does not establish the requested SGE hostname or API binding. |
| **Discord Bot** | Provide approved operations and information to official Discord communities. | `bot/` contains a Discord.js bot, command/component routing, guild settings and persistent storage. A fully synchronized, bidirectional Console-to-community operations bridge is a broader platform objective, not a claim that every community workflow is already implemented. |

## Capabilities

### Implemented foundation

The repository currently includes:

- A Next.js Console application with tRPC routers for deployments, Docker and
  Compose resources, servers, projects, networks, registries, domains,
  certificates, databases, backups, schedules, notifications and related
  administration.
- Integrations and provider-specific code for Git and infrastructure workflows,
  including GitHub, GitLab, Bitbucket, Gitea and Docker-related operations.
- Shared server-side domain code for persistence, authentication, resource
  permissions and provider integrations.
- An event-backed deployment service in `apps/api`, plus a separate
  Redis/BullMQ-based scheduling service in `apps/schedules`.
- A Discord bot runtime with slash commands, interactive components,
  guild-scoped settings and SQLite-backed storage.

These are capabilities present in source code; their availability depends on
the relevant service being configured, deployed and authorized.

### Target capabilities

The following describe the intended SGE control plane and must not be assumed
to be operational solely because a hostname or package exists:

- A stable public API with a reviewed, allowlisted set of SGE operations.
- A production MCP endpoint connected to that API with explicit user/account
  scopes and verified deployment configuration.
- A common inventory and event model spanning SGE products and infrastructure
  providers.
- End-to-end bidirectional operations between Console and Discord communities,
  including centralized moderation and announcements.
- Consistent SGE collaborator provisioning and lifecycle enforcement across
  all interfaces.

## Architecture

```mermaid
flowchart LR
  Staff["Authorized SGE collaborators"] --> UI["Console UI<br/>apps/console"]
  UI --> AppAPI["tRPC / OpenAPI<br/>application API"]
  AppAPI --> Auth["Authentication<br/>and resource authorization"]
  Auth --> Domain["Shared domain<br/>packages/server"]
  Domain --> PG[("PostgreSQL")]
  Domain --> Redis[("Redis")]
  AppAPI --> Adapters["Existing provider adapters"]
  Adapters -. "target: explicit API integrations" .-> Products["SGE products and<br/>infrastructure providers"]

  Deploy["Deployment event API<br/>apps/api"] --> Events["Inngest"]
  Schedules["Scheduling service<br/>apps/schedules"] --> Redis
  Bot["Discord bot<br/>bot/"] <--> Discord["Discord communities"]
  Agent["Approved AI clients"] -. "target: scoped MCP access" .-> MCP["MCP worker<br/>packages/mcp"]
  MCP -. "target: approved API contract" .-> AppAPI
```

The solid connections represent repository components and service boundaries.
Dashed connections represent intended integrations whose production wiring
must be verified separately.

### Runtime and data boundaries

| Component | Responsibility | Runtime boundary |
| --- | --- | --- |
| `apps/console` | Main dashboard and application API composition. | Next.js client and server/API roles. |
| `apps/api` | Accepts authenticated deployment events and exposes deployment job operations. | Hono service; deployment requests use `X-API-Key` and are dispatched through Inngest. |
| `apps/schedules` | Schedules and manages backup-related jobs. | Hono service backed by Redis and BullMQ; operational endpoints use `X-API-Key`. |
| Root Docker Compose | Runs the core Console stack. | PostgreSQL, Redis, client and API roles; database and cache are internal to the Compose network. |
| `bot/` | Discord interactions and guild-scoped bot services. | Separate Node.js package with its own Docker configuration and data directory. |
| `packages/mcp` | Separate MCP worker implementation. | Independent Wrangler/Workers workflow; not part of the standard root workspace install. |

## Repository structure

```text
.
├── apps/
│   ├── console/                 # Main Next.js Console application and API
│   ├── api/                     # Hono deployment-event service
│   ├── schedules/               # Hono scheduling and background-job service
│   └── monitoring/              # Go monitoring service (outside pnpm workspace)
├── bot/                         # Console Discord bot, commands and services
├── packages/
│   ├── server/                  # Shared domain, persistence, auth and providers
│   ├── status/                  # Shared status-domain package
│   ├── trpc-openapi/            # tRPC/OpenAPI integration
│   ├── discord-framework/       # Shared Discord lifecycle and interaction framework
│   ├── node/packages/           # Reusable React packages
│   ├── mcp/                     # Standalone MCP worker (separate workflow)
│   └── cli/                     # Separately maintained, non-root-workspace tree
├── docs/                        # Documentation-site workspace
├── scripts/                     # Repository and validation scripts
├── Dockerfile                  # Core Console image
├── docker-compose.yml          # Core PostgreSQL, Redis, client and API stack
├── pnpm-workspace.yaml         # Root workspace membership and dependency catalog
└── pnpm-lock.yaml              # Root workspace lockfile
```

The root pnpm workspace includes `apps/*`, `packages/*`, `bot`, `docs`,
`packages/server/src/emails` and selected `packages/node/packages/*` packages.
The Go monitoring service is outside pnpm. Some vendored or separately deployed
trees, including `packages/mcp` and `packages/cli`, have independent workflows
and are excluded from the root workspace.

The `docs/` site exists as a workspace, but its content should be reviewed and
aligned with SGE Console before being treated as authoritative product
documentation.

## Security, authentication and governance

Console is intended for authorized SGE collaborators. The application code
provides Better Auth-based session handling, organization roles, resource/action
access control, API-key authentication and support for security features such
as two-factor authentication and SSO/SCIM integrations. These controls do not
replace production identity governance: operators must restrict account
provisioning, trusted identity providers and administrative roles to approved
SGE personnel.

Security principles for the control plane:

- **Least privilege:** expose only the actions needed by each user, service or
  agent; do not make dashboard procedures public by default.
- **Explicit API governance:** review and allowlist public resources and
  operations separately from internal application routes.
- **Scoped automation:** issue service and MCP credentials with the narrowest
  available permissions, and make consequential operations auditable.
- **System ownership:** connect products through supported APIs/adapters rather
  than sharing their private databases.
- **Secret hygiene:** keep credentials in local environment files or an
  approved secret manager; never commit them or include them in logs, issues or
  pull requests.
- **Operational isolation:** keep PostgreSQL and Redis internal to the core
  Compose network; deploy each separately managed service with its own
  permissions and lifecycle.

Report vulnerabilities privately using the process in
[`SECURITY.md`](SECURITY.md). Do not disclose exploit details or credentials in
public issues.

## Development and installation

### Prerequisites

- **Node.js 24.4.0** (`.nvmrc`)
- **pnpm 12.29.0** (root `packageManager`)
- **Docker Engine and Docker Compose** for the full local stack
- **PostgreSQL and Redis** for host-based development without Compose
- **Go** only when working on `apps/monitoring`

### Install dependencies

```bash
git clone https://github.com/skygenesisenterprise/console.git
cd console
corepack enable
pnpm install --frozen-lockfile
```

### Configure the environment

For the core Docker stack, create a local environment file from the template
and set real, unique values for the required secrets:

```bash
cp .env.example .env
```

At minimum, the root Compose stack requires `POSTGRES_PASSWORD`,
`REDIS_PASSWORD` and `BETTER_AUTH_SECRET`. Keep `.env` untracked and do not use
template placeholders as production credentials. Additional integrations may
require provider-specific variables documented by their code and deployment
configuration.

### Run the Console

For the full local Compose stack:

```bash
make docker-up console
make docker-ps console
make docker-logs console
```

The stack exposes the dashboard on port `3000` and the API role on port `4000`
by default. PostgreSQL and Redis are not published to the host. Use
`make docker-down console` to stop the stack while preserving its named data
volumes.

For host-based dashboard development, ensure the required services and
environment are available, then run:

```bash
pnpm dev
```

### Run individual services

```bash
pnpm --filter @console/api run dev
pnpm --filter @console/schedules run dev
pnpm --filter @console/console run dev
```

The last command runs the Discord bot package. Its command-registration script
is `pnpm --filter @console/console run deploy:commands`; bot credentials must
be supplied through the bot's supported environment configuration.

## Common checks

Run these from the repository root:

```bash
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

`pnpm test` runs the main application test suite. For the bot's focused tests,
use the test scripts and requirements documented by that package. Services
outside the root workspace may require their own toolchain and package-specific
checks.

## Contribution policy

This is an internally governed Sky Genesis Enterprise project. Code
contributions are limited to SGE employees and collaborators who have been
explicitly authorized by the repository maintainers. Public pull requests or
unapproved access requests are not an accepted contribution path.

Authorized contributors are expected to:

- Obtain maintainer approval for the scope of a change.
- Follow the repository's existing code style and review process.
- Add or update focused tests and documentation for changed behavior.
- Run the relevant build, test, type-check and lint commands.
- Preserve security boundaries, third-party notices and upstream attribution.
- Keep secrets and customer data out of source control and review discussions.

## License

The root [`LICENSE`](LICENSE) currently contains the **Apache License 2.0**.
**BUSL-1.1 is under consideration only; it is not the license currently present
in this repository.** This README does not change the applicable license.

Any future license change requires formal approval and corresponding updates to
the license files and notices. Continue to preserve required copyright,
third-party and upstream attributions, and check package-level license terms
where applicable.

---

<div align="center">

Maintained by **Sky Genesis Enterprise**.

</div>