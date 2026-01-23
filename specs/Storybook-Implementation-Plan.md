# Storybook Design System - Implementation Plan

> **Status:** 📋 Planning (Awaiting Approval)  
> **Priority:** High  
> **Estimated Effort:** 8-10 hours  
> **ROI:** High  
> **Created:** January 23, 2026  
> **Author:** Architecture Team

---

## Executive Summary

This document outlines the implementation plan for adding **Storybook** to the BestaffAI monorepo as a design system documentation and component development tool. Storybook will serve as the single source of truth for UI components, enabling interactive documentation, visual testing, and improved developer experience.

### Why Storybook?

Based on our [shadcn/ui Registry Research](./implement-shadcnui-registry.md), we identified Storybook as a **high-ROI alternative** to a custom component registry:

| Approach           | Effort           | ROI      | Recommendation     |
| ------------------ | ---------------- | -------- | ------------------ |
| shadcn/ui Registry | 30-40h + ongoing | Low      | ❌ Not recommended |
| **Storybook**      | 8-10h            | **High** | ✅ **Recommended** |
| Testing to 95%     | 10-15h           | High     | ✅ Future phase    |
| Design Tokens      | 5-8h             | High     | ✅ Future phase    |

### Key Benefits

1. **Interactive Documentation**: Live component playground with props controls
2. **Visual Testing**: Catch UI regressions before production
3. **Design-Dev Collaboration**: Designers can review components without running the app
4. **Component Isolation**: Develop and test components in isolation
5. **Accessibility Auditing**: Built-in a11y checks for each component
6. **Theming Preview**: Test light/dark modes and design tokens live

---

## Table of Contents

1. [Goals & Non-Goals](#1-goals--non-goals)
2. [Current State Analysis](#2-current-state-analysis)
3. [Technical Architecture](#3-technical-architecture)
4. [Implementation Plan](#4-implementation-plan)
5. [Configuration Details](#5-configuration-details)
6. [Story Writing Guidelines](#6-story-writing-guidelines)
7. [Integration with CI/CD](#7-integration-with-cicd)
8. [Deployment Strategy](#8-deployment-strategy)
9. [Maintenance & Governance](#9-maintenance--governance)
10. [Timeline & Milestones](#10-timeline--milestones)
11. [Risks & Mitigations](#11-risks--mitigations)
12. [Success Metrics](#12-success-metrics)

---

## 1. Goals & Non-Goals

### 1.1 Goals

| Goal                        | Description                                        | Priority |
| --------------------------- | -------------------------------------------------- | -------- |
| **Component Documentation** | Interactive documentation for all 48 UI components | P0       |
| **Visual Playground**       | Props controls, variants preview, code snippets    | P0       |
| **Theme Support**           | Light/Dark mode toggle in Storybook                | P0       |
| **Accessibility Checks**    | Automated a11y audits for each component           | P1       |
| **Design Token Display**    | Color palette, spacing, typography reference       | P1       |
| **Component Status**        | Show component maturity (stable, beta, deprecated) | P2       |
| **Usage Guidelines**        | Do's and Don'ts for each component                 | P2       |

### 1.2 Non-Goals (Out of Scope)

| Item                                 | Reason                                       |
| ------------------------------------ | -------------------------------------------- |
| **Visual Regression Testing**        | Future phase; requires Chromatic/Percy setup |
| **Figma Integration**                | Nice-to-have; separate initiative            |
| **Component Generator from Stories** | Overkill for current team size               |
| **Mobile-specific Stories**          | Mobile app not yet implemented               |

---

## 2. Current State Analysis

### 2.1 Package Overview

**Package:** `@bestaff/ui`  
**Location:** `packages/ui/`  
**Version:** 0.1.0

### 2.2 Component Inventory

| Category         | Count  | Components                                                                                           |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------- |
| **Layout**       | 8      | Accordion, AspectRatio, Card, Collapsible, Resizable, ScrollArea, Separator, Tabs                    |
| **Forms**        | 12     | Button, Checkbox, Form, Input, InputOTP, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle |
| **Navigation**   | 5      | Breadcrumb, Menubar, NavigationMenu, Pagination, Sidebar                                             |
| **Overlays**     | 10     | AlertDialog, Command, ContextMenu, Dialog, Drawer, DropdownMenu, HoverCard, Popover, Sheet, Tooltip  |
| **Feedback**     | 4      | Alert, Badge, Progress, Sonner                                                                       |
| **Data Display** | 6      | Avatar, Calendar, Carousel, Chart, Skeleton, Table                                                   |
| **Theme**        | 2      | ThemeProvider, ThemeToggle                                                                           |
| **Total**        | **48** |                                                                                                      |

### 2.3 Hooks Inventory

| Hook                        | Purpose                       |
| --------------------------- | ----------------------------- |
| `use-click-outside`         | Detect clicks outside element |
| `use-copy-to-clipboard`     | Clipboard operations          |
| `use-debounce`              | Debounced values              |
| `use-intersection-observer` | Visibility detection          |
| `use-keyboard-shortcut`     | Keyboard shortcuts            |
| `use-local-storage`         | Persistent storage            |
| `use-media-query`           | Responsive breakpoints        |
| `use-mobile`                | Mobile device detection       |
| `use-mounted`               | Component mount state         |
| `use-scroll-lock`           | Body scroll locking           |
| `use-theme`                 | Theme access hook             |

### 2.4 Design Tokens

**Color System:** OKLCH color space  
**Theming:** CSS custom properties with light/dark variants  
**Spacing:** Tailwind CSS 4.0 default scale  
**Typography:** System fonts with Tailwind utilities

### 2.5 Current Gaps

- ❌ No interactive documentation
- ❌ No visual component reference
- ❌ Designers must run app to see components
- ❌ No accessibility auditing
- ❌ Props documentation only in TypeScript (not discoverable)

---

## 3. Technical Architecture

### 3.1 Storybook Location

```
bestaff-monorepo/
├── apps/
│   └── storybook/                    # NEW: Storybook app
│       ├── .storybook/
│       │   ├── main.ts               # Storybook configuration
│       │   ├── preview.tsx           # Global decorators
│       │   └── manager.ts            # UI customization
│       ├── stories/
│       │   ├── components/           # Component stories
│       │   │   ├── Button.stories.tsx
│       │   │   ├── Card.stories.tsx
│       │   │   └── ...
│       │   ├── hooks/                # Hook stories/docs
│       │   ├── tokens/               # Design token docs
│       │   └── Introduction.mdx      # Welcome page
│       ├── package.json
│       └── tsconfig.json
├── packages/
│   └── ui/                           # UNCHANGED
│       └── src/
│           └── components/
```

### 3.2 Why Separate App (Not Inside packages/ui)?

| Approach                      | Pros                                                 | Cons                               |
| ----------------------------- | ---------------------------------------------------- | ---------------------------------- |
| **`apps/storybook`** (Chosen) | Clean separation, independent build, easy deployment | Extra package                      |
| `packages/ui/.storybook`      | Co-located with components                           | Pollutes UI package, slower builds |

**Decision:** Create as separate app in `apps/storybook` for:

- ✅ Independent deployment (Vercel/Netlify)
- ✅ Clean dependency graph
- ✅ Can document multiple packages in future
- ✅ Turbo caching optimization

### 3.3 Dependency Graph

```mermaid
graph LR
    subgraph "Apps"
        SB["apps/storybook"]
        PORTAL["apps/admin-portal"]
        MARKETING["apps/marketing-web"]
    end

    subgraph "Packages"
        UI["@bestaff/ui"]
    end

    SB --> UI
    PORTAL --> UI
    MARKETING --> UI

    style SB fill:#fff3cd
```

### 3.4 Storybook Version & Framework

| Dependency    | Version                 | Reason                              |
| ------------- | ----------------------- | ----------------------------------- |
| **Storybook** | 8.x                     | Latest stable with React 19 support |
| **Framework** | `@storybook/react-vite` | Fastest builds, matches our stack   |
| **Addons**    | See below               | Essential addons only               |

**Selected Addons:**

| Addon                           | Purpose                           | Essential? |
| ------------------------------- | --------------------------------- | ---------- |
| `@storybook/addon-essentials`   | Controls, Actions, Docs, Viewport | ✅ Yes     |
| `@storybook/addon-a11y`         | Accessibility auditing            | ✅ Yes     |
| `@storybook/addon-themes`       | Theme switching                   | ✅ Yes     |
| `@storybook/addon-interactions` | Interaction testing               | ⚠️ Phase 2 |
| `@storybook/addon-coverage`     | Coverage reports                  | ⚠️ Phase 2 |

---

## 4. Implementation Plan

### Phase 1: Foundation Setup (3-4 hours)

#### Step 1.1: Create Storybook App

```bash
# Navigate to apps directory
cd apps

# Create storybook app
mkdir storybook
cd storybook

# Initialize with Storybook CLI
npx storybook@latest init --type react --builder vite --no-dev
```

#### Step 1.2: Configure Package.json

```json
{
  "name": "@bestaff/storybook",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "storybook build -o dist",
    "preview": "npx serve dist",
    "lint": "eslint . --max-warnings 0"
  },
  "dependencies": {
    "@bestaff/ui": "workspace:*",
    "react": "catalog:react19",
    "react-dom": "catalog:react19"
  },
  "devDependencies": {
    "@bestaff/eslint-config": "workspace:*",
    "@bestaff/typescript-config": "workspace:*",
    "@storybook/addon-a11y": "^8.5.0",
    "@storybook/addon-essentials": "^8.5.0",
    "@storybook/addon-themes": "^8.5.0",
    "@storybook/blocks": "^8.5.0",
    "@storybook/react": "^8.5.0",
    "@storybook/react-vite": "^8.5.0",
    "storybook": "^8.5.0",
    "tailwindcss": "catalog:web-ui",
    "typescript": "catalog:",
    "vite": "catalog:vite-ecosystem"
  }
}
```

#### Step 1.3: Configure Storybook Main

```typescript
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
  viteFinal: async (config) => {
    // Add Tailwind CSS support
    return config;
  },
};

export default config;
```

#### Step 1.4: Configure Preview with Theme Support

```typescript
// .storybook/preview.tsx
import '@bestaff/ui/styles/globals.css';
import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
    },
    layout: 'centered',
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: '',
        dark: 'dark',
      },
      defaultTheme: 'light',
    }),
  ],
};

export default preview;
```

#### Step 1.5: Add to Turbo Pipeline

```json
// turbo.json - add new tasks
{
  "tasks": {
    // ... existing tasks
    "storybook:dev": {
      "dependsOn": ["@bestaff/ui#build"],
      "cache": false,
      "persistent": true
    },
    "storybook:build": {
      "dependsOn": ["@bestaff/ui#build"],
      "outputs": ["apps/storybook/dist/**"]
    }
  }
}
```

#### Step 1.6: Add Root Scripts

```json
// package.json (root) - add scripts
{
  "scripts": {
    // ... existing scripts
    "dev:storybook": "turbo run storybook:dev --filter @bestaff/storybook",
    "build:storybook": "turbo run storybook:build --filter @bestaff/storybook"
  }
}
```

### Phase 2: Core Component Stories (3-4 hours)

#### Priority 1: Most Used Components (First Batch)

Create stories for the most commonly used components:

1. **Button** - Primary CTA, multiple variants
2. **Card** - Container component
3. **Input** - Form foundation
4. **Select** - Form dropdown
5. **Dialog** - Modal overlays
6. **Tabs** - Navigation pattern
7. **Badge** - Status indicators
8. **Alert** - Feedback messages

#### Story Template

```typescript
// stories/components/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@bestaff/ui/components/button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Primary button component for user actions.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'Button size',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable button interactions',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as child element (Slot pattern)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
    size: 'default',
  },
};

// Variant stories
export const Destructive: Story = {
  args: {
    children: 'Delete',
    variant: 'destructive',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost',
    variant: 'ghost',
  },
};

export const Link: Story = {
  args: {
    children: 'Link',
    variant: 'link',
  },
};

// Size stories
export const Small: Story = {
  args: {
    children: 'Small',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    children: 'Large',
    size: 'lg',
  },
};

export const IconButton: Story = {
  args: {
    children: '🔍',
    size: 'icon',
    'aria-label': 'Search',
  },
};

// State stories
export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};

// Composition story
export const WithIcon: Story = {
  render: () => (
    <Button>
      <svg className="mr-2 h-4 w-4" /* icon svg */ />
      With Icon
    </Button>
  ),
};

// Loading state (if applicable)
export const Loading: Story = {
  render: () => (
    <Button disabled>
      <svg className="mr-2 h-4 w-4 animate-spin" /* spinner */ />
      Loading...
    </Button>
  ),
};
```

#### Priority 2: Form Components

- Checkbox, RadioGroup, Switch, Toggle
- Label, Textarea, Slider
- Form (with React Hook Form integration)

#### Priority 3: Overlay Components

- AlertDialog, Sheet, Drawer
- Popover, HoverCard, Tooltip
- DropdownMenu, ContextMenu

#### Priority 4: Data & Navigation

- Table, Calendar, Chart
- Sidebar, NavigationMenu, Breadcrumb
- Pagination, Command

### Phase 3: Documentation Pages (1-2 hours)

#### Introduction Page

```mdx
{/* stories/Introduction.mdx */}
import { Meta } from '@storybook/blocks';

<Meta title="Introduction" />

# BestaffAI Design System

Welcome to the BestaffAI component library documentation.

## Getting Started

Install the package:

\`\`\`bash
pnpm add @bestaff/ui
\`\`\`

Import components:

\`\`\`tsx
import { Button } from '@bestaff/ui/components/button';
\`\`\`

## Design Principles

1. **Accessibility First**: All components meet WCAG 2.1 AA standards
2. **Composable**: Use the Slot pattern for flexible composition
3. **Themeable**: Full light/dark mode support via CSS variables
4. **Type-Safe**: Complete TypeScript definitions

## Component Categories

- **Layout**: Structural components for page layouts
- **Forms**: Input controls and form elements
- **Navigation**: Menus, tabs, and navigation patterns
- **Overlays**: Modals, dialogs, and floating elements
- **Feedback**: Alerts, badges, and status indicators
- **Data Display**: Tables, charts, and data visualization
```

#### Design Tokens Page

```mdx
{/* stories/tokens/Colors.mdx */}
import { Meta, ColorPalette, ColorItem } from '@storybook/blocks';

<Meta title="Design Tokens/Colors" />

# Color Palette

Our color system uses OKLCH color space for perceptually uniform colors.

## Semantic Colors

<ColorPalette>
  <ColorItem
    title="Primary"
    colors={{
      Light: 'oklch(0.205 0 0)',
      Dark: 'oklch(0.985 0 0)',
    }}
  />
  <ColorItem
    title="Secondary"
    colors={{
      Light: 'oklch(0.97 0 0)',
      Dark: 'oklch(0.269 0 0)',
    }}
  />
  <ColorItem
    title="Destructive"
    colors={{
      Light: 'oklch(0.577 0.245 27.325)',
      Dark: 'oklch(0.396 0.141 25.723)',
    }}
  />
</ColorPalette>

## Chart Colors

<ColorPalette>
  <ColorItem
    title="Chart 1"
    colors={{ Default: 'oklch(0.646 0.222 41.116)' }}
  />
  <ColorItem title="Chart 2" colors={{ Default: 'oklch(0.6 0.118 184.704)' }} />
  <ColorItem
    title="Chart 3"
    colors={{ Default: 'oklch(0.398 0.07 227.392)' }}
  />
  <ColorItem
    title="Chart 4"
    colors={{ Default: 'oklch(0.828 0.189 84.429)' }}
  />
  <ColorItem title="Chart 5" colors={{ Default: 'oklch(0.769 0.188 70.08)' }} />
</ColorPalette>
```

---

## 5. Configuration Details

### 5.1 Tailwind CSS Integration

```typescript
// .storybook/main.ts
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';

export default {
  // ... other config
  viteFinal: async (config) => {
    return mergeConfig(config, {
      plugins: [tailwindcss()],
    });
  },
};
```

### 5.2 TypeScript Configuration

```json
// apps/storybook/tsconfig.json
{
  "extends": "@bestaff/typescript-config/base.json",
  "compilerOptions": {
    "jsx": "react-jsx",
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": [".storybook/**/*", "stories/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 5.3 Path Aliases

```typescript
// .storybook/main.ts
import path from 'path';

export default {
  // ...
  viteFinal: async (config) => {
    return mergeConfig(config, {
      resolve: {
        alias: {
          '@bestaff/ui': path.resolve(__dirname, '../../packages/ui/src'),
        },
      },
    });
  },
};
```

---

## 6. Story Writing Guidelines

### 6.1 Story File Naming

| Pattern       | Example                          |
| ------------- | -------------------------------- |
| Component     | `Button.stories.tsx`             |
| Documentation | `Colors.mdx`                     |
| Composed      | `FormWithValidation.stories.tsx` |

### 6.2 Story Structure

Each component story should include:

1. **Default State**: The most common usage
2. **Variants**: All visual variants (size, color, etc.)
3. **States**: Disabled, loading, error, success
4. **Composition**: Common combinations with other components
5. **Edge Cases**: Long text, empty state, RTL

### 6.3 Documentation Requirements

| Section               | Required       | Description                    |
| --------------------- | -------------- | ------------------------------ |
| Component Description | ✅ Yes         | What the component does        |
| Props Table           | ✅ Yes         | Auto-generated from TypeScript |
| Usage Example         | ✅ Yes         | Copy-paste ready code          |
| Accessibility Notes   | ✅ Yes         | ARIA requirements              |
| Do's and Don'ts       | ⚠️ Recommended | Usage guidelines               |

### 6.4 Accessibility Checks

Every story must pass:

- [ ] A11y addon shows no violations
- [ ] Keyboard navigation works
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA

---

## 7. Integration with CI/CD

### 7.1 CI Pipeline Addition

```yaml
# .github/workflows/ci.yml
jobs:
  storybook:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 10.25.0

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - run: pnpm install

      - name: Build Storybook
        run: pnpm build:storybook

      - name: Upload Storybook Artifact
        uses: actions/upload-artifact@v4
        with:
          name: storybook
          path: apps/storybook/dist
```

### 7.2 PR Preview Deployments

```yaml
# .github/workflows/storybook-preview.yml
name: Storybook Preview

on:
  pull_request:
    paths:
      - 'packages/ui/**'
      - 'apps/storybook/**'

jobs:
  deploy-preview:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm build:storybook

      - name: Deploy to Vercel Preview
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_STORYBOOK_PROJECT_ID }}
          working-directory: apps/storybook
```

---

## 8. Deployment Strategy

### 8.1 Deployment Options

| Platform     | Effort | Features                 | Recommendation    |
| ------------ | ------ | ------------------------ | ----------------- |
| **Vercel**   | Low    | Auto-deploy, PR previews | ✅ Recommended    |
| Netlify      | Low    | Similar to Vercel        | ✅ Alternative    |
| GitHub Pages | Low    | Free, simple             | ⚠️ No PR previews |
| Chromatic    | Medium | Visual testing, review   | 🔮 Future         |

### 8.2 Vercel Configuration

```json
// apps/storybook/vercel.json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install",
  "framework": null
}
```

### 8.3 Access URLs

| Environment | URL                                           |
| ----------- | --------------------------------------------- |
| Production  | `https://storybook.bestaffai.com`             |
| PR Preview  | `https://storybook-pr-{number}.bestaffai.com` |
| Local Dev   | `http://localhost:6006`                       |

---

## 9. Maintenance & Governance

### 9.1 Story Ownership

| Responsibility         | Owner              |
| ---------------------- | ------------------ |
| Initial story creation | Component author   |
| Story updates          | Component modifier |
| Review & approval      | Design System Lead |
| Accessibility audits   | Quarterly rotation |

### 9.2 Update Triggers

Stories must be updated when:

- [ ] Component props change
- [ ] New variants are added
- [ ] Visual design changes
- [ ] Accessibility improvements

### 9.3 Quality Checklist

Before merging component changes:

- [ ] Stories updated
- [ ] All stories render without errors
- [ ] A11y addon passes
- [ ] Dark mode tested
- [ ] Code snippets accurate

---

## 10. Timeline & Milestones

### Week 1 (Days 1-3): Foundation

| Task                 | Duration | Deliverable                 |
| -------------------- | -------- | --------------------------- |
| Create Storybook app | 2h       | `apps/storybook` scaffolded |
| Configure Tailwind   | 1h       | Styles working              |
| Theme switching      | 1h       | Light/dark toggle           |
| Turbo integration    | 0.5h     | Build pipeline ready        |

### Week 1 (Days 4-5): Core Stories

| Task              | Duration | Deliverable                |
| ----------------- | -------- | -------------------------- |
| Button story      | 0.5h     | Complete with all variants |
| Card story        | 0.5h     | Complete                   |
| Input story       | 0.5h     | Complete with states       |
| Select story      | 0.5h     | Complete                   |
| Dialog story      | 0.5h     | Complete                   |
| 5 more components | 2.5h     | Batch completion           |

### Week 2: Completion & Deployment

| Task                    | Duration | Deliverable                     |
| ----------------------- | -------- | ------------------------------- |
| Remaining 38 components | 4h       | All stories done                |
| Documentation pages     | 1h       | Intro, tokens, guidelines       |
| CI/CD setup             | 1h       | Auto-build on PR                |
| Production deployment   | 0.5h     | Live at storybook.bestaffai.com |
| Team handoff            | 0.5h     | Documentation & training        |

### Total Effort: 8-10 hours

---

## 11. Risks & Mitigations

| Risk                                  | Impact | Probability | Mitigation                             |
| ------------------------------------- | ------ | ----------- | -------------------------------------- |
| **Storybook version incompatibility** | High   | Low         | Pin to stable 8.x, test before upgrade |
| **Tailwind CSS 4 issues**             | Medium | Medium      | Fall back to PostCSS config            |
| **Story maintenance burden**          | Medium | Medium      | Automate with TypeScript docgen        |
| **Slow build times**                  | Low    | Low         | Optimize Vite config, use Turbo cache  |
| **React 19 incompatibility**          | High   | Low         | Already using React 19, tested         |

---

## 12. Success Metrics

### 12.1 Launch Criteria

- [ ] All 48 components have stories
- [ ] Light/Dark theme switching works
- [ ] A11y addon shows 0 critical violations
- [ ] Documentation pages complete
- [ ] Deployed to production URL
- [ ] CI/CD pipeline active

### 12.2 Post-Launch Metrics

| Metric                     | Target       | Measurement                 |
| -------------------------- | ------------ | --------------------------- |
| **Component Coverage**     | 100%         | All components have stories |
| **A11y Violations**        | 0 critical   | Automated checks            |
| **Page Load Time**         | <3s          | Lighthouse                  |
| **Developer Satisfaction** | 4/5+         | Team survey                 |
| **Designer Adoption**      | Weekly usage | Analytics                   |

### 12.3 Long-term Value

| Benefit                      | Measurement                  |
| ---------------------------- | ---------------------------- |
| Faster component development | Time to create new component |
| Reduced QA cycles            | Fewer UI bugs in production  |
| Improved design-dev handoff  | Designer feedback turnaround |
| Onboarding efficiency        | New dev ramp-up time         |

---

## 13. Future Enhancements (Phase 2+)

### 13.1 Visual Regression Testing

Integration with Chromatic for automated visual testing:

```bash
# Future addition
pnpm add -D chromatic
npx chromatic --project-token=xxx
```

### 13.2 Interaction Testing

Add `@storybook/addon-interactions` for testing user flows:

```typescript
export const SubmitForm: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Email'), 'test@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(canvas.getByText('Success')).toBeInTheDocument();
  },
};
```

### 13.3 Figma Integration

Connect Storybook stories to Figma components for design sync.

---

## Appendix A: File Structure

```
apps/storybook/
├── .storybook/
│   ├── main.ts                    # Main configuration
│   ├── preview.tsx                # Global decorators & parameters
│   └── manager.ts                 # UI customization
├── stories/
│   ├── Introduction.mdx           # Welcome page
│   ├── components/
│   │   ├── Button.stories.tsx
│   │   ├── Card.stories.tsx
│   │   ├── Input.stories.tsx
│   │   └── ... (48 total)
│   ├── hooks/
│   │   ├── useDebounce.mdx
│   │   └── ...
│   └── tokens/
│       ├── Colors.mdx
│       ├── Typography.mdx
│       └── Spacing.mdx
├── package.json
├── tsconfig.json
└── vite.config.ts (optional)
```

---

## Appendix B: Commands Reference

| Command                                    | Description                            |
| ------------------------------------------ | -------------------------------------- |
| `pnpm dev:storybook`                       | Start Storybook dev server (port 6006) |
| `pnpm build:storybook`                     | Build static Storybook                 |
| `pnpm --filter @bestaff/storybook preview` | Preview built Storybook                |

---

## Approval

**Awaiting approval before implementation.**

| Role             | Name       | Status      | Date |
| ---------------- | ---------- | ----------- | ---- |
| Engineering Lead | Quang Pham | ✅ Approved |      |
| Design Lead      | Steve      | ✅ Approved |      |
| Tech Lead        | Quang Pham | ✅ Approved |      |

---

**Document Version:** 1.0.0  
**Created:** January 23, 2026  
**Status:** Awaiting Approval
