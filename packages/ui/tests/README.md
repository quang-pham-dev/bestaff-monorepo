# Testing Standards - @bestaff/ui

## 🎯 Overview

This document outlines the testing standards and practices for achieving at least 80% test coverage in the `@bestaff/ui` package. We use **Vitest** as our test runner and a **Custom Test Utilities** suite to ensure a consistent React instance within the monorepo environment.

## 📁 Directory Structure

### Co-located Testing Strategy

We follow the **co-located testing pattern**, where tests reside alongside their source code in `__tests__` directories:

```
packages/ui/
├── src/
│   ├── hooks/
│   │   ├── __tests__/              # Hook unit tests
│   │   │   ├── use-local-storage.test.tsx
│   │   │   ├── use-media-query.test.tsx
│   │   │   └── ...
│   │   ├── use-local-storage.ts
│   │   └── use-media-query.ts
│   ├── lib/
│   │   ├── __tests__/              # Utility tests
│   │   │   └── utils.test.ts
│   │   └── utils.ts
│   └── components/                 # UI Components
│       ├── button.tsx
│       └── ...
├── tests/                          # Test Infrastructure
│   ├── test-utils.tsx              # Custom render & renderHook (Single React Instance)
│   └── vitest.setup.ts             # Global vitest configuration & mocks
└── vitest.config.ts                # Vitest & Coverage configuration
```

### Folder Naming Rules

#### `__tests__` Directory Convention

- **Location**: Co-located with the source code.
- **Purpose**: Contains all tests for the files in the parent directory.
- **Naming**: Always lowercase `__tests__` (with double underscores).

#### Test File Naming

```
use-feature.test.tsx        # Hook unit tests
utils.test.ts               # Utility function tests
component-name.test.tsx     # Component unit tests
```

## ⚙️ Configuration

### Coverage Targets (Thresholds)

Based on `vitest.config.ts`, we require a minimum coverage of **80%**:

- **Statements**: ≥ 80%
- **Branches**: ≥ 80%
- **Functions**: ≥ 80%
- **Lines**: ≥ 80%

### Test Scripts

```bash
pnpm test                  # Run all tests once
pnpm test:watch            # Watch mode for development
pnpm test:ui               # Interactive Vitest UI
pnpm test:coverage         # Run tests and generate coverage report
```

## 🧪 Testing Guidelines

### ⚠️ CRITICAL: Single React Instance

In a monorepo environment, using `@testing-library/react` directly might cause "Dual React Instances" errors.
**ALWAYS** import `render`, `renderHook`, `act`, `screen`, and `fireEvent` from `tests/test-utils` instead of the original library.

### 1. Hook Testing (Using renderHook)

```typescript
import { act, renderHook } from '../../../tests/test-utils';
import { useLocalStorage } from '../use-local-storage';
import { describe, expect, it, vi } from 'vitest';

describe('useLocalStorage', () => {
  it('should read stored value on mount', () => {
    localStorage.setItem('name', JSON.stringify('John'));

    // Use renderHook from custom utils
    const { result } = renderHook(() => useLocalStorage('name', 'Guest'));

    expect(result.current[0]).toBe('John');
  });

  it('should update value correctly', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));

    act(() => {
      result.current[1](1);
    });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem('count')).toBe('1');
  });
});
```

### 2. Component Testing (Using render)

```typescript
import { render, screen, fireEvent } from '../../../tests/test-utils';
import { Button } from '../button';

describe('Button', () => {
  it('should trigger callback on click', () => {
    const onClick = vi.fn();
    // render automatically includes query functions (getByTestId, etc.)
    const { getByRole } = render(<Button onClick={onClick}>Click me</Button>);

    fireEvent.click(getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
```

## 🎭 Mocking Strategies

### Window & Browser APIs

Since we use `jsdom`, APIs like `matchMedia` or `localStorage` should be mocked in `vitest.setup.ts` or directly within the test file:

```typescript
// Example: Mocking matchMedia in use-media-query.test.tsx
window.matchMedia = vi.fn().mockImplementation((query) => ({
  matches: false,
  media: query,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
}));
```

### Mocking localStorage Errors

To test error boundaries or fallback logic, mock the methods directly on `window.localStorage`:

```typescript
it('falls back to initial value when storage throws', () => {
  const getItemMock = vi
    .spyOn(window.localStorage, 'getItem')
    .mockImplementation(() => {
      throw new Error('Storage error');
    });

  const { result } = renderHook(() => useLocalStorage('key', 'default'));
  expect(result.current[0]).toBe('default');
});
```

## 🚀 Best Practices

1. **AAA Pattern**: Structure tests by **Arrange** (setup), **Act** (execution), and **Assert** (verification).
2. **Clean State**: Use `afterEach` to clean up mocks or storage (this is handled automatically in `test-utils.tsx`).
3. **No Placeholders**: Avoid names like `test("should work")`. Use descriptive names instead: `test("should fallback to initial value when localStorage is corrupted")`.
4. **Async Content**: Use `waitFor` from `test-utils` when working with timers or asynchronous side effects.

---

**Maintained By**: Bestaff UI Engineering Team
