# Release Playbook

## Bestaff Monorepo Release Engineering

| Metadata           | Information                         |
| :----------------- | :---------------------------------- |
| **Status**         | 🟢 `STABLE`                         |
| **Applicability**  | `@bestaff` Monorepo                 |
| **Document Owner** | Platform Team / Release Engineering |
| **Last Updated**   | 2026-01-23                          |
| **Version**        | v1.0.0                              |

---

## 📖 Introduction

The **Release Playbook** provides a comprehensive guide to our release engineering practices. It orchestrates our branching strategy, versioning mechanism, and deployment workflows to ensure repeatable and safe delivery of software.

This playbook acts as a central hub for all release-related documentation and procedures.

---

## 🛠 Related Documentation

| Reference                                                            | Scope          | Description                                                |
| :------------------------------------------------------------------- | :------------- | :--------------------------------------------------------- |
| [Release Process](./RELEASE_PROCESS.md)                              | **Deep Dive**  | Detailed technical workflow for Changesets and Versioning. |
| [Trunk-Based Development](./EXPERIMENTAL-TRUNK-BASED-DEVELOPMENT.md) | **Strategy**   | Our core branching philosophy (Hybrid TBD).                |
| [Release Checklist](./RELEASE_CHECKLIST.md)                          | **Execution**  | Step-by-step verification before/after production push.    |
| [Release Guild](./RELEASE_GUILD.md)                                  | **Governance** | Team-specific roles and responsibilities during releases.  |
| [Branch Strategy](./BRANCHING_STRATEGY_PLAYBOOK.md)                  | **Guidelines** | General branch naming and PR lifecycle rules.              |

---

## 🚀 Core Release Strategy

We leverage **Trunk-Based Development** combined with **Changesets** for automated versioning and release notes.

### 1. The Release Lifecycle

1. **Develop**: Short-lived feature branches merge to `main`.
2. **Changeset**: Every PR includes a `.changeset` file describing the impact.
3. **Version**: Platform Team merges the automated "Version Packages" PR.
4. **Publish/Deploy**: When the Version PR is merged, the Release workflow auto-publishes (with environment approval) and creates git tags; downstream deployments can track those tags.

### 2. Versioning Standard

We strictly follow [Semantic Versioning (SemVer)](https://semver.org/):

- **PATCH**: Bug fixes, non-breaking performance improvements.
- **MINOR**: New features, non-breaking API additions.
- **MAJOR**: Breaking changes, significant refactors, removed features.

---

## 🚨 Emergency Protocols

### 1. Hotfix Logic

Hotfixes are treated as priority patches to the Trunk (`main`).

1. Create `fix/<issue-id>` from `main`.
2. Merge to `main` via PR (expedited).
3. Version PR merge triggers publish and tagging after approval.

### 2. Rollback Procedures

- **Web Apps**: Vercel Dashboard -> "Promote to Production" (previous stable).
- **Git Reversion**: Revert the version commit on `main` and redeploy.
- **Feature Flags**: Disable the problematic feature immediately via the management console.

---

## 📊 Monitoring & Validation

- **Quality Gates**: PRs must pass all CI checks (Lint, Test, Build).
- **Post-Release**: Monitor Sentry for error spikes and Datadog for performance regressions.

---

_© 2026 Bestaff Engineering. All rights reserved._
