# Getting Started with @bestaff/ui

This guide will help you get up and running with the `@bestaff/ui` design system in your React application.

## Prerequisites

Before you begin, make sure you have:

- **Node.js** 18.x or later
- **pnpm** 8.x or later (recommended) or npm/yarn
- A React 18.x or 19.x project

## Installation

### Step 1: Install the package

```bash
# In your monorepo (recommended)
pnpm add @bestaff/ui

# Or with npm
npm install @bestaff/ui

# Or with yarn
yarn add @bestaff/ui
```

### Step 2: Set up Tailwind CSS

The design system is built with Tailwind CSS 4.x. Import the base styles in your main CSS file:

```css
/* app/globals.css or src/index.css */
@import '@bestaff/ui/styles/globals.css';
```

Or if you want to customize the theme, copy the CSS variables:

```css
@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ... see globals.css for full list */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ... */
}
```

### Step 3: Configure ThemeProvider

Wrap your application with `ThemeProvider` to enable dark mode support:

#### Next.js App Router

```tsx
// app/layout.tsx
import { ThemeProvider } from '@bestaff/ui/components/theme-provider';
import '@bestaff/ui/styles/globals.css';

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

#### Vite / Create React App

```tsx
// src/main.tsx
import App from './App';
import { ThemeProvider } from '@bestaff/ui/components/theme-provider';
import '@bestaff/ui/styles/globals.css';
import React from 'react';
import ReactDOM from 'react-dom/client';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
```

## Basic Usage

### Importing Components

There are two ways to import components:

#### Barrel Import (Convenient)

```tsx
import { Button, Card, Dialog } from '@bestaff/ui/components';
```

#### Direct Import (Better Tree-shaking)

```tsx
import { Button } from '@bestaff/ui/components/button';
import { Card, CardContent, CardHeader } from '@bestaff/ui/components/card';
```

### Example: Building a Card

```tsx
import { Button } from '@bestaff/ui/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@bestaff/ui/components/card';
import { Input } from '@bestaff/ui/components/input';
import { Label } from '@bestaff/ui/components/label';

export function LoginCard() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" />
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Sign In</Button>
      </CardFooter>
    </Card>
  );
}
```

### Example: Using Hooks

```tsx
import { Input } from '@bestaff/ui/components/input';
import { ThemeToggle } from '@bestaff/ui/components/theme-toggle';
import { useDebounce, useIsMobile, useTheme } from '@bestaff/ui/hooks';

export function SearchHeader() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const isMobile = useIsMobile();
  const { theme } = useTheme();

  useEffect(() => {
    if (debouncedQuery) {
      performSearch(debouncedQuery);
    }
  }, [debouncedQuery]);

  return (
    <header className="flex items-center gap-4 p-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={isMobile ? 'Search...' : 'Search for anything...'}
        className="flex-1"
      />
      <ThemeToggle />
    </header>
  );
}
```

## TypeScript Support

All components and hooks are fully typed. Import types as needed:

```tsx
import type { ButtonProps } from '@bestaff/ui/components/button';
import type { CardProps } from '@bestaff/ui/components/card';

interface MyButtonProps extends ButtonProps {
  isLoading?: boolean;
}
```

## Using the `cn` Utility

The `cn` function combines class names intelligently with Tailwind merge:

```tsx
import { cn } from '@bestaff/ui/lib/utils';

interface Props {
  className?: string;
  isActive?: boolean;
}

export function MyComponent({ className, isActive }: Props) {
  return (
    <div
      className={cn(
        'rounded-lg border p-4',
        isActive && 'bg-primary text-primary-foreground',
        className,
      )}
    >
      Content
    </div>
  );
}
```

## Next Steps

- [Components Reference](./components.md) - Detailed documentation for each component
- [Hooks Reference](./hooks.md) - Complete hooks API documentation
- [Theming Guide](./theming.md) - Customize colors, typography, and more
- [Accessibility](./accessibility.md) - Accessibility features and best practices
