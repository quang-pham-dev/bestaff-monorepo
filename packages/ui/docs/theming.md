# Theming Guide

`@bestaff/ui` uses CSS custom properties (CSS variables) for theming, making it easy to customize colors and other design tokens.

## Color System

### OKLCH Color Space

The design system uses the OKLCH color space for better color interpolation and perceptual uniformity:

```css
--primary: oklch(0.205 0 0);
/*         ↑     ↑   ↑ ↑
           |     |   | hue (0-360)
           |     |   chroma (0-0.4+)
           |     lightness (0-1)
           oklch function
*/
```

**Benefits of OKLCH:**

- Consistent perceived lightness across hues
- Smooth gradients without muddy colors
- Better accessibility contrast calculations

### Theme Variables

All theme variables are defined in `src/styles/globals.css`:

#### Light Mode

```css
:root {
  /* Background & Foreground */
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);

  /* Card */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);

  /* Popover */
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);

  /* Primary */
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);

  /* Secondary */
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);

  /* Muted */
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);

  /* Accent */
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);

  /* Destructive */
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);

  /* Border & Input */
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);

  /* Chart Colors */
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);

  /* Radius */
  --radius: 0.625rem;

  /* Sidebar */
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}
```

#### Dark Mode

```css
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}
```

## Customizing the Theme

### Override Variables

Create a custom CSS file to override variables:

```css
/* custom-theme.css */
:root {
  /* Custom blue primary */
  --primary: oklch(0.6 0.2 250);
  --primary-foreground: oklch(1 0 0);

  /* Rounded corners */
  --radius: 0.75rem;

  /* Custom accent */
  --accent: oklch(0.9 0.1 200);
}

.dark {
  --primary: oklch(0.7 0.2 250);
}
```

### Brand Colors Example

#### Blue Theme

```css
:root {
  --primary: oklch(0.55 0.2 250);
  --primary-foreground: oklch(0.98 0 0);
  --ring: oklch(0.55 0.2 250);
}

.dark {
  --primary: oklch(0.65 0.22 250);
  --primary-foreground: oklch(0.1 0 0);
}
```

#### Green Theme

```css
:root {
  --primary: oklch(0.55 0.18 145);
  --primary-foreground: oklch(0.98 0 0);
  --ring: oklch(0.55 0.18 145);
}

.dark {
  --primary: oklch(0.65 0.2 145);
  --primary-foreground: oklch(0.1 0 0);
}
```

#### Purple Theme

```css
:root {
  --primary: oklch(0.55 0.22 300);
  --primary-foreground: oklch(0.98 0 0);
  --ring: oklch(0.55 0.22 300);
}

.dark {
  --primary: oklch(0.65 0.24 300);
  --primary-foreground: oklch(0.1 0 0);
}
```

## Programmatic Theme Switching

### Using useTheme Hook

```tsx
import { useTheme } from '@bestaff/ui/hooks';

function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme, themes } = useTheme();

  return (
    <div>
      <p>Current: {theme}</p>
      <p>Resolved: {resolvedTheme}</p>

      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        {themes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}
```

### ThemeProvider Options

```tsx
<ThemeProvider
  attribute="class" // Apply theme as class on html element
  defaultTheme="system" // Default theme: 'light', 'dark', 'system'
  enableSystem // Enable system theme detection
  disableTransitionOnChange // Disable CSS transitions during theme change
  storageKey="theme" // localStorage key for persistence
  themes={['light', 'dark']} // Available themes
>
  {children}
</ThemeProvider>
```

## Border Radius

The `--radius` variable controls corner rounding:

```css
:root {
  --radius: 0.625rem; /* 10px - default */
}
```

Components use calculated values:

```css
--radius-sm: calc(var(--radius) - 4px); /* 6px */
--radius-md: calc(var(--radius) - 2px); /* 8px */
--radius-lg: var(--radius); /* 10px */
--radius-xl: calc(var(--radius) + 4px); /* 14px */
```

### Radius Presets

```css
/* Sharp corners */
:root {
  --radius: 0.25rem;
}

/* Soft corners (default) */
:root {
  --radius: 0.625rem;
}

/* Rounded corners */
:root {
  --radius: 1rem;
}

/* Pill/Capsule */
:root {
  --radius: 9999px;
}
```

## Typography

Typography uses system fonts by default. Customize with CSS:

```css
body {
  font-family: 'Inter', system-ui, sans-serif;
}
```

### Recommended Fonts

1. **Inter** - Clean, modern sans-serif
2. **Outfit** - Geometric, professional
3. **Roboto** - Material Design standard
4. **Plus Jakarta Sans** - Contemporary, friendly

```html
<!-- Add to your HTML head -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

## Tailwind Integration

The design system exports colors to Tailwind:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* ... */
}
```

Use in components:

```tsx
<div className="bg-background text-foreground">
  <button className="bg-primary text-primary-foreground">Click me</button>
</div>
```

## Best Practices

1. **Use semantic tokens** - Use `--primary`, `--destructive`, etc. instead of raw colors
2. **Test both modes** - Always verify components in light and dark mode
3. **Maintain contrast** - Ensure WCAG AA contrast ratios (4.5:1 for text)
4. **Be consistent** - Use the same color tokens throughout your app
5. **Don't hardcode** - Avoid inline colors; use CSS variables
