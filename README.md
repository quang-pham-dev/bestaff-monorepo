# Bestaff Monorepo

Enterprise monorepo for Bestaff products. Managed with Turborepo and pnpm workspaces to ensure consistent tooling, fast builds, and reproducible releases.

## Scope

This repository contains production applications, shared libraries, and centralized tooling/configuration. It enforces workspace boundaries and uses task-based orchestration via Turborepo.

## Requirements

- Node.js >= 20
- pnpm 10.25.0

## Repository Structure

- `apps/` - product applications
  - `apps/marketing-web` (Next.js, port 3000)
  - `apps/admin-portal` (Vite, port 3001)
  - `apps/members-web` (Next.js, port 3002)
  - `apps/strapi-cms` (Strapi, default port 1337)
- `packages/` - shared libraries
  - `packages/ui` (shared React UI components)
  - `packages/logger` (logging library)
- `configs/` - shared ESLint, Prettier, and TypeScript configs
- `scripts/` - repo tooling
- `turbo.json` - Turborepo task configuration

## Getting Started

```sh
pnpm install
pnpm dev
```

`pnpm dev` runs `turbo watch dev` for all packages. Libraries use one-shot dev tasks, while apps run persistent dev servers.

### Run a Specific App

```sh
pnpm dev:portal
pnpm dev:marketing
pnpm dev:cms
```

### Build

```sh
pnpm build
pnpm build:apps
pnpm build:packages
```

### Lint, Typecheck, Format

```sh
pnpm lint
pnpm check-types
pnpm format
```

### Tests

```sh
pnpm test
pnpm test:watch
pnpm test:coverage
```

Run a single package:

```sh
pnpm --filter @bestaff/logger test
```

## Environment Configuration

- Environment variables are scoped to each app/package.
- Do not use a root-level `.env` file.
- Add `.env` files inside the relevant app directory (example: `apps/marketing-web/.env`).
- Ensure variables that affect build output are declared in Turborepo task `env`/`globalEnv` and `.env` files are included in `inputs`.

## Task Orchestration (Turborepo)

- All tasks are defined per-package in `package.json`.
- Root `package.json` delegates to `turbo run <task>` only.
- Use `turbo watch dev` for development and `turbo run` for CI/build tasks.

## CI/CD and Branch Strategy

- Standardized CI stages: lint, typecheck, test, build, deploy, and post-deploy verification.
- Protected branches with required checks and code review.
- Short-lived feature branches and explicit hotfix flow.

See:

- [CONTINUOUS_INTEGRATION_PLAYBOOK.md](./docs/CONTINUOUS_INTEGRATION_PLAYBOOK.md)
- [CONTINUOUS_DEPLOYMENT_PLAYBOOK.md](./docs/CONTINUOUS_DEPLOYMENT_PLAYBOOK.md)
- [BRANCHING_STRATEGY_PLAYBOOK.md](./docs/BRANCHING_STRATEGY_PLAYBOOK.md)

## Ownership and On-Call

Each app and package has a designated owner team with defined on-call and escalation paths.

See:

- [OWNERSHIP_PLAYBOOK.md](./docs/OWNERSHIP_PLAYBOOK.md)

## Versioning and Release

The project uses [Changesets](https://github.com/changesets/changesets) for automated versioning.

1.  **Add Changeset**: Run `pnpm changeset` in your feature branch.
2.  **Versioning**: Merging to `main` triggers an automated **Version PR**.
3.  **Release**: Merging the **Version PR** + a manual **Publish** trigger (via GitHub Actions) finishes the release.

See [RELEASE_PROCESS.md](./docs/RELEASE_PROCESS.md) for details.

See:

- [RELEASE_PLAYBOOK.md](./docs/RELEASE_PLAYBOOK.md)
- [RELEASE_PROCESS.md](./docs/RELEASE_PROCESS.md)

## Documentation

- [GETTING_STARTED_PLAYBOOK.md](./docs/GETTING_STARTED_PLAYBOOK.md)
- [DEVELOPMENT_PLAYBOOK.md](./docs/DEVELOPMENT_PLAYBOOK.md)
- [RELEASE_PLAYBOOK.md](./docs/RELEASE_PLAYBOOK.md)
- [CONTINUOUS_INTEGRATION_PLAYBOOK.md](./docs/CONTINUOUS_INTEGRATION_PLAYBOOK.md)
- [CONTINUOUS_DEPLOYMENT_PLAYBOOK.md](./docs/CONTINUOUS_DEPLOYMENT_PLAYBOOK.md)
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- [BRANCHING_STRATEGY_PLAYBOOK.md](./docs/BRANCHING_STRATEGY_PLAYBOOK.md)

## Security

Report vulnerabilities via internal security channels. Do not open public issues for security-sensitive items.

## Support

For access or operational questions, contact the Bestaff platform team.
