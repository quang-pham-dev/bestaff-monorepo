# CI/CD Pipeline (GitHub Actions)

> **Last Updated:** January 23, 2026  
> **Version:** 1.1.0  
> **Authors:** Platform Team

This document defines the CI/CD standards and the current GitHub Actions implementation for the Bestaff monorepo.

---

## 1. Pipeline Goals

- Enforce quality gates before merge
- Minimize build time via caching and task-level orchestration
- Provide deterministic builds and traceable releases
- Support safe, repeatable deployments

## 2. Providers and Runners

- **CI Provider:** GitHub Actions
- **Runners:** `ubuntu-latest`
- **Node Version:** From `.nvmrc` (currently `v22.20.0`)
- **Package Manager:** pnpm `10.25.0`

## 3. Workflows

### 3.1 `ci.yml` — Continuous Integration

**Triggers**

- `push` to `main`
- `pull_request` targeting `main`

**Concurrency**

- Cancels in-progress runs for the same ref using workflow concurrency.

**Jobs**

1. **Lint & Type Check**
   - `pnpm install --frozen-lockfile`
   - `pnpm lint`
   - `pnpm check-types`

2. **Build Packages** (needs Lint & Type Check)
   - `pnpm build:packages`

3. **Run Tests** (needs Build)
   - `pnpm test`

**Notes**

- CI uses `pnpm/action-setup@v4` with version `10.25.0`, aligned with repo policy.

### 3.2 `deploy-docs.yml` — Documentation Deploy (Disabled)

This workflow is intentionally disabled because there is no docs app in `apps/` yet.

**Trigger**

- `push` to `main` under `**`

**Current State**

- Job is disabled via `if: false`
- Targets Vercel using `amondnet/vercel-action`
- Expects secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`

### 3.3 `release.yml` — Release PRs

This workflow creates a release PR from Changesets on every push to `main` (or manual trigger). Release publishing remains a manual step unless you wire publish credentials.

---

## 4. Turborepo Usage

- Use `turbo run <task>` in CI scripts.
- Prefer `--affected` to reduce work on large change sets.
- Avoid `--parallel` to preserve dependency graph correctness.

## 5. Caching Strategy

- Local and remote caching are enabled for build and test tasks.
- Cache inputs are defined per task in `turbo.json`.
- Environment variables that affect build output must be declared in task `env` or `globalEnv`.

## 6. Security and Compliance

- Dependency scanning is required for production deployments.
- Secrets are managed via GitHub Actions secrets.
- Do not log credentials or access tokens.

## 7. Failure Handling

- Failed pipelines block merges to protected branches.
- Retries are allowed for transient infrastructure failures.
- Repro steps must be attached to incident tickets.
