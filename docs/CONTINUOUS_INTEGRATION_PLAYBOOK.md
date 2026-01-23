# Continuous Integration Playbook

## Automated Quality Assurance & Verification

| Metadata           | Information                          |
| :----------------- | :----------------------------------- |
| **Status**         | 🟢 `STABLE`                          |
| **Applicability**  | GitHub Actions / Turborepo Pipelines |
| **Document Owner** | Engineering Enablement / DevOps      |
| **Last Updated**   | 2026-01-23                           |
| **Version**        | v1.0.0                               |

---

## 📖 Introduction

The **Continuous Integration (CI) Playbook** defines the standards for our automated verification pipelines. Our goal is to catch defects as early as possible in the development lifecycle and maintain a "Green Trunk" policy.

---

## 🛠 Related Documentation

| Reference                                      | Scope          | Description                                              |
| :--------------------------------------------- | :------------- | :------------------------------------------------------- |
| [CI/CD Pipeline](./CI_CD.md)                   | **Deep Dive**  | Current GitHub Actions implementation and configuration. |
| [Development Guide](./DEVELOPMENT_PLAYBOOK.md) | **Onboarding** | Local setup and prerequisite checks before pushing code. |
| [Architecture](./ARCHITECTURE.md)              | **Context**    | Monorepo structure and build graphs.                     |

---

## 🧪 Quality Gates

Every Pull Request (PR) must successfully pass the following three pillars of CI before it is eligible for merge.

### 1. Static Analysis (Linting & Formatting)

- **Tooling**: ESLint, Prettier.
- **Rule**: `pnpm lint`.
- **Exit Criteria**: Zero warnings or errors allowed on `main`.

### 2. Type Safety

- **Tooling**: TypeScript.
- **Rule**: `pnpm check-types`.
- **Note**: This verifies the cross-package dependency graph in our monorepo.

### 3. Automated Testing

- **Unit/Integration**: Vitest.
- **Rule**: `pnpm test`.
- **E2E (Coming Soon)**: Playwright for critical user paths.

---

## ⚡ Performance Orchestration

In a large monorepo, CI speed is critical. We use **Turborepo** to optimize our pipeline.

### 1. Affected Task Execution

We only run tasks for packages that have changed and their direct dependants:

```bash
turbo run test build --filter=...[origin/main]
```

### 2. Remote Caching

Build and test artifacts are cached in the cloud to prevent redundant computation across different CI runs and developer machines.

---

## 🚨 Troubleshooting CI Failures

1. **Logs**: Check the GitHub Actions job logs for specific error messages.
2. **Local Repro**: Run the failing command locally (e.g., `pnpm lint`) to ensure it's not a runner-specific issue.
3. **Environment**: Ensure all required environment variables are correctly configured in GitHub Secrets.

---

_© 2026 Bestaff Engineering. All rights reserved._
