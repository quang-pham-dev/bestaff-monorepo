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

1. **Security Checks**
   - Dependency review on PRs
   - Container scan if a `Dockerfile` is present

2. **Lint & Type Check** (needs Security Checks)
   - `pnpm install --frozen-lockfile`
   - Changeset verification for `apps/` or `packages/` changes
   - `pnpm lint`
   - `pnpm check-types`

3. **Build Packages** (needs Lint & Type Check)
   - `pnpm build:packages`

4. **Run Tests** (needs Build)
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

### 3.3 `release.yml` — Release PRs and Auto Publish

This workflow runs after a successful `CI` workflow on `main`. It creates a release PR when changesets exist, and auto-publishes (with environment approval) when a Version PR is merged. Publishing requires credentials only when public packages exist.

### 3.4 `deploy-web.yml` — Web Application Deployment

**Trigger**

- Manual (`workflow_dispatch`)

**Inputs**

- `app`: Application to deploy (marketing-web, admin-portal, members-web, strapi-cms, or all)
- `environment`: Target environment (production, staging, development)

**Jobs**

- Deploys selected web applications to Vercel
- Runs post-deploy health checks
- Requires environment approval for production

**Secrets Required**

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_MARKETING_PROJECT_ID`
- `VERCEL_ADMIN_PROJECT_ID`
- `VERCEL_MEMBERS_PROJECT_ID`

### 3.5 `e2e-monitoring.yml` — E2E Testing Monitoring

**Triggers**

- Scheduled: Daily at 7:00 AM UTC
- Manual (`workflow_dispatch`)

**Inputs (Manual)**

- `environment`: Environment to test (production, staging, development)
- `target`: Application to test (all, marketing-web, admin-portal, members-web)

**Jobs**

1. **E2E Web Tests** - Runs Playwright tests against deployed apps
2. **Report Results** - Aggregates results and creates GitHub issues on failures

**Features**

- Non-blocking (continue-on-error)
- Multi-browser testing (Chromium, Firefox)
- Automatic issue creation on repeated failures
- Test artifacts retained for 30 days

**Purpose**

E2E tests run separately from release pipeline to build confidence without blocking deployments.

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

- Dependency review runs on pull requests.
- Container scanning runs when a `Dockerfile` exists.
- Dependency scanning is required for production deployments.
- Secrets are managed via GitHub Actions secrets.
- Do not log credentials or access tokens.

## 7. Failure Handling

- Failed pipelines block merges to protected branches.
- Retries are allowed for transient infrastructure failures.
- Repro steps must be attached to incident tickets.
