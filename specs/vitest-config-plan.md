# Plan for @bestaff/vitest-config

## Overview

Create a shared Vitest configuration package in `configs/vitest-config` to standardize testing across the monorepo, reduce boilerplate, and ensure best practices like consistent coverage thresholds and React 19 deduplication.

## Proposed Structure

- `configs/vitest-config/package.json`: NPM package definition.
- `configs/vitest-config/src/index.ts`: Base configuration and shared constants (e.g., coverage thresholds).
- `configs/vitest-config/src/react.ts`: Specialized config and helpers for React-based packages.
- `configs/vitest-config/src/node.ts`: Specialized config for Node-based packages.

## Implementation Details

### 1. Base Configuration (`src/index.ts`)

- `globals: true`
- Coverage provider: `v8`
- Coverage thresholds: 80% for lines, functions, branches, and statements.
- Common reporters: `text`, `json`, `html`, `lcov`.

### 2. React Configuration (`src/react.ts`)

- Environment: `jsdom`
- Plugins: `@vitejs/plugin-react`, `vite-tsconfig-paths`
- React Deduplication helper: A way to easily add the `react` and `react-dom` aliases to point to the monorepo root (crucial for React 19 stability).

### 3. Node Configuration (`src/node.ts`)

- Environment: `node`
- Standard Vitest settings.

## Integration Plan

1.  **Refactor `packages/ui`**: Update `vitest.config.ts` to use `@bestaff/vitest-config/react`.
2.  **Refactor `apps/admin-portal`**: Update `vitest.config.ts` to use `@bestaff/vitest-config/react`.
3.  **Refactor other packages**: Systematically apply the shared config where Vitest is used.

## Usage Example

```ts
// packages/any-package/vitest.config.ts
import { defineReactConfig } from '@bestaff/vitest-config/react';
import path from 'node:path';

export default defineReactConfig({
  test: {
    // package specific overrides
    setupFiles: ['./tests/setup.ts'],
  },
});
```

## Feedback Requested

- Do you agree with the 80% coverage threshold as a global default?
- Should we automatically include any other Vitest plugins (e.g. `vitest-mock-extended`)?
- Is there any specific performance optimization you want to include (e.g. `pool: 'threads'` vs `'forks'`)?
