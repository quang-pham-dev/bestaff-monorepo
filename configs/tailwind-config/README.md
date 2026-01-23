# @bestaff/tailwind-config

<div align="center">

Shared Tailwind CSS and PostCSS configurations for the BestAff monorepo.

[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC)](https://tailwindcss.com/)

</div>

---

## 📋 Overview

This package provides a standardized PostCSS and Tailwind v4 configuration for web applications and UI packages within the BestAff monorepo. It ensures that styling is consistent and optimized across the board.

## 📦 Installation

Add the dependency to your package:

```json
{
  "devDependencies": {
    "@bestaff/tailwind-config": "workspace:*"
  }
}
```

## 🛠 Available Files

- **`postcss-config.js`**: Exports the PostCSS configuration using `@tailwindcss/postcss`.
- **`theme.css`**: Defines global CSS variables and theme tokens (e.g., standard color palettes).

## 💻 Usage

### 1. Configure PostCSS

In your package's `postcss.config.js`:

```javascript
export { default } from '@bestaff/tailwind-config/postcss-config';
```

### 2. Import Theme

In your main CSS entry point:

```css
@import '@bestaff/tailwind-config/theme';

/* package specific styles */
```

### 3. Tailwind v4 Integration

Since Tailwind v4 is CSS-first, you can import the configuration directly into your CSS files.

## ⚙️ Configuration Details

The default theme currently includes:

- Primary colors
- Base typography settings (if extended)

## 🤝 Contributing

To modify the design system:

1. Update CSS variables in `theme.css`.
2. Ensure changes follow the established design tokens.
3. Test against existing UI components to prevent regressions.

---

<div align="center">
Part of the @bestaff monorepo
</div>
