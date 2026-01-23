# Getting Started Playbook

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Architecture Team

Welcome to BestaffAI! This guide will walk you through setting up your local development environment and running the monorepo applications for the first time.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Environment Setup](#2-environment-setup)
3. [First Run](#3-first-run)
4. [Project Navigation](#4-project-navigation)
5. [IDE Configuration](#5-ide-configuration)
6. [Troubleshooting](#6-troubleshooting)
7. [Next Steps](#7-next-steps)

---

## 1. Prerequisites

### 1.1 Required Software

Before you begin, ensure you have the following installed:

| Software    | Required Version | Verification Command |
| ----------- | ---------------- | -------------------- |
| **Node.js** | ≥ 20.x           | `node --version`     |
| **pnpm**    | 10.25.0          | `pnpm --version`     |
| **Git**     | Latest           | `git --version`      |

### 1.2 Installing Node.js

We recommend using **nvm** (Node Version Manager) for managing Node.js versions:

```bash
# Install nvm (macOS/Linux)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal, then install Node.js
nvm install 20
nvm use 20
nvm alias default 20

# Verify installation
node --version  # Should output v20.x.x
```

**Windows Users:** Use [nvm-windows](https://github.com/coreybutler/nvm-windows) or install Node.js directly from [nodejs.org](https://nodejs.org/).

### 1.3 Installing pnpm

We use **pnpm** as our package manager. Install it using Corepack (recommended) or npm:

```bash
# Option 1: Using Corepack (recommended)
corepack enable
corepack prepare pnpm@10.25.0 --activate

# Option 2: Using npm
npm install -g pnpm@10.25.0

# Verify installation
pnpm --version  # Should output 10.25.0
```

### 1.4 Git Configuration

Ensure Git is configured with your identity:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@company.com"
```

---

## 2. Environment Setup

### 2.1 Clone the Repository

```bash
# Clone via SSH (recommended)
git clone git@github.com:BestaffAI/bestaff-monorepo.git

# OR clone via HTTPS
git clone https://github.com/BestaffAI/bestaff-monorepo.git

# Navigate to project directory
cd bestaff-monorepo
```

### 2.2 Install Dependencies

Install all workspace dependencies using pnpm:

```bash
pnpm install
```

This will:

- Install dependencies for all apps and packages
- Link internal packages via workspaces
- Set up Git hooks via Husky

**Expected duration:** 1-3 minutes (first time)

### 2.3 Environment Variables

Copy the example environment files for each application:

```bash
# Admin Portal
cp apps/admin-portal/.env.example apps/admin-portal/.env.local

# Marketing Web
cp apps/marketing-web/.env.example apps/marketing-web/.env.local

# Strapi CMS
cp apps/strapi-cms/.env.example apps/strapi-cms/.env
```

**Note:** Contact your team lead for production environment variable values.

### 2.4 Verify Installation

Run a quick verification to ensure everything is set up correctly:

```bash
# Check TypeScript compilation
pnpm check-types

# Run linting
pnpm lint

# Build all packages
pnpm build:packages
```

All commands should complete without errors.

---

## 3. First Run

### 3.1 Start All Development Servers

To start all applications simultaneously:

```bash
pnpm dev
```

This will start:

- Admin Portal at `http://localhost:3001`
- Marketing Web at `http://localhost:3000`
- Strapi CMS at `http://localhost:1337`

### 3.2 Start Individual Applications

To run specific applications:

```bash
# Admin Portal (TanStack Start + Vite)
pnpm dev:portal

# Marketing Web (Next.js)
pnpm dev:marketing

# Strapi CMS
pnpm dev:cms
```

### 3.3 Application URLs

| Application   | Development URL             | Framework             |
| ------------- | --------------------------- | --------------------- |
| Admin Portal  | http://localhost:3001       | TanStack Start + Vite |
| Marketing Web | http://localhost:3000       | Next.js 16            |
| Strapi CMS    | http://localhost:1337       | Strapi                |
| Strapi Admin  | http://localhost:1337/admin | Strapi                |

### 3.4 Watch Package Development

If you're working on shared packages, run them in watch mode:

```bash
# Watch all packages
pnpm dev:packages

# This will rebuild packages automatically when you make changes
```

---

## 4. Project Navigation

### 4.1 Directory Structure Overview

```
bestaff-monorepo/
├── apps/                       # Applications
│   ├── admin-portal/          # TanStack Start app
│   ├── marketing-web/         # Next.js app
│   ├── members-web/           # Next.js app
│   └── strapi-cms/            # Strapi CMS
├── packages/                   # Shared packages
│   ├── ui/                    # UI component library
│   └── logger/                # Logging infrastructure
├── configs/                    # Shared configurations
│   ├── eslint-config/
│   ├── prettier-config/
│   ├── tailwind-config/
│   └── typescript-config/
├──                        # Documentation
├── specs/                      # Technical specifications
└── scripts/                    # Build scripts
```

### 4.2 Key Files

| File                    | Purpose                                       |
| ----------------------- | --------------------------------------------- |
| `package.json`          | Root package with workspace scripts           |
| `pnpm-workspace.yaml`   | Workspace configuration & dependency catalogs |
| `turbo.json`            | Turborepo build pipeline                      |
| `.nvmrc`                | Node.js version specification                 |
| `commitlint.config.mjs` | Commit message rules                          |

### 4.3 Common Scripts

| Command            | Description                   |
| ------------------ | ----------------------------- |
| `pnpm dev`         | Start all development servers |
| `pnpm build`       | Build all apps and packages   |
| `pnpm test`        | Run all tests                 |
| `pnpm lint`        | Lint all code                 |
| `pnpm check-types` | TypeScript type checking      |
| `pnpm format:fix`  | Format code with Prettier     |
| `pnpm clean`       | Clean all build artifacts     |

---

## 5. IDE Configuration

### 5.1 VS Code (Recommended)

We recommend VS Code with the following extensions:

#### Required Extensions

| Extension                                                                                   | Purpose         |
| ------------------------------------------------------------------------------------------- | --------------- |
| [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)        | Code linting    |
| [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)      | Code formatting |
| [TypeScript Importer](https://marketplace.visualstudio.com/items?itemName=pmneo.tsimporter) | Auto-import     |

#### Recommended Extensions

| Extension                                                                                                  | Purpose               |
| ---------------------------------------------------------------------------------------------------------- | --------------------- |
| [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) | Tailwind autocomplete |
| [GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens)                             | Git superpowers       |
| [Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens)                     | Inline error display  |
| [Pretty TypeScript Errors](https://marketplace.visualstudio.com/items?itemName=yoavbls.pretty-ts-errors)   | Readable TS errors    |

### 5.2 VS Code Settings

The project includes recommended settings in `.vscode/settings.json`. Key settings:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

### 5.3 Other IDEs

**WebStorm / IntelliJ:**

- Enable ESLint integration
- Configure Prettier as default formatter
- Set TypeScript to use workspace version

**Cursor / Zed:**

- Similar setup to VS Code
- Ensure ESLint and Prettier extensions are installed

---

## 6. Troubleshooting

### 6.1 Common Issues

#### Issue: `pnpm install` fails

```bash
# Clear pnpm cache and reinstall
pnpm store prune
rm -rf node_modules
pnpm install
```

#### Issue: TypeScript errors after pulling changes

```bash
# Rebuild all packages
pnpm clean
pnpm install
pnpm build:packages
```

#### Issue: Port already in use

```bash
# Find and kill process on port (e.g., 3000)
lsof -i :3000
kill -9 <PID>
```

#### Issue: Turborepo cache issues

```bash
# Clear Turbo cache
pnpm clean:turbo
```

#### Issue: ESLint not working in VS Code

1. Restart VS Code
2. Run `ESLint: Restart ESLint Server` from command palette
3. Check that ESLint extension is enabled for the workspace

### 6.2 Getting Help

If you encounter issues not covered here:

1. Check the [Architecture Documentation](./ARCHITECTURE.md)
2. Search existing issues in the repository
3. Ask in the #engineering Slack channel
4. Contact your team lead

---

## 7. Next Steps

Now that you have the project running, we recommend:

### 7.1 Learn the Architecture

Read the [Architecture Documentation](./ARCHITECTURE.md) to understand:

- Monorepo structure and conventions
- Package dependencies and relationships
- Technology choices and rationale

### 7.2 Understand the Development Workflow

Review the [Development Guide](./DEVELOPMENT_PLAYBOOK.md) for:

- Adding new components and packages
- Testing guidelines
- Code review process

### 7.3 Learn the Release Process

Check the [Release Process](./RELEASE_PROCESS.md) for:

- How to create changesets
- Versioning conventions
- Deployment procedures

### 7.4 Explore the Codebase

Start by exploring:

1. **UI Components**: `packages/ui/src/components/`
   - See how shadcn/ui components are structured
   - Understand the variant system (CVA)

2. **Hooks**: `packages/ui/src/hooks/`
   - Review custom React hooks
   - Understand the theme system

3. **Applications**: `apps/admin-portal/src/`
   - Explore TanStack Router setup
   - See how UI components are used

### 7.5 Make Your First Contribution

1. Pick a small task (bug fix or minor improvement)
2. Sync trunk: `git checkout main && git pull`
3. Create a feature branch from `main`: `git checkout -b feat/your-feature`
4. Make your changes
5. Run tests: `pnpm test`
6. Create a changeset: `pnpm changeset`
7. Open a PR and request review

---

## Appendix: Quick Reference Card

```bash
# ===== DAILY COMMANDS =====
pnpm dev                  # Start everything
pnpm dev:portal          # Start Admin Portal only
pnpm test                # Run tests
pnpm lint                # Check code quality

# ===== BEFORE PR =====
pnpm lint:fix            # Fix lint issues
pnpm format:fix          # Format code
pnpm check-types         # TypeScript check
pnpm test                # Run tests
pnpm changeset           # Add changeset

# ===== TROUBLESHOOTING =====
pnpm clean               # Full clean
pnpm install             # Reinstall deps
pnpm build:packages      # Rebuild packages
```

---

**Document Version:** 1.0.0  
**Last Updated:** January 23, 2026  
**Next Review:** April 23, 2026
