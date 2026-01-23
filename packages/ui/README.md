<p align="center">
  <h1 align="center">@bestaff/ui</h1>
  <p align="center">
    A modern, accessible UI component library for React applications
  </p>
</p>

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript"></a>
  <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-19.2-61DAFB" alt="React"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC" alt="Tailwind CSS"></a>
  <a href="https://www.radix-ui.com/"><img src="https://img.shields.io/badge/Radix_UI-Primitives-161618" alt="Radix UI"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#components">Components</a> •
  <a href="#hooks">Hooks</a> •
  <a href="#theming">Theming</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## ✨ Features

- 🎨 **49+ Components** - Comprehensive set of accessible UI components
- 🪝 **11 Custom Hooks** - Reusable React hooks for common patterns
- 🌙 **Dark Mode** - Built-in theme switching with `next-themes`
- ♿ **Accessible** - Built on Radix UI primitives for WCAG compliance
- 📦 **Tree-shakeable** - Import only what you need
- 🎯 **TypeScript First** - Full type definitions included
- 🎨 **Tailwind CSS** - Easily customizable with utility classes
- ⚡ **Optimized** - ESM output with code splitting

---

## 📦 Installation

```bash
# Using pnpm (recommended)
pnpm add @bestaff/ui

# Using npm
npm install @bestaff/ui

# Using yarn
yarn add @bestaff/ui
```

### Peer Dependencies

Make sure you have the following peer dependencies installed:

```bash
pnpm add react react-dom
```

---

## 🚀 Quick Start

### 1. Set up your Tailwind CSS

Add the UI library's styles to your Tailwind configuration:

```css
/* globals.css */
@import '@bestaff/ui/styles/globals.css';

/* Or import the variables directly */
@import 'tailwindcss';
```

### 2. Wrap your app with ThemeProvider

```tsx
// app/layout.tsx (Next.js) or main.tsx (Vite)
import { ThemeProvider } from '@bestaff/ui/components/theme-provider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### 3. Import and use components

```tsx
import { Button } from '@bestaff/ui/components/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@bestaff/ui/components/card';

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="default">Get Started</Button>
      </CardContent>
    </Card>
  );
}
```

---

## 🧩 Components

### Layout & Structure

| Component     | Description                                        |
| ------------- | -------------------------------------------------- |
| `Accordion`   | Expandable content sections                        |
| `AspectRatio` | Maintain consistent aspect ratios                  |
| `Card`        | Container for content with header, content, footer |
| `Collapsible` | Show/hide content with animation                   |
| `Resizable`   | Resizable panel layouts                            |
| `ScrollArea`  | Custom scrollbar styling                           |
| `Separator`   | Visual divider                                     |
| `Skeleton`    | Loading placeholder                                |
| `Table`       | Data tables with proper semantics                  |
| `Tabs`        | Tabbed navigation                                  |

### Form Controls

| Component     | Description                            |
| ------------- | -------------------------------------- |
| `Button`      | Clickable button with variants         |
| `Checkbox`    | Checkbox input                         |
| `Form`        | Form with validation (react-hook-form) |
| `Input`       | Text input field                       |
| `InputOTP`    | One-time password input                |
| `Label`       | Form label                             |
| `RadioGroup`  | Radio button group                     |
| `Select`      | Dropdown select                        |
| `Slider`      | Range slider                           |
| `Switch`      | Toggle switch                          |
| `Textarea`    | Multi-line text input                  |
| `Toggle`      | Toggle button                          |
| `ToggleGroup` | Group of toggle buttons                |

### Navigation

| Component        | Description              |
| ---------------- | ------------------------ |
| `Breadcrumb`     | Breadcrumb navigation    |
| `Menubar`        | Horizontal menu bar      |
| `NavigationMenu` | Complex navigation menus |
| `Pagination`     | Page navigation          |
| `Sidebar`        | Sidebar navigation       |

### Overlays & Dialogs

| Component      | Description              |
| -------------- | ------------------------ |
| `AlertDialog`  | Confirmation dialogs     |
| `Command`      | Command palette (cmdk)   |
| `ContextMenu`  | Right-click context menu |
| `Dialog`       | Modal dialog             |
| `Drawer`       | Slide-out drawer (vaul)  |
| `DropdownMenu` | Dropdown menu            |
| `HoverCard`    | Card on hover            |
| `Popover`      | Floating content         |
| `Sheet`        | Side sheet overlay       |
| `Tooltip`      | Hover tooltips           |

### Feedback

| Component  | Description         |
| ---------- | ------------------- |
| `Alert`    | Alert messages      |
| `Badge`    | Status badges       |
| `Progress` | Progress bar        |
| `Sonner`   | Toast notifications |

### Data Display

| Component  | Description               |
| ---------- | ------------------------- |
| `Avatar`   | User avatar               |
| `Calendar` | Date picker calendar      |
| `Carousel` | Image/content carousel    |
| `Chart`    | Charts (recharts wrapper) |

### Theme

| Component       | Description            |
| --------------- | ---------------------- |
| `ThemeProvider` | Theme context provider |
| `ThemeToggle`   | Dark/light mode toggle |

---

## 🪝 Hooks

### Theme & Responsive

```tsx
import { useIsMobile, useMediaQuery, useTheme } from '@bestaff/ui/hooks';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  const isMobile = useIsMobile();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Is mobile: {isMobile ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

### Breakpoint Hooks

```tsx
import {
  useBreakpoint2xl,
  useBreakpointLg,
  useBreakpointMd,
  useBreakpointSm,
  useBreakpointXl,
} from '@bestaff/ui/hooks';

function ResponsiveComponent() {
  const isSm = useBreakpointSm(); // >= 640px
  const isMd = useBreakpointMd(); // >= 768px
  const isLg = useBreakpointLg(); // >= 1024px
  const isXl = useBreakpointXl(); // >= 1280px
  const is2xl = useBreakpoint2xl(); // >= 1536px

  return (
    <div className={isLg ? 'grid-cols-3' : 'grid-cols-1'}>
      {/* Responsive content */}
    </div>
  );
}
```

### State Management

```tsx
import { useDebounce, useLocalStorage } from '@bestaff/ui/hooks';

function SearchComponent() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  useEffect(() => {
    // Fetch results only when debounced value changes
    fetchResults(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <Input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

### DOM Utilities

```tsx
import {
  useClickOutside,
  useIntersectionObserver,
  useScrollLock,
} from '@bestaff/ui/hooks';

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useClickOutside(() => setIsOpen(false));

  // Lock scroll when modal is open
  useScrollLock(isOpen);

  // Lazy load content when visible
  const { ref: observerRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.5,
    triggerOnce: true,
  });

  return (
    <div ref={ref}>
      {isOpen && <DropdownContent />}
      <div ref={observerRef}>{isIntersecting && <LazyContent />}</div>
    </div>
  );
}
```

### Utilities

```tsx
import {
  useCopyToClipboard,
  useKeyboardShortcut,
  useMounted,
} from '@bestaff/ui/hooks';

function CodeBlock({ code }: { code: string }) {
  const [copiedText, copy] = useCopyToClipboard();
  const isMounted = useMounted();

  // Cmd/Ctrl + K to open search
  useKeyboardShortcut({
    key: 'k',
    modifiers: ['metaKey'],
    onKeyDown: () => openSearch(),
  });

  // Escape to close
  useKeyboardShortcut({
    key: 'Escape',
    onKeyDown: () => closeModal(),
    enabled: isModalOpen,
  });

  if (!isMounted) {
    return <Skeleton className="h-20" />;
  }

  return (
    <div>
      <pre>{code}</pre>
      <Button onClick={() => copy(code)}>
        {copiedText ? 'Copied!' : 'Copy'}
      </Button>
    </div>
  );
}
```

### All Available Hooks

| Hook                           | Description                         |
| ------------------------------ | ----------------------------------- |
| `useTheme`                     | Theme management (from next-themes) |
| `useIsMobile`                  | Detect mobile devices (< 768px)     |
| `useMediaQuery`                | CSS media query matching            |
| `useBreakpointSm/Md/Lg/Xl/2xl` | Tailwind breakpoint hooks           |
| `useDebounce`                  | Debounce values                     |
| `useLocalStorage`              | Sync state with localStorage        |
| `useClickOutside`              | Detect clicks outside element       |
| `useScrollLock`                | Lock body scroll                    |
| `useIntersectionObserver`      | Viewport intersection detection     |
| `useCopyToClipboard`           | Copy to clipboard                   |
| `useMounted`                   | Detect client-side mounting         |
| `useKeyboardShortcut`          | Keyboard shortcuts                  |
| `usePlatformModifier`          | Platform-aware modifier key         |

---

## 🎨 Theming

### CSS Variables

The design system uses CSS custom properties for theming. All colors are defined using the OKLCH color space for better color interpolation:

```css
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
  --primary: oklch(0.985 0 0);
  /* ... */
}
```

### Customizing Theme

Override variables in your CSS:

```css
:root {
  --primary: oklch(0.6 0.2 250); /* Custom blue primary */
  --radius: 0.5rem; /* Sharper corners */
}
```

### Using Theme in Components

```tsx
import { ThemeToggle } from '@bestaff/ui/components/theme-toggle';
import { useTheme } from '@bestaff/ui/hooks';

function Header() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <header className="flex items-center justify-between">
      <h1>My App</h1>

      {/* Ready-to-use toggle */}
      <ThemeToggle />

      {/* Or custom implementation */}
      <Button
        variant="ghost"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        {resolvedTheme === 'dark' ? '🌙' : '☀️'}
      </Button>
    </header>
  );
}
```

---

## 📁 Import Patterns

### Barrel Imports (Development)

```tsx
// Import all components
import { Button, Card, Dialog } from '@bestaff/ui/components';
// Import all hooks
import { useDebounce, useTheme } from '@bestaff/ui/hooks';
```

### Direct Imports (Production - Recommended)

For better tree-shaking and smaller bundles:

```tsx
// Direct component imports
import { Button } from '@bestaff/ui/components/button';
import { Card, CardContent, CardHeader } from '@bestaff/ui/components/card';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@bestaff/ui/components/dialog';
import { useDebounce } from '@bestaff/ui/hooks/use-debounce';
// Direct hook imports
import { useTheme } from '@bestaff/ui/hooks/use-theme';
```

### Utility Functions

```tsx
import { cn } from '@bestaff/ui/lib/utils';

function MyComponent({ className }: { className?: string }) {
  return <div className={cn('base-styles', className)}>Content</div>;
}
```

---

## 🔧 TypeScript Support

All components and hooks are fully typed. TypeScript definitions are included in the package:

```tsx
import type { ButtonProps } from '@bestaff/ui/components/button';
import type { UseThemeProps } from '@bestaff/ui/hooks/use-theme';

const buttonProps: ButtonProps = {
  variant: 'default',
  size: 'lg',
  asChild: false,
};
```

---

## 📚 Component Variants

### Button Variants

```tsx
<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔔</Button>
```

### Badge Variants

```tsx
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
```

### Alert Variants

```tsx
<Alert variant="default">
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the cli.
  </AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Your session has expired. Please log in again.
  </AlertDescription>
</Alert>
```

---

## 🏗️ Architecture

```
packages/ui/
├── src/
│   ├── components/     # UI components
│   │   ├── index.ts    # Barrel export
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── hooks/          # Custom React hooks
│   │   ├── index.ts    # Barrel export
│   │   ├── use-theme.ts
│   │   ├── use-debounce.ts
│   │   └── ...
│   ├── lib/            # Utility functions
│   │   └── utils.ts    # cn() helper
│   ├── styles/         # CSS files
│   │   └── globals.css # Design tokens
│   └── index.ts        # Main entry point
├── dist/               # Built output
├── components.json     # shadcn/ui config
├── tsup.config.ts      # Build config
└── package.json
```

---

## 🤝 Contributing

### Adding New Components

1. Create the component file in `src/components/`:

```tsx
// src/components/my-component.tsx
'use client';

import { cn } from '@bestaff/ui/lib/utils';
import * as React from 'react';

interface MyComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary';
}

function MyComponent({
  className,
  variant = 'default',
  ...props
}: MyComponentProps) {
  return (
    <div
      className={cn(
        'base-styles',
        variant === 'secondary' && 'secondary-styles',
        className,
      )}
      {...props}
    />
  );
}

export { MyComponent };
export type { MyComponentProps };
```

2. Export from `src/components/index.ts`:

```tsx
export * from './my-component';
```

3. Add entry to `tsup.config.ts`:

```tsx
entry: {
  // ...
  "components/my-component": "src/components/my-component.tsx",
}
```

4. Build and test:

```bash
pnpm --filter @bestaff/ui build
pnpm --filter @bestaff/ui check-types
pnpm --filter @bestaff/ui lint
pnpm --filter @bestaff/ui test
pnpm --filter @bestaff/ui test:coverage
```

### Adding New Hooks

1. Create hook file with `use-` prefix in `src/hooks/`
2. Export from `src/hooks/index.ts`
3. Add entry to `tsup.config.ts`
4. Build and test (including coverage)

---

## Testing

Unit tests use Vitest. Coverage is enforced for logic-only modules (`src/hooks` and
`src/lib`). UI components are intentionally excluded from coverage thresholds.

```bash
pnpm --filter @bestaff/ui test
pnpm --filter @bestaff/ui test:coverage
```

## 📄 License

MIT © Bestaff Team

---

## 🙏 Credits

Built with:

- [Radix UI](https://radix-ui.com) - Unstyled, accessible components
- [shadcn/ui](https://ui.shadcn.com) - Design patterns and conventions
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme management
- [Lucide](https://lucide.dev) - Beautiful icons
