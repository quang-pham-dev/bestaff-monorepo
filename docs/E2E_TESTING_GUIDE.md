# E2E Testing Guide

> **Last Updated:** January 24, 2026  
> **Version:** 1.0.0  
> **Authors:** Platform Team

This document provides guidelines for end-to-end testing of Bestaff web applications using Playwright.

---

## Overview

E2E tests run as a **separate confidence-building workflow**, not as a blocking gate in the release process. They help ensure that deployed applications work correctly from a user's perspective.

### Purpose

- **Confidence Building:** Verify that critical user flows work in deployed environments
- **Regression Detection:** Catch issues before users report them
- **Daily Monitoring:** Automated health checks of production applications
- **Post-Deploy Verification:** Manual validation after deployments

### NOT a Release Blocker

E2E tests are intentionally separated from the release pipeline because:

- They can be flaky due to external dependencies
- They require deployed environments
- They have longer execution times
- False positives shouldn't block releases

---

## When to Write E2E Tests

Create E2E tests for:

✅ **Critical user flows**

- User authentication (login, signup, logout)
- Checkout and payment flows
- Core feature workflows

✅ **Cross-page journeys**

- Multi-step forms
- User onboarding
- Navigation flows

✅ **Integration scenarios**

- Features that span multiple apps
- Third-party integrations
- API-dependent functionality

❌ **Don't write E2E tests for:**

- Unit-testable logic (use unit tests)
- Pure UI components (use component tests)
- Edge cases (use integration tests)
- Implementation details

---

## Running Tests

### Local Development

```bash
# From repository root

# Run all E2E tests
pnpm e2e

# Run with visual UI (recommended for development)
pnpm e2e:ui

# Run in headed mode (see browser)
pnpm e2e:headed

# Debug a specific test
pnpm e2e:debug

# Run tests for specific app
pnpm e2e:marketing
pnpm e2e:admin
pnpm e2e:members
```

### CI/CD

Tests run automatically:

**Daily Schedule:**

- Runs every day at 7:00 AM UTC (2:00 PM Vietnam time)
- Tests all apps against production environment
- Results uploaded as GitHub Actions artifacts
- Slack notification on failures (if configured)

**Manual Trigger:**

```bash
# Via GitHub CLI
gh workflow run e2e-monitoring.yml \
  -f environment=staging \
  -f target=marketing-web

# Via GitHub UI
# Actions → E2E Monitoring → Run workflow
```

---

## Writing Tests

### Test Structure

```typescript
import { expect, test } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup: Navigate to starting point
    await page.goto('/');
  });

  test('should perform expected action', async ({ page }) => {
    // Arrange: Set up test conditions
    const button = page.locator('button[type="submit"]');

    // Act: Perform user action
    await button.click();

    // Assert: Verify expected outcome
    await expect(page).toHaveURL('/success');
  });
});
```

### Best Practices

**1. Use Page Object Models**
**2. Proper Waiting** - Use waitForSelector, not setTimeout
**3. Independent Tests** - Each test should be self-contained
**4. Clear Test Names** - Describe expected behavior
**5. Use test.skip() Wisely** - For not-yet-implemented features

---

## Coverage Requirements

E2E coverage is measured by **critical user flow completion**, not code coverage.

### Targets

- **Minimum:** 80% of critical flows must have E2E tests
- **Target:** 90% for production releases
- **Measurement:** Based on defined critical flows per app

### Critical Flows by App

**Marketing Web:**

- Homepage loads and displays content
- Navigation menu works
- Contact form submission
- Mobile responsiveness

**Admin Portal:**

- User login/logout
- Dashboard displays data
- User management CRUD
- Search and filters

**Members Web:**

- User onboarding flow
- Profile editing
- Content browsing
- Key feature interactions

---

## Debugging Failed Tests

### 1. Check Screenshots/Videos

Located in `apps/e2e-web/test-results/`

### 2. View Trace Files

```bash
pnpm --filter @bestaff/e2e-web exec playwright show-trace trace.zip
```

### 3. Run in Debug Mode

```bash
pnpm e2e:debug
```

---

## CI Integration

### Workflow: `.github/workflows/e2e-monitoring.yml`

**Schedule:** Daily at 7:00 AM UTC

**Artifacts:** Test results, HTML reports (30 days retention)

**Notifications:** Slack on failures, GitHub issues on repeated failures

---

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

---

**Document Version:** 1.0.0  
**Last Updated:** January 24, 2026
