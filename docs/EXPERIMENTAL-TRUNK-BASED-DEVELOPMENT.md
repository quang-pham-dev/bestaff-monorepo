# Trunk-Based Development (Experimental)

## Monorepo Branching & Release Strategy

| Metadata           | Information                                               |
| :----------------- | :-------------------------------------------------------- |
| **Status**         | 🟡 `EXPERIMENTAL` (Team Adoption Phase)                   |
| **Applicability**  | `@bestaff` Monorepo (`apps/*`, `packages/*`, `configs/*`) |
| **Document Owner** | Web Platform / Engineering Enablement                     |
| **Last Updated**   | 2026-01-23                                                |
| **Version**        | v0.1.0-draft                                              |

---

## Executive Summary

We are transitioning from a traditional **Git Flow** model (long-lived `develop` + `release/*` + `hotfix/*`) toward **Trunk-Based Development (TBD)**. This shift is designed to optimize our development velocity, reduce integration friction, and support the scaling of our monorepo architecture.

This document serves as a pragmatic guide for incremental adoption, providing both the theoretical rationale and practical working agreements.

---

## 📋 Table of Contents

1. [Definitions & Glossary](#1-definitions--glossary)
2. [Comparative Analysis: Git Flow vs. Trunk-Based](#2-comparative-analysis-git-flow-vs-trunk-based)
3. [Decision Matrix](#3-decision-matrix)
4. [Dispelling Common Misconceptions](#4-dispelling-common-misconceptions)
5. [Monorepo Implementation (Hybrid TBD)](#5-monorepo-implementation-hybrid-tbd)
6. [Working Agreements & Governance](#6-working-agreements--governance)
7. [In-Depth: Monorepo Specifics](#7-in-depth-monorepo-specifics)
8. [CI/CD Gating & Security](#8-cicd-gating--security)
9. [Release Orchestration](#9-release-orchestration)
10. [Safe Rollout & Mitigation Patterns](#10-safe-rollout--mitigation-patterns)
11. [Migration Roadmap](#11-migration-roadmap)
12. [Folder Ownership & Escalation](#12-folder-ownership--escalation)
13. [Workflow Examples](#13-workflow-examples)
14. [Frequently Asked Questions (FAQ)](#14-frequently-asked-questions-faq)
15. [Appendix: Repo Policies](#15-appendix-repo-policies)
16. [Next Steps & Action Items](#16-next-steps--action-items)

---

## 1. Definitions & Glossary

| Term                   | Definition                                                                         |
| :--------------------- | :--------------------------------------------------------------------------------- |
| **Trunk**              | The primary shared branch. In this repository, **`main`** serves as the trunk.     |
| **Deployable State**   | Code that has passed all automated quality gates and is safe for production.       |
| **Short-Lived Branch** | A task-specific branch with a lifespan of **hours to <2 days**.                    |
| **Feature Flag (FF)**  | A runtime toggle allowing code to be shipped without being "active" for end-users. |
| **Release Cut**        | The act of selecting a specific commit (tag) for production deployment.            |
| **Hotfix**             | An emergency change merged to the trunk and deployed immediately.                  |

---

## 2. Comparative Analysis: Git Flow vs. Trunk-Based

### 2.1 Traditional Git Flow

_Model: `develop` / `release` / `hotfix`_

```mermaid
gitGraph
    commit
    branch develop
    checkout develop
    commit
    branch feature/abc
    checkout feature/abc
    commit
    commit
    checkout develop
    merge feature/abc
    branch release/1.1.0
    checkout release/1.1.0
    commit
    checkout main
    merge release/1.1.0 tag: "v1.1.0"
    checkout develop
    merge release/1.1.0
```

**Strengths:**

- Structured stabilization window for manual QA.
- Clear separation between "Integration" and "Production".
- Well-suited for legacy batch release cycles.

**Weaknesses:**

- **Merge Hell:** Long-lived branches frequently drift, causing complex conflicts.
- **Slow Feedback:** CI results from `main` arrive late in the lifecycle.
- **Complexity:** High overhead for merging fixes across multiple branches (`main`, `develop`, `release`).

### 2.2 Trunk-Based Development (TBD)

_Model: `main` (Trunk, Always Deployable) + Short-lived features_

```mermaid
gitGraph
    commit tag: "v1.0.0"
    branch feat/short-lived
    commit
    commit
    checkout main
    merge feat/short-lived
    commit tag: "v1.1.0"
    branch fix/urgent
    commit
    checkout main
    merge fix/urgent tag: "v1.1.1"
```

**Strengths:**

- **Zero Drift:** Low merge conflict rate due to frequent integration.
- **High Velocity:** Rapid feedback loops and faster time-to-market.
- **CI/CD Native:** Ideal for "Affected" CI builds in monorepos.

**Weaknesses:**

- Requires high engineering maturity (Reliable CI, Feature Flags).
- Demands cultural shift toward smaller, atomic increments.

---

## 3. Decision Matrix

| Criteria             | Git Flow           | Trunk-Based         | Recommendation |
| :------------------- | :----------------- | :------------------ | :------------- |
| **Merge Conflicts**  | 🔴 Higher Risk     | 🟢 Lower Risk       | TBD            |
| **CI/CD Alignment**  | 🟡 Moderate        | 🟢 Optimal          | TBD            |
| **Release Cadence**  | Infrequent/Batched | Continuous/Frequent | TBD            |
| **Feature Flags**    | Optional           | **Critical**        | TBD            |
| **Mobile Stores**    | 🟢 Native fit      | 🟡 Hybrid needed    | Hybrid         |
| **Monorepo Scaling** | 🔴 Difficult       | 🟢 Purpose-built    | TBD            |

---

## 4. Dispelling Common Misconceptions

> **Misconception #1: "TBD means everyone commits directly to main."**
> **Reality:** We maintain Peer Reviews. We use Feature Branches, but they are scoped to single tasks and merged within 24–48 hours.

> **Misconception #2: "If we don't have release branches, QA can't verify work."**
> **Reality:** QA tests against the Trunk (`main`) in staging environments. Unfinished features are simply toggled off via Feature Flags.

> **Misconception #3: "Git Flow is safer for enterprise software."**
> **Reality:** Modern safety comes from **automated testing and observability**, not branch complexity. TBD reduces risk by minimizing batch size.

---

## 5. Monorepo Implementation (Hybrid TBD)

Our strategy utilizes **Trunk-Based** as the default, with an optional "Escape Hatch" for complex release windows.

### 5.1 Standard Pattern: Direct Release from `main`

- `main` is the source of truth for all environments.
- Deployment targets are selected via Git Tags.

### 5.2 Exception Pattern: Short-Lived `release/*` Branch

_Only utilized when:_

- A hard "Code Freeze" is required for a specific coordination event.
- Concurrent work on `main` must continue while a release is being stabilized.

**Governance:**

1. Created from `main` at the point of release cut.
2. Lifetime: **< 3 business days**.
3. Fixes merged to `release/*` **must** be merged back into `main` immediately.

---

## 6. Working Agreements & Governance

### 6.1 Branching Convention

- **Trunk:** `main` (Protected)
- **Features:** `feature/<ticket-id>-description`
- **Fixes:** `fix/<ticket-id>-description`
- **Chores:** `chore/<ticket-id>-description`
- **Lifespan:** Max 48 hours for any feature branch.

### 6.2 Pull Request (PR) Quality Gates

- **Size Constraint:** Aim for < 500 lines of code (LoC) per PR.
- **Documentation:** Must include description, screenshots (if UI), and a Test Plan.
- **Approval:** Minimum 1-2 approvals (dependent on CODEOWNERS).
- **Automation:** PR cannot merge unless CI passes (Lint + Build + Test).

### 6.3 Feature Flag (FF) Mandates

_Required for:_

- Any PR that introduces an incomplete user path.
- Refactors of production-critical infrastructure.
- High-risk third-party integrations.

**Guidelines:**

- **Naming:** `ff_<feature_name>` (e.g., `ff_auth_v2`).
- **Lifecycle:** Every flag must include a removal plan in the ticket.

---

## 7. In-Depth: Monorepo Specifics

### 7.1 The "Affected" Philosophy

To maintain speed, we rely on **Calculated Increments**:

- CI only executes tests for packages that changed and their dependent consumers.
- \*Tooling:\*\* We utilize Turborepo/Nx to manage these dependency graphs.

### 7.2 Shared Packages (`packages/*`)

- **Compatibility:** All changes must be backwards-compatible unless a coordinated migration is planned.
- **Versioning:** Use `Changesets` for semantic versioning and changelog generation.

### 7.3 Configuration Management (`configs/*`)

- Any change to global configurations (ESLint, TSConfig, CI Pipeline) requires review from the **Engineering Enablement** team.

---

## 8. CI/CD Gating & Security

### 8.1 Branch Protection Rules

1. **Require Pull Request Reviews** before merging.
2. **Require status checks to pass** (Lint, Typecheck, Unit, Build).
3. **Require signed commits** (where applicable).
4. **No force-pushes** to `main`.

---

## 9. Release Orchestration

### 9.1 Standard Release Sequence

1. Ensure `main` is green.
2. Tag commit: `[app-name]@[version]` (e.g., `admin-portal@1.2.0`).
3. Deploy to Production.
4. Verify via production smoke tests.

### 9.2 Hotfix Sequence

1. Branch from `main`.
2. Fix, test, and merge back to `main`.
3. Re-tag and deploy.

---

## 10. Safe Rollout & Mitigation Patterns

Effective TBD relies on **Mean Time to Recovery (MTTR)** over Mean Time Between Failures (MTBF).

- **Canary Rollouts:** Deploy to 5% of traffic initially.
- **Kill Switches:** Immediate flag disablement if error rates spike.
- **Fast Rollback:** Reverting a commit on `main` is a standard, non-punitive operation.

---

## 11. Migration Roadmap

| Phase       | Title      | Objective                                                |
| :---------- | :--------- | :------------------------------------------------------- |
| **Phase 1** | Discipline | Enforce strict CI gating and reduce PR sizes.            |
| **Phase 2** | Decoupling | Adopt Feature Flags and de-emphasize `develop`.          |
| **Phase 3** | Full TBD   | Delete `develop` branch; `main` becomes the sole source. |

---

## 12. Folder Ownership & Escalation

Refer to `OWNERSHIP_PLAYBOOK.md` for specific team-to-folder mappings.

| Scope               | Primary Team    | Escalation Channel   |
| :------------------ | :-------------- | :------------------- |
| `apps/admin-portal` | Core Admin Team | `#eng-admin-alerts`  |
| `packages/ui`       | Design Systems  | `#eng-design-system` |
| `configs/*`         | Web Platform    | `#eng-enablement`    |

---

## 13. Workflow Examples

**Example: High-Risk Feature (Checkout V2)**

1. Dev creates `ff_checkout_v2` (Default: OFF).
2. Code is merged to `main` in small chunks over 1 week.
3. Staging environment is activated via Query Param `?ff_checkout_v2=true`.
4. Production rollout starts at 1% internal users.

---

## 14. Frequently Asked Questions (FAQ)

**Q: What if a feature takes multiple sprints?**
**A:** Use **Branch by Abstraction**. Keep merging small, inactive parts to `main`. Do not wait for completion to integrate.

**Q: Can we still use Release Branches for Apple App Store reviews?**
**A:** Yes. Mobile apps often require a fixed commit for the review period. This fits into our "Short-Lived Release Branch" pattern.

---

## 15. Appendix: Repo Policies

- **PR Template:** Standardized fields for Ticket Link, Risk Level, and Rollout Strategy.
- **CODEOWNERS:** Enforced via GitHub settings.
- **Linter:** Strict "No-Warning" policy on `main`.

---

## 16. Next Steps & Action Items

- [ ] Audit `OWNERSHIP_PLAYBOOK.md` for accuracy.
- [ ] Implement `Changesets` for `packages/*`.
- [ ] Configure GitHub Actions to block non-compliant PR sizes.
- [ ] Pilot TBD on `apps/marketing-portal` for the Q1 cycle.

---

_© 2026 Bestaff Engineering. All rights reserved._
