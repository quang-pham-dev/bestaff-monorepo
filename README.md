# BestAff Monorepo

BestAff product monorepo powered by Turborepo.

## Requirements

- Node.js >= 20
- pnpm 10.25.0

## Apps & Packages

- `apps/web` (Next.js, port 3000)
- `apps/docs` (Next.js, port 3001)
- `packages/ui` (shared React UI library)
- `packages/logger` (cross-platform logging)
- `configs/` (shared ESLint/Prettier/TypeScript configs)

## Common Commands

```sh
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm check-types
pnpm format
```

## Testing

Run all tests:

```sh
pnpm test
```

Run logger unit tests only:

```sh
pnpm --filter @bestaff/logger test
```

Run logger coverage:

```sh
pnpm --filter @bestaff/logger test:coverage
```

Note: logger coverage thresholds are enforced at >= 90% for lines/functions/branches/statements (see `packages/logger/vitest.config.mts`).
