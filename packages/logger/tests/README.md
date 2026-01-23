# Testing Standards - @bestaff/logger

## 🎯 Overview

This document outlines the testing standards and practices for achieving at least **88%** test coverage in the `@bestaff/logger` package. As a core infrastructure package providing logging and metrics services, high reliability and comprehensive testing are mandatory.

## 📁 Directory Structure

### Testing Pattern

We maintain tests within the `src/tests` directory to verify the logger's logic, middleware, and metrics tracking functionality.

```
packages/logger/
├── src/
│   ├── tests/                  # Centralized test directory for the package
│   │   ├── config.test.ts
│   │   ├── factory.test.ts
│   │   ├── logger.test.ts
│   │   ├── metrics.test.ts
│   │   └── middleware.test.ts
│   ├── config.ts
│   ├── logger.ts
│   └── middleware.ts
├── tests/                      # Test Infrastructure
│   └── vitest.setup.mts        # Global vitest configuration
└── vitest.config.mts           # Vitest & Coverage configuration
```

### Test File Naming

- **Unit Tests**: `filename.test.ts` (e.g., `logger.test.ts`)
- **Location**: All tests must reside in `src/tests/` or follow the `*.test.ts` pattern within `src/`.

## ⚙️ Configuration

### Coverage Targets (High Reliability Standards)

Based on `vitest.config.mts`, we require a minimum coverage of **88%** across all dimensions:

- **Statements**: ≥ 88%
- **Branches**: ≥ 88%
- **Functions**: ≥ 88%
- **Lines**: ≥ 88%

### Test Scripts

```bash
pnpm test                  # Run all tests once
pnpm test:ui               # Interactive Vitest UI
pnpm test:coverage         # Run tests and generate coverage report (v8 provider)
```

## 🧪 Testing Guidelines

### 1. Logger Logic Testing

When testing logger output, use spies or mocks to verify that the internal `pino` instance is called with the correct levels and payloads.

```typescript
import { logger } from '../logger';
import { describe, expect, it, vi } from 'vitest';

describe('Logger', () => {
  it('should log info messages with correct payload', () => {
    const infoSpy = vi.spyOn(logger, 'info');
    const message = 'Test message';
    const payload = { user: 'test-user' };

    logger.info(payload, message);

    expect(infoSpy).toHaveBeenCalledWith(payload, message);
  });
});
```

### 2. Middleware Testing

Verify that context-aware loggers are correctly injected into request lifecycles and that headers (like `x-request-id`) are properly captured.

### 3. Metrics Testing

Test that custom metrics (counters, histograms) are updated correctly when specific events occur.

## 🎭 Mocking Strategies

### External Services

Logger often interacts with environment variables and system streams. Use `vi.stubEnv` or `vi.spyOn` to isolate the logic from the environment.

### Restoring State

Since many logger tests manipulate global state or spies, ensure you use `afterEach` or `vi.restoreAllMocks()` to prevent test leakage.

## 🚀 Best Practices

1. **AAA Pattern**: Structure tests by **Arrange**, **Act**, and **Assert**.
2. **Deterministic Mocks**: Ensure all mocks for timestamps or random IDs are deterministic.
3. **Boundary Testing**: Ensure you test log level filters (e.g., ensuring `debug` doesn't log in `info` level).
4. **Performance**: Since logger tests can involve many calls, keep assertions focused and efficient.

---

**Maintained By**: Bestaff Platform Engineering Team
