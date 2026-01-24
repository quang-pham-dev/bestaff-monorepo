# GitHub Actions Workflows

This directory contains CI/CD workflows for the Bestaff monorepo.

## 📋 Workflows Overview

| Workflow            | File                 | Trigger                                          | Status    |
| ------------------- | -------------------- | ------------------------------------------------ | --------- |
| **CI**              | `ci.yml`             | Push/PR to `main`                                | ✅ Active |
| **Release**         | `release.yml`        | CI success on push to `main`                     | ✅ Active |
| **Deploy Web Apps** | `deploy-web.yml`     | Manual (`workflow_dispatch`)                     | ✅ Active |
| **E2E Monitoring**  | `e2e-monitoring.yml` | Scheduled (daily) / Manual (`workflow_dispatch`) | ✅ Active |
| **CodeQL**          | `codeql.yml`         | Push/PR to `main` + weekly schedule              | ✅ Active |

---

## 🔄 CI Workflow (`ci.yml`)

### Purpose

Continuous Integration pipeline that runs on every push and pull request to ensure code quality and build integrity.

### Jobs

```mermaid
graph LR
    A[security] --> B[lint]
    A --> C[typecheck]
    B --> D[build]
    C --> D
    D --> E[test]
```

#### 1. Security Checks

- Runs dependency review on pull requests
- Runs Trivy filesystem scan for OS and dependency vulnerabilities
- Detects Dockerfiles and runs Trivy image scans
- Skips container scan when no Dockerfile is present

#### 2. Lint

- Runs ESLint across all workspaces
- **Fails fast** if code quality issues are found
- Verifies changesets for PRs that modify `apps/**` or `packages/**`

#### 3. Type Check

- Runs TypeScript checks across all workspaces

#### 4. Build Packages

- Builds all packages in `packages/*` directory
- Ensures all shared packages compile correctly
- Runs after lint and type check pass

#### 5. Run Tests

- Executes test suites across workspaces
- Runs after build completes successfully
- Runs in a matrix across apps and packages

### Configuration

| Setting         | Value                                     |
| --------------- | ----------------------------------------- |
| Node.js Version | From `.nvmrc` (v22.20.0)                  |
| Package Manager | pnpm 10.25.0                              |
| Concurrency     | Cancels previous runs on PR branches only |
| Caching         | pnpm store + Turbo cache                  |

### Triggers

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
```

### Required Secrets

None - this workflow uses no external secrets.

---

## 🚀 Release Workflow (`release.yml`)

### Purpose

Creates a version PR from Changesets when CI succeeds on `main`, and publishes when a release commit (version + changelog changes) lands on `main`.

### Behavior

- Triggered by the `CI` workflow completing successfully on `main`.
- If changesets are present, a release PR is opened with version bumps and changelog updates.
- If no changesets are present and the commit updates `package.json` or `CHANGELOG.md`, it publishes packages.

### Required Secrets

- `GITHUB_TOKEN` (provided by Actions)
- `NPM_TOKEN` (required for publish)
- Publishing job requires `production` environment approval (GitHub env rules)

---

## 📦 Deploy Web Apps Workflow (`deploy-web.yml`)

### Purpose

Manually deploys selected web apps to Vercel by environment.

### Behavior

- Triggered via `workflow_dispatch` with inputs:
  - `app`: `marketing-web`, `admin-portal`, `members-web`, `strapi-cms`, or `all`
  - `environment`: `production`, `staging`, `development`
- Builds the selected app with Turbo and deploys to Vercel.
- Strapi CMS deployment is a placeholder (build only, deployment TODO).

### Required Secrets

| Secret                        | Description                     |
| ----------------------------- | ------------------------------- |
| `VERCEL_TOKEN`                | API token for Vercel deployment |
| `VERCEL_ORG_ID`               | Vercel organization ID          |
| `VERCEL_MARKETING_PROJECT_ID` | Marketing web project ID        |
| `VERCEL_ADMIN_PROJECT_ID`     | Admin portal project ID         |
| `VERCEL_MEMBERS_PROJECT_ID`   | Members web project ID          |

---

## 🧪 E2E Monitoring Workflow (`e2e-monitoring.yml`)

### Purpose

Runs scheduled and manual Playwright E2E tests against live environments and reports results.

### Behavior

- Scheduled daily at 07:00 UTC and manually triggerable.
- Matrix runs for `marketing-web`, `admin-portal`, `members-web` on Chromium + Firefox.
- Uploads test artifacts and HTML reports.
- Creates a GitHub Issue on scheduled failures.

### Required Secrets

None (optional Slack webhook is commented out).

---

## 🔐 CodeQL Workflow (`codeql.yml`)

### Purpose

Runs GitHub CodeQL analysis for JavaScript/TypeScript and uploads findings to the Security tab.

### Behavior

- Triggers on push/PR to `main` and a weekly schedule.
- Uses `github/codeql-action` with autobuild.

### Required Secrets

None.

---

## 🛠️ Local Development

### Running CI Checks Locally

Before pushing, you can run the same checks locally:

```bash
# Install dependencies
pnpm install

# Run lint
pnpm lint

# Fix lint issues automatically
pnpm lint:fix

# Type check
pnpm check-types

# Build packages
pnpm build:packages

# Run tests
pnpm test
```

### Pre-commit Hooks

This repository uses [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/okonet/lint-staged) for pre-commit checks:

- **Prettier** - Formats code on commit
- **ESLint** - Lints and fixes JavaScript/TypeScript files

---

## 📊 Workflow Status Badges

Add these badges to the main README.md:

```markdown
[![CI](https://github.com/quang-pham-dev/bestaff-mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/quang-pham-dev/bestaff-mobile/actions/workflows/ci.yml)
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. `pnpm-lock.yaml` out of sync

```
Error: Lockfile is not up to date
```

**Solution**: Run `pnpm install` locally and commit the updated lockfile.

#### 2. Type errors in CI but not locally

**Cause**: Different TypeScript or dependency versions.
**Solution**: Ensure you're using Node.js v22.20.0 (check `.nvmrc`).

#### 3. Build fails on packages

**Cause**: Missing peer dependencies or circular imports.
**Solution**: Check package dependency graph with `pnpm why <package>`.

### Debugging Workflows

1. Check workflow run logs in GitHub Actions tab
2. Use `act` for local workflow testing: https://github.com/nektos/act
3. Enable debug logging:
   ```yaml
   env:
     ACTIONS_STEP_DEBUG: true
   ```

---

## 📅 Maintenance

### Regular Updates

- **Monthly**: Update action versions (checkout, setup-node, pnpm)
- **On dependency updates**: Ensure CI still passes
- **On new packages**: Verify they're included in build/test

### Version History

| Date       | Change                                                             |
| ---------- | ------------------------------------------------------------------ |
| 2025-12-06 | Fixed workflows: pnpm setup, Node.js version, disabled deploy-docs |
| Initial    | Created basic npm-based CI workflow                                |

---

## 📝 Contributing

When modifying workflows:

1. Test changes on a feature branch first
2. Use meaningful commit messages
3. Update this README if adding new workflows
4. Ensure secrets are documented (never commit actual secrets!)
