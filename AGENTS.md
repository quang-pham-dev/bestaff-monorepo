# Repository Guidelines

## Project Structure & Module Organization

- `apps/web` and `apps/docs` are Next.js apps (ports 3000 and 3001).
- `packages/ui` contains shared React UI components.
- `packages/logger` is the logging library; tests live in `packages/logger/src/tests`.
- `configs/` holds shared ESLint, Prettier, and TypeScript configs.
- `turbo/` contains generators and `scripts/` houses repo tooling.

## Build, Test, and Development Commands

- `pnpm install`: install workspace dependencies.
- `pnpm dev`: run `turbo run dev` across apps and packages.
- `pnpm build`: run `turbo run build` across the workspace.
- `pnpm lint`: run ESLint in all packages (warnings are errors).
- `pnpm check-types`: run TypeScript checks in all packages.
- `pnpm format`: format `**/*.{ts,tsx,md}` with Prettier.
- Filtered examples: `pnpm --filter web dev`, `pnpm --filter @bestaff/logger test`.

## Coding Style & Naming Conventions

- TypeScript is standard; avoid implicit `any` and keep module boundaries typed.
- Prettier rules: 2-space indent, single quotes, trailing commas, 80-char print width, sorted imports.
- ESLint configs live in `configs/eslint-config`; keep lint clean before PRs.
- React component files use PascalCase (see `packages/ui/src/*.tsx`).

## Testing Guidelines

- Unit tests use Vitest in `packages/logger`.
- Test file naming: `*.test.ts`.
- Run tests: `pnpm --filter @bestaff/logger test` or `pnpm --filter @bestaff/logger test:coverage`.

## Commit & Pull Request Guidelines

- Commit messages follow Conventional Commits: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `revert`.
- Example: `feat(logger): add pretty transport`.
- PRs should include a brief summary, tests run, and screenshots for UI changes (`apps/web`, `apps/docs`, `packages/ui`).
- Link related issues when available.

## Configuration & Environment

- Node >=18, pnpm 10.25.0, Turbo for orchestration.
- `.env` and `.env.*` are treated as global dependencies (see `turbo.json`); keep secrets out of git.
