# Release Guild (Trunk-Based)

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Platform Team

This guide defines the standard, production-ready release flow for the Bestaff monorepo using trunk-based development and Changesets.

---

## 1. Prerequisites

- Access to the repository and CI
- `main` is green (CI passing)
- Changesets configured (`.changeset/config.json`)
- Feature flags in place for high-risk changes

## 2. Standard Release Flow (Recommended)

### Step 1: Prepare on a Short-Lived Branch

```bash
git checkout main
git pull
git checkout -b feat/<ticket-id>-<summary>
```

Make changes and add a changeset:

```bash
pnpm changeset
```

### Step 2: Open PR to `main`

- CI must pass
- Feature flags documented (if used)
- Changeset included

### Step 3: Merge to `main`

Once merged, GitHub Actions `release.yml` opens a **Version PR**.

### Step 4: Review Version PR

Verify:

- Version bumps for affected packages
- Changelog entries are correct
- No unexpected packages included

### Step 5: Merge Version PR

This commits versions and changelogs to `main`.

### Step 6: Publish Release

When the Version PR is merged, the **Release** workflow auto-runs. Approve the `production` environment gate to proceed.

This builds and publishes (or skips publish for private packages) and creates git tags.

---

## 3. Feature Flags (Required for Risky Changes)

Feature flags reduce risk and allow safe rollout without revert.

Minimum requirements:

- Flag is **off** by default in production
- Owner and expiry date documented
- Rollout plan attached to the release PR

---

## 4. Short-Lived Release Branch (When Needed)

Use a short release branch only for stabilization or coordinated releases.

```bash
git checkout main
git pull
git checkout -b release/<date>-<scope>
```

Guidelines:

- Stabilize and hotfix only on the release branch
- Merge back to `main` immediately after release
- Do not keep release branches long-lived

---

## 5. Rollback Strategy

- **Preferred:** Disable feature flags or roll back config
- **Fallback:** Revert commit(s) and re-deploy
- Document incident and postmortem

---

## 6. First Release for `@bestaff/ui` and `@bestaff/logger`

This repository now includes an initial Changesets release for:

- `@bestaff/ui` (0.1.1)
- `@bestaff/logger` (0.1.0)

Validate the changelog and tags after running `pnpm release`.
