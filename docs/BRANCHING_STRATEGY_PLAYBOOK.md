# Branching Strategy (Trunk-Based)

> **Last Updated:** January 23, 2026  
> **Version:** 1.1.0  
> **Authors:** Platform Team

This document defines trunk-based development policies for the Bestaff monorepo.

---

## 1. Primary Branch

- `main` is the single trunk and source of truth.
- All production releases are cut from `main`.
- `main` is protected and requires PR review and passing CI.

## 2. Short-Lived Branches

Use short-lived branches for work in progress. Branches should live for hours or days, not weeks.

- `feature/<ticket-id>-<summary>`
- `fix/<ticket-id>-<summary>`
- `chore/<ticket-id>-<summary>`
- `hotfix/<ticket-id>-<summary>`

## 3. Pull Requests

- All changes go through PR review.
- At least one reviewer approval is required.
- CI checks must pass before merge.
- Link the PR to a tracking ticket when available.

## 4. Merge Strategy

- Prefer squash merges for clean history.
- Commit messages must follow Conventional Commits (see `AGENTS.md`).

## 5. Release Strategy

- Release directly from `main` after passing all required checks.
- Release branches are only created for exceptional cases (regulatory, customer-specific deployments, or prolonged stabilization).

## 6. Hotfix Workflow

1. Create `hotfix/<ticket-id>` from `main`.
2. Apply the fix and run required tests.
3. Merge back into `main`.
4. Trigger a release immediately.
