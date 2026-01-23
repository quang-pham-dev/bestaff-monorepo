# BestaffAI Monorepo Documentation

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Architecture Team

## 📚 Overview

This directory contains comprehensive technical documentation for the **BestaffAI Monorepo** project. The documentation is designed to help developers, architects, and stakeholders understand the architectural decisions, design patterns, and best practices implemented in the monorepo.

## 📂 Documentation Index

### [ARCHITECTURE.md](./ARCHITECTURE.md)

Complete architectural documentation covering:

- **System Overview**: High-level architecture philosophy and design principles
- **Technology Stack**: Detailed breakdown of all frameworks, libraries, and tools with exact versions
- **Monorepo Architecture**: Turborepo configuration, pnpm workspaces, and dependency graph
- **Core Packages**: In-depth documentation of shared packages (`@bestaff/ui`, `@bestaff/logger`)
- **Applications**: Web apps structure (Admin Portal, Marketing Web, Members Web, Strapi CMS)
- **Design System**: UI component library, theming, and styling approach
- **State Management**: TanStack Query patterns and React Context usage
- **Build & Deployment**: Turborepo pipeline, CI/CD configurations
- **Testing Strategy**: Unit, integration, and E2E testing approaches
- **Development Workflow**: Git workflow, code review, and CI/CD pipelines

### [GETTING_STARTED.md](./GETTING_STARTED.md)

Onboarding guide for new developers:

- Prerequisites and environment setup
- Installation and first run instructions
- Project navigation and key commands
- Recommended VS Code extensions
- Troubleshooting common issues

### [DEVELOPMENT.md](./DEVELOPMENT.md)

Daily development reference:

- Adding new packages and components
- Dependency management with pnpm catalogs
- Turborepo task reference
- Code standards and conventions
- Testing guidelines and best practices

### [RELEASE_PROCESS.md](./RELEASE_PROCESS.md)

Release and versioning guide:

- Changesets workflow for versioning
- Semantic versioning conventions
- Deployment procedures
- Mobile app release process (future)

---

## 👥 Intended Audience

| Role                 | Focus Areas                                                 |
| -------------------- | ----------------------------------------------------------- |
| **Developers**       | Understanding codebase structure, patterns, and conventions |
| **Architects**       | System design decisions and architectural patterns          |
| **Team Leads**       | Onboarding new team members and technical planning          |
| **DevOps Engineers** | Build, deployment, and CI/CD configuration                  |
| **Stakeholders**     | Technical overview and system capabilities                  |

---

## 🔄 Maintenance

This documentation should be updated when:

- Major architectural changes are implemented
- New packages or apps are added to the monorepo
- Technology stack is upgraded or replaced
- New patterns or conventions are established
- Significant refactoring occurs

---

## 📝 Contributing to Documentation

When updating documentation:

1. Keep information accurate and up-to-date with the codebase
2. Use clear, concise language
3. Include code examples where helpful
4. Add Mermaid diagrams for complex relationships
5. Link to relevant files using relative paths
6. Follow the existing structure and formatting style
7. Update the "Last Updated" date in document headers

---

## 📖 Quick Start

New to the project? Follow this path:

1. **Read** the [Architecture Overview](./ARCHITECTURE.md#1-system-overview)
2. **Review** the [Technology Stack](./ARCHITECTURE.md#2-technology-stack)
3. **Understand** the [Monorepo Structure](./ARCHITECTURE.md#3-monorepo-architecture)
4. **Explore** the [Core Packages](./ARCHITECTURE.md#5-core-packages)
5. **Setup** your environment with [Getting Started](./GETTING_STARTED.md)
6. **Learn** the [Development Workflow](./DEVELOPMENT.md)

---

## 📞 Contact

For questions or clarifications about this documentation:

- Open an issue in the project repository
- Contact the Engineering Team via Slack
- Email: engineering@BestaffAI.com
