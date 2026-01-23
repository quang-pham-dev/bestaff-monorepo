# Development Playbook

> **Last Updated:** January 23, 2026  
> **Version:** 1.1.0  
> **Authors:** Architecture Team

This guide provides comprehensive instructions for common development tasks within the BestaffAI monorepo.

---

## Table of Contents

1. [Adding New Packages](#1-adding-new-packages)
2. [Adding New Components](#2-adding-new-components)
3. [Dependency Management](#3-dependency-management)
4. [Turborepo Tasks](#4-turborepo-tasks)
5. [Code Standards](#5-code-standards)
6. [Testing Guidelines](#6-testing-guidelines)
7. [Git Workflow](#7-git-workflow)
8. [Common Patterns](#8-common-patterns)

---

## 1. Adding New Packages

### 1.1 Package Structure

When creating a new shared package, follow this structure:

```
packages/[package-name]/
├── src/
│   ├── index.ts              # Main entry point
│   └── [feature]/            # Feature-specific code
├── tests/                     # Test files
├── package.json              # Package configuration
├── tsconfig.json             # TypeScript config
├── tsup.config.ts            # Build configuration
├── vitest.config.ts          # Test configuration (optional)
└── README.md                 # Package documentation
```

### 1.2 Creating a New Package

**Step 1: Create the directory structure**

```bash
mkdir -p packages/api-client/src
cd packages/api-client
```

**Step 2: Create package.json**

```json
{
  "name": "@bestaff/api-client",
  "version": "0.0.1",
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
    "dev": "tsup",
    "lint": "eslint . --max-warnings 0",
    "lint:fix": "eslint . --max-warnings 0 --fix",
    "format": "prettier --check .",
    "format:fix": "prettier --write .",
    "check-types": "tsc --noEmit",
    "test": "vitest run",
    "test:coverage": "vitest --coverage",
    "clean": "rm -rf .turbo dist node_modules"
  },
  "devDependencies": {
    "@bestaff/eslint-config": "workspace:*",
    "@bestaff/prettier-config": "workspace:*",
    "@bestaff/typescript-config": "workspace:*",
    "@types/node": "catalog:",
    "eslint": "catalog:",
    "tsup": "catalog:",
    "typescript": "catalog:",
    "vitest": "catalog:testing"
  },
  "dependencies": {
    // Add your dependencies here
  },
  "prettier": "@bestaff/prettier-config"
}
```

**Step 3: Create tsconfig.json**

```json
{
  "extends": "@bestaff/typescript-config/base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

**Step 4: Create tsup.config.ts**

```typescript
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
});
```

**Step 5: Create entry point**

```typescript
// src/index.ts
export * from './client';
export * from './types';
```

**Step 6: Install dependencies**

```bash
cd ../..  # Return to root
pnpm install
```

### 1.3 Package Naming Conventions

| Pattern               | Example                 | Use Case        |
| --------------------- | ----------------------- | --------------- |
| `@bestaff/[name]`     | `@bestaff/api-client`   | Shared packages |
| `@bestaff/[app-name]` | `@bestaff/admin-portal` | Applications    |

---

## 2. Adding New Components

### 2.1 Using the Component Generator

We have a Turborepo generator for creating new React components:

```bash
pnpm generate:component
```

Follow the prompts to:

1. Enter component name (e.g., `DataTable`)
2. Select component type (ui, form, etc.)
3. Choose options (hooks, styles, tests)

### 2.2 Manual Component Creation

**Step 1: Create component file**

```typescript
// packages/ui/src/components/data-table.tsx
'use client';

import * as React from 'react';
import { cn } from '@bestaff/ui/lib/utils';

interface DataTableProps<T> extends React.HTMLAttributes<HTMLDivElement> {
  data: T[];
  columns: ColumnDef<T>[];
}

function DataTable<T>({
  data,
  columns,
  className,
  ...props
}: DataTableProps<T>) {
  return (
    <div className={cn('rounded-md border', className)} {...props}>
      {/* Table implementation */}
    </div>
  );
}

export { DataTable };
export type { DataTableProps };
```

**Step 2: Export from index**

```typescript
// packages/ui/src/components/index.ts
export * from './data-table';
```

**Step 3: Add to tsup config (if separate entry)**

```typescript
// packages/ui/tsup.config.ts
entry: {
  // ...existing entries
  'components/data-table': 'src/components/data-table.tsx',
}
```

**Step 4: Build and test**

```bash
pnpm --filter @bestaff/ui build
pnpm --filter @bestaff/ui check-types
```

### 2.3 Component Structure Best Practices

```typescript
// 1. 'use client' directive (if using React hooks)
'use client';

// 2. Imports (external, then internal, then relative)
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@bestaff/ui/lib/utils';

// 3. Variant definitions (if applicable)
const buttonVariants = cva('base-classes', {
  variants: {
    variant: { default: '...', secondary: '...' },
    size: { sm: '...', md: '...', lg: '...' },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

// 4. Type definitions
interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

// 5. Component implementation
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

// 6. Exports (named exports preferred)
export { Button, buttonVariants };
export type { ButtonProps };
```

---

## 3. Dependency Management

### 3.1 Using pnpm Catalogs

Dependencies should use catalog versions when available:

```json
{
  "dependencies": {
    "react": "catalog:react19",
    "tailwindcss": "catalog:web-ui",
    "vitest": "catalog:testing"
  }
}
```

### 3.2 Available Catalogs

| Catalog                  | Purpose            | Example Packages                              |
| ------------------------ | ------------------ | --------------------------------------------- |
| `catalog:`               | Core tooling       | typescript, eslint, prettier                  |
| `catalog:react19`        | React 19 ecosystem | react, react-dom, @types/react                |
| `catalog:web-ui`         | Web UI libraries   | tailwindcss, lucide-react                     |
| `catalog:radix-ui`       | Radix primitives   | All @radix-ui/\* packages                     |
| `catalog:vite-ecosystem` | Vite tools         | vite, @vitejs/plugin-react                    |
| `catalog:tanstack-start` | TanStack           | @tanstack/react-router, @tanstack/react-query |
| `catalog:nextjs`         | Next.js            | next                                          |
| `catalog:testing`        | Testing            | vitest, @testing-library/\*                   |
| `catalog:third-party`    | Utilities          | zod, react-hook-form                          |
| `catalog:logger-libs`    | Logging            | pino, pino-pretty                             |

### 3.3 Adding Dependencies

**Add to specific app/package:**

```bash
# Add a runtime dependency
pnpm add <package> --filter @bestaff/admin-portal

# Add a dev dependency
pnpm add -D <package> --filter @bestaff/ui
```

**Add to root (workspace tools):**

```bash
pnpm add -wD <package>
```

**Using workspace packages:**

```json
{
  "dependencies": {
    "@bestaff/ui": "workspace:*",
    "@bestaff/logger": "workspace:*"
  }
}
```

### 3.4 Updating Dependencies

```bash
# Update all packages to latest within range
pnpm update

# Update specific package
pnpm update react --latest

# Interactive update
pnpm update -i
```

### 3.5 Checking for Issues

```bash
# Find unused dependencies
pnpm check:unused

# Fix unused dependencies
pnpm check:unused:fix

# Audit for security issues
pnpm audit
```

---

## 4. Turborepo Tasks

This repo uses `turbo watch dev` for development. Library packages should keep `dev` as a one-shot task (no watch). Apps override `dev` to run persistent dev servers.

### 4.1 Task Reference

| Task            | Command              | Description                 |
| --------------- | -------------------- | --------------------------- |
| `dev`           | `pnpm dev`           | Start dev (watch + servers) |
| `build`         | `pnpm build`         | Build all packages and apps |
| `lint`          | `pnpm lint`          | Run ESLint                  |
| `lint:fix`      | `pnpm lint:fix`      | Fix lint issues             |
| `format`        | `pnpm format`        | Check formatting            |
| `format:fix`    | `pnpm format:fix`    | Fix formatting              |
| `check-types`   | `pnpm check-types`   | TypeScript checking         |
| `test`          | `pnpm test`          | Run tests                   |
| `test:coverage` | `pnpm test:coverage` | Tests with coverage         |
| `clean`         | `pnpm clean`         | Clean all artifacts         |

### 4.2 Filtering Tasks

Run tasks on specific workspaces:

```bash
# By package name
pnpm --filter @bestaff/ui build

# By directory pattern
pnpm --filter "./apps/*" build

# By dependency relationship
pnpm --filter @bestaff/admin-portal... build  # Include dependencies
pnpm --filter ...@bestaff/ui build             # Include dependents
```

### 4.3 Understanding Caching

Turborepo caches task outputs for performance:

```bash
# Force fresh build (no cache)
pnpm build --force

# Show cache status
pnpm build --dry-run

# Clear cache
pnpm clean:turbo
```

### 4.4 Turborepo Best Practices

- Define tasks in each package `package.json`; root scripts must delegate via `turbo run <task>`.
- Use `turbo run` in CI and scripts; reserve `turbo <task>` for interactive terminal use.
- Avoid root `.env` files; keep env files near the app/package that consumes them.
- Use `turbo watch dev` for development to keep dependencies in sync.

---

## 5. Code Standards

### 5.1 TypeScript Guidelines

**Strict Mode:**
All packages use TypeScript strict mode. Follow these practices:

```typescript
// ✅ Good: Explicit types for function parameters and returns
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// ❌ Bad: Implicit any
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// ✅ Good: Use interfaces for object shapes
interface User {
  id: string;
  name: string;
  email: string;
}

// ✅ Good: Use type for unions/intersections
type Status = 'pending' | 'active' | 'inactive';
type UserWithRole = User & { role: Role };
```

### 5.2 React Best Practices

**Component Guidelines:**

```typescript
// ✅ Use function components with explicit typing
function UserCard({ user, onEdit }: UserCardProps) {
  // ...
}

// ✅ Use forwardRef when exposing DOM refs
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn('...', className)} {...props} />
  )
);

// ✅ Memoize expensive computations
const sortedItems = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// ✅ Use useCallback for callback props
const handleClick = useCallback(() => {
  onItemSelect(item.id);
}, [item.id, onItemSelect]);
```

### 5.3 Styling Guidelines

**Tailwind CSS Conventions:**

```tsx
// ✅ Use cn() for conditional classes
<div className={cn(
  'flex items-center gap-2',
  isActive && 'bg-primary text-primary-foreground',
  className
)}>

// ✅ Use CVA for component variants
const buttonVariants = cva('inline-flex items-center', {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
    },
  },
});

// ❌ Avoid inline styles
<div style={{ display: 'flex', gap: '8px' }}>
```

### 5.4 Import Order

Imports should follow this order (handled by Prettier plugin):

```typescript
// 1. React
import type { User } from '../types';
// 4. Relative imports
import { UserCard } from './user-card';
// 3. Internal packages
import { Button } from '@bestaff/ui/components/button';
import { cn } from '@bestaff/ui/lib/utils';
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';
// 2. External packages
import { z } from 'zod';
```

---

## 6. Testing Guidelines

### 6.1 Test File Location

| Type              | Location                 | Naming                  |
| ----------------- | ------------------------ | ----------------------- |
| Unit tests        | `tests/` or `__tests__/` | `*.test.ts(x)`          |
| Integration tests | `tests/integration/`     | `*.integration.test.ts` |
| E2E tests         | `e2e/`                   | `*.e2e.ts`              |

### 6.2 Writing Unit Tests

```typescript
// packages/ui/tests/button.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../src/components/button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies variant classes correctly', () => {
    render(<Button variant="destructive">Delete</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-destructive');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

### 6.3 Testing Hooks

```typescript
// packages/ui/tests/hooks/use-debounce.test.ts
import { useDebounce } from '../../src/hooks/use-debounce';
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 500));
    expect(result.current).toBe('hello');
  });

  it('debounces value changes', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: 'hello' } },
    );

    rerender({ value: 'world' });
    expect(result.current).toBe('hello');

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current).toBe('world');
  });
});
```

### 6.4 Running Tests

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @bestaff/ui test

# Run tests in watch mode
pnpm test:watch

# Run with coverage
pnpm test:coverage

# Run with UI
pnpm --filter @bestaff/ui test:ui
```

---

## 7. Git Workflow

We use trunk-based development. The single trunk is `main`, and all work is merged via short-lived branches. See `BRANCHING_STRATEGY_PLAYBOOK.md`.

### 7.1 Branch Naming

| Type    | Pattern               | Example                    |
| ------- | --------------------- | -------------------------- |
| Feature | `feat/[description]`  | `feat/add-data-table`      |
| Bug fix | `fix/[description]`   | `fix/button-accessibility` |
| Docs    | `[description]`       | `update-readme`            |
| Chore   | `chore/[description]` | `chore/update-deps`        |

### 7.2 Commit Messages

We use **Conventional Commits**:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**Types:**

| Type       | Description                  |
| ---------- | ---------------------------- |
| `feat`     | New feature                  |
| `fix`      | Bug fix                      |
| `docs`     | Documentation only           |
| `style`    | Formatting, no code change   |
| `refactor` | Code change without feat/fix |
| `perf`     | Performance improvement      |
| `test`     | Adding tests                 |
| `chore`    | Build process or tooling     |

**Examples:**

```bash
feat(ui): add DataTable component

fix(logger): handle undefined context gracefully

docs: update getting started guide

chore(deps): update vitest to 3.2.4
```

### 7.3 Creating a Changeset

For any user-visible change, add a changeset:

```bash
pnpm changeset
```

1. Select affected packages
2. Choose bump type (patch/minor/major)
3. Write a summary (appears in CHANGELOG)

**Example changeset:**

```markdown
---
'@bestaff/ui': minor
---

Add DataTable component with sorting and filtering support
```

### 7.4 PR Checklist

Before opening a PR:

- [ ] Code compiles: `pnpm check-types`
- [ ] Linting passes: `pnpm lint`
- [ ] Tests pass: `pnpm test`
- [ ] Formatting correct: `pnpm format`
- [ ] Changeset added (if applicable): `pnpm changeset`
- [ ] Documentation updated (if applicable)
- [ ] PR description is clear and complete

---

## 8. Common Patterns

### 8.1 Creating API Hooks with TanStack Query

```typescript
// hooks/use-users.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

// Schema
const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

type User = z.infer<typeof userSchema>;

// API functions
const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch('/api/users');
  const data = await response.json();
  return z.array(userSchema).parse(data);
};

// Query hook
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Mutation hook
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newUser: Omit<User, 'id'>) => {
      const response = await fetch('/api/users', {
        method: 'POST',
        body: JSON.stringify(newUser),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
```

### 8.2 Form with Validation

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@bestaff/ui/components/form';
import { Input } from '@bestaff/ui/components/input';
import { Button } from '@bestaff/ui/components/button';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormValues = z.infer<typeof formSchema>;

function LoginForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="email@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Sign In</Button>
      </form>
    </Form>
  );
}
```

### 8.3 Error Boundary Pattern

```typescript
'use client';

import * as React from 'react';
import { Alert, AlertTitle, AlertDescription } from '@bestaff/ui/components/alert';
import { Button } from '@bestaff/ui/components/button';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <Alert variant="destructive">
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>
            {this.state.error?.message || 'An unexpected error occurred'}
          </AlertDescription>
          <Button
            variant="outline"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again
          </Button>
        </Alert>
      );
    }

    return this.props.children;
  }
}

export { ErrorBoundary };
```

---

**Document Version:** 1.0.0  
**Last Updated:** January 23, 2026  
**Next Review:** April 23, 2026
