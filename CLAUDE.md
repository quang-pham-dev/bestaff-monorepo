# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a **Turborepo monorepo** for the Bestaff platform, containing multiple web applications, shared packages, and centralized configurations. The architecture prioritizes type safety, code reusability, and developer experience.

**Key Technologies:**

- **Package Manager:** pnpm 10.25.0 (required)
- **Build System:** Turborepo with intelligent caching
- **Runtime:** Node.js >= 20
- **Language:** TypeScript with strict mode
- **Version Management:** Changesets for automated versioning

## Common Commands

### Development

```bash
pnpm install                           # Install dependencies (run after checkout)
pnpm dev                               # Start all apps in watch mode
pnpm dev:portal                        # Admin Portal only (TanStack Start, port 3001)
pnpm dev:marketing                     # Marketing Web only (Next.js, port 3000)
pnpm dev:cms                           # Strapi CMS only (port 1337)
pnpm dev:packages                      # Rebuild packages on change
```

### Building

```bash
pnpm build                             # Build all apps and packages
pnpm build:packages                    # Build shared packages only
pnpm build:apps                        # Build applications only
pnpm build:portal                      # Build Admin Portal only
```

### Testing

```bash
pnpm test                              # Run all tests
pnpm test:watch                        # Run tests in watch mode
pnpm test:coverage                     # Run tests with coverage report
pnpm --filter @bestaff/logger test     # Run tests for specific package
```

### E2E Tests

```bash
pnpm e2e                               # Run all E2E tests
pnpm e2e:ui                            # Run E2E tests with UI
pnpm e2e:headed                        # Run E2E tests in headed mode
pnpm e2e:marketing                     # Run E2E tests for marketing web
pnpm e2e:admin                         # Run E2E tests for admin portal
```

### Code Quality

```bash
pnpm lint                              # Run ESLint on all packages
pnpm lint:fix                          # Auto-fix lint issues
pnpm check-types                       # Run TypeScript type checking
pnpm format                            # Check formatting with Prettier
pnpm format:fix                        # Auto-fix formatting issues
pnpm check:unused                      # Find unused dependencies with Knip
```

### Utilities

```bash
pnpm clean                             # Clean all build artifacts and node_modules
pnpm clean:workspaces                  # Clean workspace build artifacts only
pnpm clean:turbo                       # Clear Turborepo cache
pnpm generate:component                # Generate new React component
```

### Versioning and Release

```bash
pnpm changeset                         # Create a changeset for your changes
pnpm version-packages                  # Bump versions based on changesets
pnpm release                           # Build and publish packages
```

## Architecture

### Monorepo Structure

```
bestaff-monorepo/
├── apps/                              # Applications
│   ├── admin-portal/                 # TanStack Start + Vite (port 3001)
│   ├── marketing-web/                # Next.js 16 (port 3000)
│   ├── members-web/                  # Next.js 16 (port 3002)
│   ├── strapi-cms/                   # Strapi headless CMS (port 1337)
│   ├── storybook/                    # Storybook for UI components
│   └── e2e-web/                      # Playwright E2E tests
├── packages/                          # Shared packages
│   ├── ui/                           # UI component library (shadcn/ui + Radix)
│   └── logger/                       # Pino-based logging infrastructure
├── configs/                           # Shared configurations
│   ├── eslint-config/                # Shared ESLint rules
│   ├── prettier-config/              # Shared Prettier config
│   ├── tailwind-config/              # Shared Tailwind config
│   └── typescript-config/            # Shared TypeScript configs
├── docs/                              # Documentation and playbooks
└── specs/                             # Technical specifications
```

### Dependency Flow

- **Apps depend on packages** (e.g., `admin-portal` → `@bestaff/ui`)
- **Packages depend on configs** (e.g., `@bestaff/ui` → `@bestaff/eslint-config`)
- **No circular dependencies** - strict unidirectional flow
- **Turborepo manages build order** using `^build` dependency syntax

### Key Packages

**@bestaff/ui**

- 48 shadcn/ui components built on Radix primitives
- 11 custom React hooks
- Tailwind CSS 4.0 with CSS variables (OKLCH color space)
- Full TypeScript support
- Theme provider with light/dark mode

**@bestaff/logger**

- Structured logging with Pino (high performance)
- Multiple log levels (trace, debug, info, warn, error, fatal)
- Pretty printing in development, JSON in production
- HTTP request logging middleware

### Technology Stack by Application

**Admin Portal:**

- TanStack Start (meta-framework) + TanStack Router (file-based routing)
- TanStack Query for server state
- Vite for build tooling
- React 19

**Marketing Web & Members Web:**

- Next.js 16 with App Router
- React 19
- Server and client components

**Shared UI:**

- React 19
- Tailwind CSS 4.0
- Radix UI primitives
- class-variance-authority for component variants

## Development Patterns

### State Management

| State Type   | Solution        | Use Case                           |
| ------------ | --------------- | ---------------------------------- |
| Server State | TanStack Query  | API data, caching, synchronization |
| UI State     | React Context   | Theme, modals, local UI state      |
| Form State   | React Hook Form | Form inputs with Zod validation    |
| URL State    | Router          | Route parameters, query strings    |

### Environment Variables

- **Scoped per app/package** - no root-level `.env` file
- Place `.env` files inside the relevant app directory (e.g., `apps/marketing-web/.env`)
- Variables affecting build output must be declared in `turbo.json` `globalEnv`
- Use `NEXT_PUBLIC_*` prefix for client-side Next.js variables

### Turborepo Task Pipeline

Key task dependencies defined in `turbo.json`:

- `build` depends on `^build` (build dependencies first)
- `dev` depends on `^build` (packages must be built before apps can dev)
- `test` depends on `^build` (tests require built packages)
- `check-types` depends on `^build` (type checking requires built packages)

Cache invalidation:

- Build outputs are cached in `.turbo/cache`
- Inputs include `$TURBO_DEFAULT$`, `.env`, and `.env.*` files
- Use `pnpm clean:turbo` to clear cache if needed

### Package Version Management

The monorepo uses **pnpm catalogs** for dependency version management:

- Single source of truth in `pnpm-workspace.yaml`
- Reference versions with `catalog:` in package.json
- Catalogs are organized by ecosystem (react19, nextjs, tanstack-start, etc.)

### Adding New Packages

When creating shared packages:

1. Create under `packages/[package-name]/`
2. Use consistent structure: `src/`, `dist/`, `package.json`, `tsconfig.json`
3. Build with `tsup` for optimal bundle sizes
4. Export types and implementation from `src/index.ts`
5. Configure `exports` field in package.json for proper module resolution
6. Add to workspace in root `package.json` workspaces array

### Git Workflow

- **Trunk-based development** with `main` as the trunk
- **Conventional Commits**: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`
- **Changesets required** for versioning: run `pnpm changeset` in feature branches
- **Protected main branch** with CI checks (lint, typecheck, test, build)
- **Git hooks** via Husky: pre-commit (lint-staged), commit-msg (commitlint)

### CI/CD Pipeline

CI runs on every PR and main branch push:

1. Lint (`pnpm lint`)
2. Type check (`pnpm check-types`)
3. Test (`pnpm test`)
4. Build (`pnpm build`)

Deployment:

- Vercel for Next.js apps (marketing-web, members-web, admin-portal)
- Automated on merge to main
- See `docs/CONTINUOUS_DEPLOYMENT_PLAYBOOK.md` for details

## Important Constraints

### Workspace Protocol

- All internal package references use `workspace:*` protocol
- Ensures packages always use local versions during development
- Replaced with actual versions during release

### TypeScript Configuration

- Strict mode enabled across all packages
- Shared configs in `configs/typescript-config/`
- Apps and packages extend from base configs
- Path aliases configured per workspace

### Build Tool Usage

- Packages use `tsup` for library builds (fast, simple)
- Admin Portal uses `Vite` (TanStack Start requirement)
- Next.js apps use built-in Next.js compiler
- Turborepo orchestrates all build tasks

### Testing Requirements

- Coverage thresholds: 80% for `@bestaff/ui` hooks/lib and `@bestaff/logger`
- Unit tests with Vitest
- E2E tests with Playwright in `apps/e2e-web`
- Component tests with React Testing Library

### Component Development

- UI components follow shadcn/ui patterns
- Use `class-variance-authority` for variants
- Export component and types separately
- Include JSDoc comments for props
- Use `cn()` utility from `@bestaff/ui/lib/utils` for className merging

## Documentation

Comprehensive playbooks are available in `docs/`:

- `GETTING_STARTED_PLAYBOOK.md` - Onboarding guide
- `DEVELOPMENT_PLAYBOOK.md` - Development workflows
- `ARCHITECTURE.md` - Detailed architecture documentation
- `RELEASE_PLAYBOOK.md` - Release process
- `CONTINUOUS_INTEGRATION_PLAYBOOK.md` - CI workflows
- `CONTINUOUS_DEPLOYMENT_PLAYBOOK.md` - CD workflows
- `BRANCHING_STRATEGY_PLAYBOOK.md` - Git branching strategy
- `OWNERSHIP_PLAYBOOK.md` - Team ownership and on-call

## Troubleshooting

**Build failures after dependency changes:**

```bash
pnpm clean
pnpm install
pnpm build
```

**TypeScript errors after updates:**

```bash
pnpm check-types
# Review package changelogs for breaking changes
```

**Turbo cache issues:**

```bash
pnpm clean:turbo
pnpm build
```

**Dev server not picking up package changes:**

```bash
# Ensure packages are built first
pnpm build:packages
# Or run dev:packages in parallel
pnpm dev:packages
```

**Unused dependency warnings:**

```bash
pnpm check:unused
pnpm check:unused:fix  # Auto-remove unused deps
```
