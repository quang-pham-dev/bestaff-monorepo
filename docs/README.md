# BestaffAI Monorepo Documentation

## Operational Playbooks & Technical Specifications

| Metadata           | Information                  |
| :----------------- | :--------------------------- |
| **Status**         | 🟢 `STABLE`                  |
| **Document Owner** | Architecture & Platform Team |
| **Last Updated**   | 2026-01-23                   |
| **Version**        | v1.1.0                       |

---

## 📚 Overview

This directory contains the core knowledge base for the **BestaffAI Monorepo**. Our documentation is divided into **Playbooks** (operational procedures) and **Technical Specifications** (system design).

---

## 📂 Documentation Playbooks

Our playbooks provide step-by-step guidance for common operations and development workflows.

### 🚀 Release & Delivery

- **[RELEASE_PLAYBOOK.md](./RELEASE_PLAYBOOK.md)**: The central hub for release engineering, versioning, and deployment orchestration.
- **[CONTINUOUS_DEPLOYMENT_PLAYBOOK.md](./CONTINUOUS_DEPLOYMENT_PLAYBOOK.md)**: Procedures for safe, automated delivery to production.
- **[RELEASE_PROCESS.md](./RELEASE_PROCESS.md)**: Deep dive into Changesets and Semantic Versioning.
- **[RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md)**: Operational verification steps for every release.

### 🧪 Quality & Integration

- **[CONTINUOUS_INTEGRATION_PLAYBOOK.md](./CONTINUOUS_INTEGRATION_PLAYBOOK.md)**: Standards for automated quality gates, linting, and testing.
- **[CI_CD.md](./CI_CD.md)**: Technical specification of our GitHub Actions and Turborepo setup.

### 🛠 Development & Onboarding

- **[GETTING_STARTED_PLAYBOOK.md](./GETTING_STARTED_PLAYBOOK.md)**: Essential onboarding guide for setting up your local environment.
- **[DEVELOPMENT_PLAYBOOK.md](./DEVELOPMENT_PLAYBOOK.md)**: Daily development reference, task orchestration, and coding standards.
- **[BRANCHING_STRATEGY_PLAYBOOK.md](./BRANCHING_STRATEGY_PLAYBOOK.md)**: Policies for Git Flow, Trunk-Based Development, and PR reviews.
- **[EXPERIMENTAL-TRUNK-BASED-DEVELOPMENT_PLAYBOOK.md](./EXPERIMENTAL-TRUNK-BASED-DEVELOPMENT_PLAYBOOK.md)**: Hybrid TBD strategy details.

### 👥 Governance

- **[OWNERSHIP_PLAYBOOK.md](./OWNERSHIP_PLAYBOOK.md)**: Ownership matrix, on-call responsibilities, and escalation paths.

---

## 🏗 Technical Specifications

Detailed design documents for system-wide architecture.

- **[ARCHITECTURE.md](./ARCHITECTURE.md)**: The "Source of Truth" for system design, tech stack, and monorepo philosophy.

---

## 🔄 Maintenance Policy

This documentation must be updated in tandem with code changes.

1. **Playbooks**: Update when operational steps or tools change.
2. **Specs**: Update during the technical design phase (RFCs).

---

## 📖 Recommended Reading Path

New to the project? Follow this sequence:

1. 🏛 **Understand the vision**: [Architecture Specs](./ARCHITECTURE.md)
2. 💻 **Set up your machine**: [Getting Started Playbook](./GETTING_STARTED_PLAYBOOK.md)
3. 🌿 **Learn the workflow**: [Branching Strategy Playbook](./BRANCHING_STRATEGY_PLAYBOOK.md)
4. ⚙️ **Daily tasks**: [Development Playbook](./DEVELOPMENT_PLAYBOOK.md)
5. 🚢 **Ship code**: [Release Playbook](./RELEASE_PLAYBOOK.md)

---

_© 2026 Bestaff Engineering. All rights reserved._
