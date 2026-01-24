# Release Process

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Architecture Team

This document outlines the release process for the BestaffAI monorepo. We use [Changesets](https://github.com/changesets/changesets) for versioning and changelog generation.

For hands-on steps and a release-ready checklist, see:

- `RELEASE_GUILD.md`
- `RELEASE_CHECKLIST.md`

---

## Table of Contents

1. [Release Overview](#1-release-overview)
2. [Creating Changesets](#2-creating-changesets)
3. [Versioning](#3-versioning)
4. [Publishing & Deployment](#4-publishing--deployment)
5. [Semantic Versioning](#5-semantic-versioning)
6. [CI/CD Integration](#6-cicd-integration)
7. [Rollback Procedures](#7-rollback-procedures)
8. [Feature Flags and Release Branches](#8-feature-flags-and-release-branches)

---

## 1. Release Overview

### 1.1 Release Workflow

The release process consists of three main steps:

```mermaid
graph LR
    A[1. Changeset] --> B[2. Version]
    B --> C[3. Publish/Deploy]

    subgraph "During Development"
        A
    end

    subgraph "Pre-Release"
        B
    end

    subgraph "Release"
        C
    end
```

1. **Changesets**: Developers add a changeset for every PR that warrants a version bump.
2. **Versioning (Automated)**: After merging a PR to `main`, GitHub Actions automatically creates a "Version Packages" PR that bumps versions and updates CHANGELOGs.
3. **Publishing (Automated + Approved)**: After merging the "Version Packages" PR, the Release workflow auto-publishes and creates Git Tags, gated by environment approval.

### 1.2 Manual vs. Automated Matrix

| Step                        | Type         | Action / Trigger                                        | Responsible    |
| :-------------------------- | :----------- | :------------------------------------------------------ | :------------- |
| **Add Changeset**           | ✍️ Manual    | `pnpm changeset` during feature development             | Developer      |
| **Create Version PR**       | 🤖 Automated | Merge feature PR into `main` branch                     | GitHub Actions |
| **Review/Merge Version PR** | 🧐 Manual    | Approving and merging the "Version Packages" PR         | Release Owner  |
| **Publish / Tagging**       | 🚀 Automated | Auto-publish after Version PR merge (approval required) | Release Owner  |
| **App Deployment**          | ☁️ Automated | Push/Merge into `main` (feature or version PR)          | Vercel         |

### 1.3 When to Create a Changeset

Create a changeset when you make changes that:

| Change Type                 | Requires Changeset? | Bump Type |
| --------------------------- | ------------------- | --------- |
| New feature                 | ✅ Yes              | `minor`   |
| Bug fix                     | ✅ Yes              | `patch`   |
| Breaking change             | ✅ Yes              | `major`   |
| Documentation               | ❌ No               | -         |
| Refactoring (no API change) | ❌ No\*             | -         |
| Dev dependency update       | ❌ No               | -         |
| Test additions only         | ❌ No               | -         |

\*Unless the refactoring affects behavior

### 1.3 Release Cadence

Standard release cadence is defined by the platform team and may vary by product.

Default expectations (unless a product has a stricter cadence):

- Scheduled releases: Weekly or bi-weekly release trains
- Hotfixes: As needed for customer-impacting issues
- Release windows: Off-peak hours aligned with operational support

Cadence and release windows should be reviewed quarterly.

---

## 2. Creating Changesets

### 2.1 Interactive CLI

When you make a user-facing change, create a changeset:

```bash
pnpm changeset
```

This will prompt you to:

1. **Select packages**: Choose which packages were changed (use Space to select)
2. **Select bump type**: Choose `major`, `minor`, or `patch`
3. **Write summary**: Describe the change (this appears in CHANGELOG)

### 2.2 Example Session

```bash
$ pnpm changeset

🦋  Which packages would you like to include?
   ◯ @bestaff/admin-portal
   ◉ @bestaff/ui
   ◯ @bestaff/logger

🦋  Which packages should have a major bump?
   ◯ @bestaff/ui

🦋  Which packages should have a minor bump?
   ◉ @bestaff/ui

🦋  Please enter a summary for this change:
   Add DataTable component with sorting and filtering

🦋  Summary: Add DataTable component with sorting and filtering

🦋  === Summary ===
🦋
🦋  minor:  @bestaff/ui

🦋  Created changeset: cool-bees-fly.md
```

### 2.3 Changeset File Format

A changeset is a markdown file in `.changeset/`:

```markdown
---
'@bestaff/ui': minor
---

Add DataTable component with sorting and filtering

- Implement DataTable with TanStack Table
- Support column sorting
- Add filter functionality
- Include pagination
```

### 2.4 Multiple Packages

If a change affects multiple packages:

```markdown
---
'@bestaff/ui': minor
'@bestaff/admin-portal': patch
---

Add DataTable component and integrate into Admin Portal

The new DataTable component is now used in the Users page.
```

### 2.5 Commit the Changeset

Always commit the changeset file with your PR:

```bash
git add .changeset/cool-bees-fly.md
git commit -m "feat(ui): add DataTable component"
```

---

## 3. Versioning

### 3.1 Version Command

Once changesets are merged into `main`, run the version command:

```bash
pnpm version-packages
```

This command:

- ✅ Consumes all `.changeset/*.md` files
- ✅ Updates `version` in affected `package.json` files
- ✅ Updates dependent packages if necessary
- ✅ Appends changes to `CHANGELOG.md` files
- ✅ Removes consumed changeset files

### 3.2 Example Output

```bash
$ pnpm version-packages

🦋  All files have been updated. Review them and commit at your leisure.

packages/ui/package.json
  - Updated version to 0.2.0-beta.1

packages/ui/CHANGELOG.md
  - Added entry for 0.2.0
```

### 3.3 Changelog Format

The generated CHANGELOG follows this format:

```markdown
# @bestaff/ui

## 0.2.0

### Minor Changes

- Add DataTable component with sorting and filtering
  - Implement DataTable with TanStack Table
  - Support column sorting
  - Add filter functionality
  - Include pagination

### Patch Changes

- Fix Button accessibility issues
```

### 3.4 Pre-release Versions

For pre-release versions (alpha, beta, rc):

```bash
# Enter pre-release mode
pnpm changeset pre enter beta

# Create changesets and version as normal
pnpm changeset
pnpm version-packages  # Creates 0.2.0-beta.0

# Exit pre-release mode
pnpm changeset pre exit
pnpm version-packages  # Creates 0.2.0
```

---

## 4. Publishing & Deployment

### 4.1 Release Commands

Recommended (trunk-based):

```bash
pnpm release
```

This runs:

1. `turbo run build` - Build all packages and apps
2. `changeset publish` - Publish and create git tags

One-shot (not recommended, no release PR):

```bash
pnpm release:full
```

This runs:

1. `changeset version` - Update versions
2. `turbo run build` - Build all packages and apps
3. `changeset publish` - Publish and create git tags

### 4.2 Web Application Deployment

Web applications are automatically deployed via Vercel when changes are pushed to `main`:

| Application   | Deployment Platform | Trigger               |
| ------------- | ------------------- | --------------------- |
| Admin Portal  | Vercel              | Push to `main`        |
| Marketing Web | Vercel              | Push to `main`        |
| Members Web   | Vercel              | Push to `main`        |
| Strapi CMS    | Heroku/Render       | Manual/Push to `main` |

### 4.3 Package Publishing (Internal)

Since packages are private (`"private": true`), they are not published to npm. Version bumping and changelogs are still useful for:

- Tracking changes over time
- Generating release notes
- Coordinating dependent updates

### 4.4 Git Tags

After versioning, git tags are created:

```bash
# Tags are created automatically by changeset publish
# Format: @bestaff/ui@0.2.0

# Push tags to remote
git push --follow-tags
```

---

## 5. Semantic Versioning

### 5.1 Version Format

```
MAJOR.MINOR.PATCH
  │     │     └── Bug fixes, small improvements
  │     └──────── New features (backward compatible)
  └────────────── Breaking changes
```

### 5.2 When to Bump Each Type

#### Patch (0.0.X)

- Bug fixes
- Performance improvements (no API changes)
- Documentation updates in code
- Minor styling fixes

```markdown
---
'@bestaff/ui': patch
---

Fix Button focus ring not visible in dark mode
```

#### Minor (0.X.0)

- New features
- New components
- New props/options (backward compatible)
- Deprecations (with migration path)

```markdown
---
'@bestaff/ui': minor
---

Add Combobox component for searchable dropdowns
```

#### Major (X.0.0)

- Breaking changes
- Removed features/props
- Changed API behavior
- Major dependency updates

```markdown
---
'@bestaff/ui': major
---

Remove deprecated `color` prop from Button

BREAKING CHANGE: The `color` prop has been removed.
Use `variant` prop instead.

Migration:

- `color="primary"` → `variant="default"`
- `color="danger"` → `variant="destructive"`
```

### 5.3 Breaking Change Guidelines

When making breaking changes:

1. Document clearly in changeset
2. Provide migration guide
3. Consider deprecation period
4. Update all internal consumers first

---

## 6. CI/CD Integration

### 6.1 Automated Changeset Verification

Our CI pipeline verifies changesets:

```yaml
# .github/workflows/ci.yml
- name: Verify Changeset
  run: |
    if git diff --name-only origin/main...HEAD | grep -E '^(packages|apps)/'; then
      pnpm changeset status --since origin/main
    fi
```

### 6.2 Version PR Automation

Use the Changesets GitHub Action for automated version PRs:

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    branches:
      - main

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 10.25.0

      - uses: actions/setup-node@v4
        with:
          node-version-file: '.nvmrc'
          cache: 'pnpm'

      - run: pnpm install --frozen-lockfile

      - name: Create Release Pull Request
        uses: changesets/action@v1
        with:
          version: pnpm version-packages
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### 6.3 Auto Publish (Approved)

Publishing is automatic after the Version PR merges and is gated by a protected environment:

```yaml
# .github/workflows/release.yml
on:
  workflow_run:
    workflows: ['CI']
    types: [completed]

jobs:
  publish:
    environment: production
    steps:
      - name: Publish packages
        uses: changesets/action@v1
        with:
          publish: pnpm release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### 6.4 Deployment Triggers

| Event                | Action                                |
| -------------------- | ------------------------------------- |
| PR merged to `main`  | Vercel deploys preview                |
| CI success on `main` | Release workflow runs                 |
| Version PR merged    | Publish auto-runs (approval required) |
| Publish approved     | Packages released + tags              |
| Git tag pushed       | Deployments/release notes             |

---

## 8. Feature Flags and Release Branches

### 8.1 Feature Flags (Required for Risky Changes)

Use feature flags for all high-risk or customer-facing changes. Flags allow safe rollout and fast rollback without reverting code.

Minimum expectations:

- Flags are off by default in production
- Flags are documented with owner and expiry date
- Rollout plan is attached to the release PR

### 8.2 Short-Lived Release Branch

Trunk-based remains the default. Use a short-lived release branch only when stabilization is required (e.g., large migrations, coordinated releases).

Guidelines:

- Create `release/<date>-<scope>` from `main`
- Stabilize and apply hotfixes directly on the release branch
- Merge back into `main` immediately after release

---

## 7. Rollback Procedures

### 7.1 Rolling Back a Deployment

**Vercel (Web Apps):**

1. Go to Vercel Dashboard
2. Select the project
3. Go to Deployments
4. Find the previous stable deployment
5. Click "Promote to Production"

**Package Version:**

1. Revert the version commit
2. Push to main
3. Redeploy affected apps

```bash
git revert <version-commit-sha>
git push origin main
```

### 7.2 Emergency Hotfix

For urgent production fixes:

1. Create hotfix branch from `main`:

   ```bash
   git checkout -b hotfix/critical-bug main
   ```

2. Make the fix

3. Create changeset:

   ```bash
   pnpm changeset
   # Select patch
   ```

4. Merge directly to main (with approval)

5. Deploy immediately

### 7.3 Rollback Checklist

- [ ] Identify the problematic deployment/version
- [ ] Communicate with team
- [ ] Initiate rollback
- [ ] Verify rollback successful
- [ ] Create issue for investigation
- [ ] Post-mortem after resolution

---

## 8. Scripts Reference

| Script                  | Command                                                     | Description                               |
| ----------------------- | ----------------------------------------------------------- | ----------------------------------------- |
| `pnpm changeset`        | `changeset`                                                 | Interactive CLI to create a new changeset |
| `pnpm version-packages` | `changeset version`                                         | Bumps versions and updates changelogs     |
| `pnpm release`          | `turbo run build && changeset publish`                      | Publish from main after version PR merged |
| `pnpm release:full`     | `changeset version && turbo run build && changeset publish` | One-shot release (not recommended)        |

---

## Appendix: Changeset Examples

### A.1 Simple Feature

```markdown
---
'@bestaff/ui': minor
---

Add Tooltip component with accessible positioning
```

### A.2 Bug Fix

```markdown
---
'@bestaff/ui': patch
---

Fix Dialog close button not receiving focus on open
```

### A.3 Breaking Change

```markdown
---
'@bestaff/ui': major
---

Rename `Dialog` to `Modal` for consistency

BREAKING CHANGE: `Dialog` component has been renamed to `Modal`.

To migrate:
\`\`\`diff

- import { Dialog } from '@bestaff/ui/components/dialog';

* import { Modal } from '@bestaff/ui/components/modal';
  \`\`\`
```

### A.4 Multiple Packages

```markdown
---
'@bestaff/ui': minor
'@bestaff/admin-portal': patch
'@bestaff/marketing-web': patch
---

Add shared DateRangePicker component

- New DateRangePicker in @bestaff/ui
- Integrated into Reports page (admin-portal)
- Added to Analytics section (marketing-web)
```

---

**Document Version:** 1.0.0  
**Last Updated:** January 23, 2026  
**Next Review:** April 23, 2026
