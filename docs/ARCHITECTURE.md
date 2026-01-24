# BestaffAI System - Architecture Documentation

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Architecture Team

## Executive Summary

BestaffAI System is a **production-ready, enterprise-grade platform** featuring web and mobile applications, built with modern architectural patterns and best practices. The project leverages a **monorepo architecture** managed by Turborepo and pnpm workspaces, enabling optimal code sharing, type safety, and developer experience across the entire ecosystem.

### Key Architectural Highlights

- 🏗️ **Monorepo Architecture**: Turborepo-powered build system with intelligent caching and parallel execution
- 📦 **Package-Based Design**: Shared packages with clear separation of concerns and dependency boundaries
- 🎨 **Design System First**: Centralized UI component library based on shadcn/ui and Radix primitives
- 🌐 **Multi-Platform**: Web applications (Next.js, TanStack Start) with future mobile support (Expo)
- 🔄 **Modern State Management**: TanStack Query for server state, React Context for UI state
- 📊 **Production Logging**: Structured logging infrastructure with Pino
- ✅ **Type Safety**: Full TypeScript coverage with strict type checking

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Technology Stack](#2-technology-stack)
3. [Monorepo Architecture](#3-monorepo-architecture)
4. [Project Structure](#4-project-structure)
5. [Core Packages](#5-core-packages)
6. [Applications](#6-applications)
7. [Design System](#7-design-system)
8. [State Management](#8-state-management)
9. [Build & Deployment](#9-build--deployment)
10. [Testing Strategy](#10-testing-strategy)
11. [Development Workflow](#11-development-workflow)
12. [Security Considerations](#12-security-considerations)
13. [Future Roadmap](#13-future-roadmap)

---

## 1. System Overview

### 1.1 Architecture Philosophy

The BestaffAI System architecture is built on the following core principles:

1. **Modularity**: Clear package boundaries with well-defined responsibilities
2. **Type Safety**: TypeScript-first approach with strict type checking
3. **Developer Experience**: Fast build times, hot reload, and excellent tooling
4. **Scalability**: Architecture designed to grow with team and codebase
5. **Maintainability**: Consistent patterns, documentation, and code standards
6. **Reusability**: Maximize code sharing across applications

### 1.2 High-Level Architecture

```mermaid
graph TB
    subgraph "Web Application Layer"
        PORTAL["Admin Portal<br/>TanStack Start + Vite"]
        MARKETING["Marketing Web<br/>Next.js"]
        MEMBERS["Members Web<br/>Next.js"]
        CMS["Strapi CMS<br/>Headless CMS"]
    end

    subgraph "Future: Mobile Layer"
        MOBILE["Mobile App<br/>Expo + React Native"]
    end

    subgraph "Shared Packages Layer"
        UI["UI Components<br/>@bestaff/ui"]
        LOGGER["Logging<br/>@bestaff/logger"]
        FUTURE_API["API Client<br/>@bestaff/api-client<br/>(Planned)"]
        FUTURE_ANALYTICS["Analytics<br/>@bestaff/analytics<br/>(Planned)"]
    end

    subgraph "Configuration Layer"
        ESLINT["ESLint Config<br/>@bestaff/eslint-config"]
        PRETTIER["Prettier Config<br/>@bestaff/prettier-config"]
        TSCONFIG["TypeScript Config<br/>@bestaff/typescript-config"]
        TAILWIND["Tailwind Config<br/>@bestaff/tailwind-config"]
    end

    PORTAL --> UI
    PORTAL --> LOGGER
    MARKETING --> UI
    MEMBERS --> UI
    MOBILE -.-> UI

    PORTAL -.-> ESLINT
    PORTAL -.-> PRETTIER
    PORTAL -.-> TSCONFIG

    MARKETING -.-> ESLINT
    MARKETING -.-> PRETTIER
    MARKETING -.-> TSCONFIG

    UI -.-> ESLINT
    UI -.-> TSCONFIG
    UI -.-> TAILWIND

    style FUTURE_API fill:#f9f9f9,stroke:#ccc,stroke-dasharray: 5 5
    style FUTURE_ANALYTICS fill:#f9f9f9,stroke:#ccc,stroke-dasharray: 5 5
    style MOBILE fill:#f9f9f9,stroke:#ccc,stroke-dasharray: 5 5
```

### 1.3 System Components

| Component     | Type    | Framework             | Status     | Purpose                   |
| ------------- | ------- | --------------------- | ---------- | ------------------------- |
| Admin Portal  | Web App | TanStack Start + Vite | ✅ Active  | Internal admin operations |
| Marketing Web | Web App | Next.js 16            | ✅ Active  | Public marketing site     |
| Members Web   | Web App | Next.js 16            | ✅ Active  | Member-facing portal      |
| Strapi CMS    | Backend | Strapi                | ✅ Active  | Content management        |
| Mobile App    | Mobile  | Expo + React Native   | 📋 Planned | Mobile application        |

---

## 2. Technology Stack

### 2.1 Core Technologies

| Category            | Technology | Version | Purpose                                 |
| ------------------- | ---------- | ------- | --------------------------------------- |
| **Language**        | TypeScript | 5.9.2   | Type-safe development                   |
| **Build System**    | Turborepo  | 2.7.5   | Monorepo orchestration                  |
| **Package Manager** | pnpm       | 10.25.0 | Fast, disk-efficient package management |
| **UI Library**      | React      | 19.2.3  | Component framework (React 19)          |
| **Node.js**         | Node.js    | ≥20     | Runtime environment                     |

### 2.2 Web Frameworks

| Framework      | Version | Application                | Purpose                     |
| -------------- | ------- | -------------------------- | --------------------------- |
| Next.js        | 16.1.0  | Marketing Web, Members Web | Full-stack React framework  |
| TanStack Start | 1.132.0 | Admin Portal               | Modern React meta-framework |
| Vite           | 6.0.0   | Admin Portal, Packages     | Fast build tool             |
| Strapi         | -       | CMS                        | Headless CMS                |

### 2.3 State Management & Data Fetching

| Library         | Version | Purpose                                |
| --------------- | ------- | -------------------------------------- |
| TanStack Query  | 5.90.10 | Server state, caching, synchronization |
| TanStack Router | 1.132.0 | Type-safe routing (Admin Portal)       |
| React Hook Form | 7.71.1  | Form state management                  |
| Zod             | 4.1.12  | Schema validation                      |

### 2.4 UI & Styling

| Library                  | Version | Purpose                         |
| ------------------------ | ------- | ------------------------------- |
| Tailwind CSS             | 4.0.0   | Utility-first CSS framework     |
| Radix UI                 | Various | Accessible, unstyled primitives |
| Lucide React             | 0.561.0 | Icon library                    |
| class-variance-authority | 0.7.1   | Component variant management    |
| tailwind-merge           | 3.4.0   | Tailwind class merging          |

### 2.5 Development Tools

| Tool       | Version | Purpose                     |
| ---------- | ------- | --------------------------- |
| ESLint     | 9.39.1  | Code linting                |
| Prettier   | 3.7.4   | Code formatting             |
| Husky      | 9.1.7   | Git hooks                   |
| Commitlint | 20.1.0  | Commit message linting      |
| Vitest     | 3.2.4   | Unit testing                |
| Changesets | 2.29.7  | Version management          |
| Knip       | 5.82.1  | Unused dependency detection |

### 2.6 Logging Infrastructure

| Library     | Version | Purpose                     |
| ----------- | ------- | --------------------------- |
| Pino        | 9.9.4   | High-performance logging    |
| Pino Pretty | 13.1.1  | Pretty log formatting (dev) |
| Pino HTTP   | 10.3.0  | HTTP request logging        |

### 2.7 Future: Mobile Technologies (Planned)

| Library                 | Version | Purpose                     |
| ----------------------- | ------- | --------------------------- |
| Expo                    | 54.0.25 | Development platform        |
| React Native            | 0.81.5  | Mobile framework            |
| Expo Router             | 6.0.15  | File-based routing          |
| React Navigation        | 7.1.8   | Navigation primitives       |
| React Native Reanimated | 4.1.1   | High-performance animations |

---

## 3. Monorepo Architecture

### 3.1 Why Monorepo?

The monorepo approach provides several key benefits:

- **Code Sharing**: Share UI components, utilities, and configurations across apps
- **Atomic Changes**: Update multiple packages in a single commit
- **Consistent Tooling**: Unified ESLint, TypeScript, Prettier configs
- **Type Safety**: Cross-package type checking
- **Simplified Dependency Management**: Single lock file, consistent versions via catalogs
- **Build Optimization**: Turborepo caching and parallel execution

### 3.2 Workspace Structure

The monorepo is organized into three main workspace categories:

```
bestaff-monorepo/
├── apps/              # Applications (4 current + 1 planned)
├── packages/          # Shared packages (2 current + more planned)
├── configs/           # Development tooling (4)
├── specs/             # Technical specifications
└── docs/              # Documentation
```

### 3.3 Workspace Configuration

**[pnpm-workspace.yaml](../pnpm-workspace.yaml)**

```yaml
packages:
  - apps/*
  - packages/*
  - configs/*
```

This configuration uses **pnpm catalogs** for dependency version management:

| Catalog                  | Purpose                                           |
| ------------------------ | ------------------------------------------------- |
| `catalog:`               | Core tooling (typescript, eslint, prettier, etc.) |
| `catalog:react19`        | React 19 ecosystem                                |
| `catalog:web-ui`         | Web UI libraries (Tailwind, styling, icons)       |
| `catalog:radix-ui`       | Radix UI primitives                               |
| `catalog:vite-ecosystem` | Vite build tools                                  |
| `catalog:tanstack-start` | TanStack Router/Start                             |
| `catalog:nextjs`         | Next.js framework                                 |
| `catalog:testing`        | Testing frameworks                                |
| `catalog:third-party`    | General utilities                                 |
| `catalog:logger-libs`    | Pino logging                                      |
| `catalog:eslint-plugins` | ESLint ecosystem                                  |

**Benefits:**

- ✅ Single source of truth for versions
- ✅ Consistent dependencies across packages
- ✅ Easy to update versions globally
- ✅ Reduced package.json duplication

### 3.4 Turborepo Configuration

**[turbo.json](../turbo.json)** defines the build pipeline:

```json
{
  "$schema": "https://turborepo.com/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "build/**", ".next/**"]
    },
    "dev": {
      "dependsOn": ["^build"],
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "check-types": {
      "dependsOn": ["^check-types"]
    },
    "test": {
      "dependsOn": ["^build"],
      "inputs": ["src/**/*.tsx", "src/**/*.ts", "test/**/*.ts"]
    }
  }
}
```

**Key Features:**

- **Dependency Graph**: `^build` means "build dependencies first"
- **Build Caching**: Outputs are cached for faster rebuilds
- **Parallel Execution**: Independent tasks run in parallel
- **Watch Mode**: `persistent: true` for long-running dev servers
- **Environment Variables**: Global passthrough for env vars

### 3.5 Dependency Graph

```mermaid
graph LR
    subgraph Apps
        PORTAL["admin-portal"]
        MARKETING["marketing-web"]
        MEMBERS["members-web"]
        CMS["strapi-cms"]
    end

    subgraph "Core Packages"
        UI["@bestaff/ui"]
        LOGGER["@bestaff/logger"]
    end

    subgraph "Configurations"
        ESL["@bestaff/eslint-config"]
        PRET["@bestaff/prettier-config"]
        TS["@bestaff/typescript-config"]
        TW["@bestaff/tailwind-config"]
    end

    PORTAL --> UI
    PORTAL --> ESL
    PORTAL --> PRET
    PORTAL --> TS

    MARKETING --> UI
    MARKETING --> ESL
    MARKETING --> PRET
    MARKETING --> TS

    MEMBERS --> UI
    MEMBERS --> ESL
    MEMBERS --> PRET
    MEMBERS --> TS

    UI --> ESL
    UI --> PRET
    UI --> TS
    UI --> TW

    LOGGER --> ESL
    LOGGER --> PRET
    LOGGER --> TS
```

**Dependency Rules:**

1. **Configurations are foundational** - No dependencies on other packages
2. **Packages depend on configurations** - Shared packages use shared configs
3. **Apps consume packages** - Applications import from packages, never the reverse
4. **No circular dependencies** - Strict unidirectional flow

---

## 4. Project Structure

### 4.1 Root Directory

```
bestaff-monorepo/
├── .github/                    # GitHub Actions CI/CD workflows
├── .husky/                     # Git hooks (pre-commit, commit-msg)
├── .vscode/                    # VS Code workspace settings
├── apps/                       # Application workspaces
│   ├── admin-portal/          # TanStack Start + Vite app
│   ├── marketing-web/         # Next.js marketing site
│   ├── members-web/           # Next.js members portal
│   └── strapi-cms/            # Strapi headless CMS
├── packages/                   # Shared packages
│   ├── ui/                    # UI component library
│   └── logger/                # Logging infrastructure
├── configs/                    # Development configurations
│   ├── eslint-config/         # Shared ESLint rules
│   ├── prettier-config/       # Shared Prettier config
│   ├── tailwind-config/       # Shared Tailwind config
│   └── typescript-config/     # Shared TypeScript configs
├── specs/                      # Technical specifications
├──                        # Project documentation
├── scripts/                    # Build & utility scripts
├── turbo/                      # Turborepo generators
├── package.json               # Root package.json
├── pnpm-workspace.yaml        # Workspace & catalogs configuration
├── turbo.json                 # Turborepo pipeline
├── .nvmrc                     # Node.js version
└── .npmrc                     # pnpm configuration
```

### 4.2 Application Structure

Each application follows a consistent structure pattern:

**Web Application (Next.js Example):**

```
marketing-web/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── [routes]/              # Route segments
├── components/                 # App-specific components
├── lib/                        # App-specific utilities
├── public/                     # Static assets
├── package.json               # App dependencies
├── tsconfig.json              # TypeScript config
└── next.config.js             # Next.js configuration
```

**Web Application (TanStack Start Example):**

```
admin-portal/
├── src/
│   ├── routes/                # TanStack Router routes
│   ├── components/            # App-specific components
│   └── lib/                   # App-specific utilities
├── public/                     # Static assets
├── package.json               # App dependencies
├── tsconfig.json              # TypeScript config
└── vite.config.ts             # Vite configuration
```

### 4.3 Package Structure

Each package follows a consistent structure:

```
@bestaff/[package-name]/
├── src/                        # Source code
│   ├── index.ts               # Main entry point (exports)
│   └── ...                    # Package-specific structure
├── tests/                      # Test files
├── dist/                       # Build output
├── package.json               # Package configuration
├── tsconfig.json              # TypeScript config
├── tsup.config.ts             # Build configuration
└── README.md                  # Package documentation
```

**Common package.json structure:**

```json
{
  "name": "@bestaff/[package-name]",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "lint": "eslint . --max-warnings 0",
    "check-types": "tsc --noEmit",
    "test": "vitest run"
  }
}
```

---

## 5. Core Packages

### 5.1 @bestaff/ui

**Purpose:** Shared UI component library built on shadcn/ui and Radix primitives.

**Location:** [packages/ui/](../packages/ui)

**Key Statistics:**

- **48 Components**: Complete shadcn/ui coverage
- **11 Custom Hooks**: Reusable React hooks
- **React 18/19 Support**: Dual version compatibility
- **Fully Typed**: Complete TypeScript definitions

**Structure:**

```
ui/
├── src/
│   ├── components/            # 48 UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ... (45 more)
│   ├── hooks/                 # 11 custom hooks
│   │   ├── use-theme.ts
│   │   ├── use-debounce.ts
│   │   ├── use-media-query.ts
│   │   └── ...
│   ├── lib/
│   │   └── utils.ts          # cn() utility
│   └── styles/
│       └── globals.css       # CSS variables & tokens
├── components.json            # shadcn/ui configuration
├── tsup.config.ts            # Build configuration
└── package.json
```

**Component Categories:**

| Category         | Components                                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| **Layout**       | Accordion, AspectRatio, Card, Collapsible, Resizable, ScrollArea, Separator, Tabs                    |
| **Forms**        | Button, Checkbox, Form, Input, InputOTP, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle |
| **Navigation**   | Breadcrumb, Menubar, NavigationMenu, Pagination, Sidebar                                             |
| **Overlays**     | AlertDialog, Command, ContextMenu, Dialog, Drawer, DropdownMenu, HoverCard, Popover, Sheet, Tooltip  |
| **Feedback**     | Alert, Badge, Progress, Sonner (Toast)                                                               |
| **Data Display** | Avatar, Calendar, Carousel, Chart, Skeleton, Table                                                   |
| **Theme**        | ThemeProvider, ThemeToggle                                                                           |

**Usage Example:**

```typescript
// Direct imports (tree-shaking friendly)
import { Button } from '@bestaff/ui/components/button';
import { Card, CardContent, CardHeader } from '@bestaff/ui/components/card';
import { useTheme } from '@bestaff/ui/hooks';

function MyComponent() {
  const { theme, setTheme } = useTheme();

  return (
    <Card>
      <CardHeader>Welcome</CardHeader>
      <CardContent>
        <Button variant="default" onClick={() => setTheme('dark')}>
          Toggle Theme
        </Button>
      </CardContent>
    </Card>
  );
}
```

**Dependencies:**

- React 19.2.3
- Radix UI primitives
- Tailwind CSS 4.0.0
- class-variance-authority
- Lucide React icons

---

### 5.2 @bestaff/logger

**Purpose:** Production-ready logging infrastructure with structured logging, multiple transports, and performance optimization.

**Location:** [packages/logger/](../packages/logger)

**Structure:**

```
logger/
├── src/
│   ├── index.ts              # Main exports
│   ├── server.ts             # Server-side logger
│   └── middleware.ts         # HTTP middleware
└── package.json
```

**Features:**

- Structured logging with Pino (high performance)
- Multiple log levels (trace, debug, info, warn, error, fatal)
- Pretty printing in development
- JSON output in production
- HTTP request logging middleware

**Usage Example:**

```typescript
import { createLogger } from '@bestaff/logger';

const logger = createLogger({
  name: 'admin-portal',
  level: 'info',
});

logger.info({ userId: '123' }, 'User logged in');
logger.error({ error: err }, 'Failed to fetch data');
```

**Dependencies:**

- pino: 9.9.4
- pino-pretty: 13.1.1
- pino-http: 10.3.0

---

### 5.3 Future Packages (Planned)

| Package               | Purpose                  | Status     |
| --------------------- | ------------------------ | ---------- |
| `@bestaff/api-client` | Type-safe API client     | 📋 Planned |
| `@bestaff/analytics`  | Analytics integration    | 📋 Planned |
| `@bestaff/auth`       | Authentication utilities | 📋 Planned |
| `@bestaff/i18n`       | Internationalization     | 📋 Planned |

---

## 6. Applications

### 6.1 Admin Portal (@bestaff/admin-portal)

**Framework:** TanStack Start + Vite  
**Port:** 3001  
**Status:** ✅ Active

**Purpose:** Internal administrative interface for managing the platform.

**Technology Stack:**

- TanStack Router 1.132.0 (file-based routing)
- TanStack Query 5.90.10 (data fetching)
- Vite 6.0.0 (build tool)
- Tailwind CSS 4.0.0

**Key Dependencies:**

```json
{
  "@bestaff/ui": "workspace:*",
  "@tanstack/react-router": "catalog:tanstack-start",
  "@tanstack/react-query": "catalog:tanstack-start",
  "react": "catalog:react19",
  "tailwindcss": "catalog:web-ui"
}
```

**Scripts:**

```bash
pnpm dev:portal        # Start development server
pnpm portal:build      # Build for production
pnpm portal:test       # Run tests
pnpm portal:lint       # Lint code
```

---

### 6.2 Marketing Web (@bestaff/marketing-web)

**Framework:** Next.js 16  
**Port:** 3000  
**Status:** ✅ Active

**Purpose:** Public-facing marketing website with SEO optimization.

**Technology Stack:**

- Next.js 16.1.0 (App Router)
- React 19.2.3
- @bestaff/ui components

**Key Dependencies:**

```json
{
  "@bestaff/ui": "workspace:*",
  "next": "catalog:nextjs",
  "react": "catalog:react19"
}
```

**Scripts:**

```bash
pnpm dev:marketing     # Start development server
pnpm marketing:build   # Build for production
pnpm marketing:lint    # Lint code
```

---

### 6.3 Members Web (@bestaff/members-web)

**Framework:** Next.js 16  
**Status:** ✅ Active

**Purpose:** Member-facing portal for authenticated users.

**Technology Stack:**

- Next.js 16.1.0 (App Router)
- React 19.2.3
- @bestaff/ui components

---

### 6.4 Strapi CMS (@bestaff/strapi-cms)

**Framework:** Strapi  
**Status:** ✅ Active

**Purpose:** Headless CMS for content management.

**Scripts:**

```bash
pnpm dev:cms           # Start development server
pnpm cms:build         # Build for production
pnpm cms:develop       # Strapi develop mode
```

---

### 6.5 Mobile App (Planned)

**Framework:** Expo 54 + React Native  
**Status:** 📋 Planned

**Purpose:** Cross-platform mobile application.

**Planned Technology Stack:**

- Expo SDK 54
- React Native 0.81.5
- Expo Router 6.0.15
- React Navigation 7.x
- React Native Reanimated 4.1.1
- @bestaff/ui (React Native variant)

---

## 7. Design System

### 7.1 Design System Architecture

The design system is built on a multi-layered architecture:

```
CSS Variables (Design Tokens)
    ↓
Theme System (Light/Dark)
    ↓
Utility Classes (Tailwind CSS 4.0)
    ↓
Component Variants (CVA)
    ↓
UI Components (@bestaff/ui)
    ↓
Application Screens
```

### 7.2 Design Tokens

Design tokens are defined as CSS custom properties using the OKLCH color space:

```css
/* packages/ui/src/styles/globals.css */
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --muted: oklch(0.97 0 0);
  --accent: oklch(0.97 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --radius: 0.625rem;
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ... dark theme overrides */
}
```

### 7.3 Component Variants

Components use `class-variance-authority` for variant management:

```typescript
// Example: Button variants
import { cva } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground',
        outline: 'border border-input bg-background hover:bg-accent',
        secondary: 'bg-secondary text-secondary-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);
```

### 7.4 Theming

Theme switching is powered by `next-themes`:

```typescript
import { ThemeProvider } from '@bestaff/ui/components/theme-provider';
import { useTheme } from '@bestaff/ui/hooks';

// App wrapper
function App({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}

// Usage in components
function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </Button>
  );
}
```

---

## 8. State Management

### 8.1 State Management Strategy

| State Type       | Solution                  | Purpose                            |
| ---------------- | ------------------------- | ---------------------------------- |
| **Server State** | TanStack Query            | API data, caching, synchronization |
| **UI State**     | React Context             | Theme, modals, local UI state      |
| **Form State**   | React Hook Form           | Form inputs, validation            |
| **URL State**    | TanStack Router / Next.js | Route parameters, query strings    |

### 8.2 TanStack Query Patterns

```typescript
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Query hook
function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => api.getUsers(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Mutation hook with optimistic updates
function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (user) => api.updateUser(user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
```

### 8.3 Form Management

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

function LoginForm() {
  const form = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <Form {...form}>
      <FormField name="email" ... />
      <FormField name="password" ... />
    </Form>
  );
}
```

---

## 9. Build & Deployment

### 9.1 Turborepo Pipeline

```mermaid
graph LR
    A[Source Change] --> B{Turbo}
    B --> C[Check Cache]
    C -->|Hit| D[Use Cached Output]
    C -->|Miss| E[Run Task]
    E --> F[Build Dependencies]
    F --> G[Build Package/App]
    G --> H[Cache Output]
    H --> I[Deploy]
```

### 9.2 Build Commands

| Command                | Description                 |
| ---------------------- | --------------------------- |
| `pnpm build`           | Build all apps and packages |
| `pnpm build:apps`      | Build only applications     |
| `pnpm build:packages`  | Build only packages         |
| `pnpm build:portal`    | Build Admin Portal          |
| `pnpm build:marketing` | Build Marketing Web         |

### 9.3 Environment Variables

Environment variables are configured in `turbo.json`:

```json
{
  "globalPassThroughEnv": [
    "NODE_ENV",
    "LOG_LEVEL",
    "NEXT_PUBLIC_API_URL",
    "NEXT_PUBLIC_ENVIRONMENT"
  ]
}
```

### 9.4 Deployment Strategy

| Application   | Platform        | Trigger               |
| ------------- | --------------- | --------------------- |
| Marketing Web | Vercel          | Push to main          |
| Admin Portal  | Vercel          | Push to main          |
| Members Web   | Vercel          | Push to main          |
| Strapi CMS    | Heroku / Render | Manual / Push to main |

---

## 10. Testing Strategy

### 10.1 Testing Pyramid

```mermaid
graph TB
    E2E["E2E Tests<br/>Playwright / Maestro"]
    INTEGRATION["Integration Tests<br/>Component + API"]
    UNIT["Unit Tests<br/>Vitest"]

    E2E --> INTEGRATION
    INTEGRATION --> UNIT

    style UNIT fill:#d4edda
    style INTEGRATION fill:#fff3cd
    style E2E fill:#f8d7da
```

### 10.2 Testing Tools

| Category              | Tool                | Version | Purpose               |
| --------------------- | ------------------- | ------- | --------------------- |
| **Unit Testing**      | Vitest              | 3.2.4   | Fast unit tests       |
| **Component Testing** | Testing Library     | 16.0.0  | React component tests |
| **E2E Testing**       | Maestro             | -       | Mobile E2E (future)   |
| **Coverage**          | @vitest/coverage-v8 | 3.2.4   | Code coverage         |

### 10.3 Test Scripts

```bash
pnpm test              # Run all tests
pnpm test:watch        # Watch mode
pnpm test:coverage     # With coverage report
pnpm test:ui           # Vitest UI
```

### 10.4 Coverage Thresholds

| Package                 | Statements | Branches | Functions | Lines |
| ----------------------- | ---------- | -------- | --------- | ----- |
| @bestaff/ui (hooks/lib) | 80%        | 80%      | 80%       | 80%   |
| @bestaff/logger         | 80%        | 80%      | 80%       | 80%   |

---

## 11. Development Workflow

### 11.1 Git Workflow

We use trunk-based development with `main` as the single trunk. All work is merged via short-lived branches (feature/fix/chore/hotfix), and `main` is protected by CI.

```mermaid
gitGraph
    commit id: "main"
    branch feature/new-feature
    checkout feature/new-feature
    commit id: "feat: add feature"
    commit id: "test: add tests"
    checkout main
    merge feature/new-feature
    commit id: "chore: version packages"
```

### 11.2 Commit Convention

We follow **Conventional Commits**:

| Type       | Description                  |
| ---------- | ---------------------------- |
| `feat`     | New feature                  |
| `fix`      | Bug fix                      |
| `docs`     | Documentation only           |
| `style`    | Formatting, no code change   |
| `refactor` | Code change without feat/fix |
| `test`     | Adding tests                 |
| `chore`    | Build process or tooling     |

**Example:**

```
feat(ui): add new DatePicker component

- Implement DatePicker using react-day-picker
- Add keyboard navigation support
- Include unit tests
```

### 11.3 PR Checklist

- [ ] Code follows project conventions
- [ ] Tests added/updated
- [ ] TypeScript types are correct
- [ ] Linting passes (`pnpm lint`)
- [ ] Type checking passes (`pnpm check-types`)
- [ ] Changeset added (if applicable)
- [ ] Documentation updated (if applicable)

### 11.4 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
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
      - run: pnpm lint
      - run: pnpm check-types
      - run: pnpm test
      - run: pnpm build
```

---

## 12. Security Considerations

### 12.1 Dependency Security

<!-- - **Dependabot**: Automated security updates -->

- **pnpm audit**: Regular dependency audits
- **Knip**: Detect unused dependencies

### 12.2 Environment Security

- Environment variables never committed to Git
- Secrets managed via CI/CD platform
- Separate .env files for development/production

### 12.3 Code Security

- TypeScript strict mode enabled
- ESLint security rules
- Input validation with Zod
- Content Security Policy headers

---

## 13. Future Roadmap

### 13.1 Near-term (Q1 2026)

- [ ] Mobile App scaffolding (Expo 54)
- [ ] @bestaff/api-client package
- [ ] @bestaff/analytics integration
- [ ] Storybook for UI component documentation

### 13.2 Mid-term (Q2-Q3 2026)

- [ ] @bestaff/auth package
- [ ] @bestaff/i18n package
- [ ] E2E testing with Playwright
- [ ] Performance monitoring

### 13.3 Long-term

- [ ] Open source @bestaff/ui (see [Registry Spec](../specs/Registry-External-Distribution-Spec.md))
- [ ] Component marketplace
- [ ] Design system documentation site

---

## Appendix

### A. Useful Commands Reference

```bash
# Development
pnpm dev                       # Start all dev servers
pnpm dev:portal               # Start Admin Portal only
pnpm dev:marketing            # Start Marketing Web only

# Building
pnpm build                    # Build everything
pnpm build:packages           # Build packages only

# Quality
pnpm lint                     # Run ESLint
pnpm lint:fix                 # Fix lint issues
pnpm check-types              # TypeScript check
pnpm test                     # Run tests
pnpm test:coverage            # Tests with coverage

# Utilities
pnpm clean                    # Clean all build artifacts
pnpm check:unused             # Find unused dependencies
pnpm generate:component       # Generate new component
```

### B. VS Code Recommended Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Importer
- GitLens
- Error Lens

### C. Troubleshooting

**Issue: Build fails with dependency errors**

```bash
pnpm clean
pnpm install
pnpm build
```

**Issue: TypeScript errors after package update**

```bash
pnpm check-types
# Check for breaking changes in updated packages
```

**Issue: Turbo cache issues**

```bash
pnpm clean:turbo
pnpm build
```

---

**Document Version:** 1.0.0  
**Last Updated:** January 23, 2026  
**Next Review:** April 23, 2026
