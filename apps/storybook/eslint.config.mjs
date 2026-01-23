import { storybookConfig } from '@bestaff/eslint-config/storybook';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...storybookConfig,
  {
    rules: {
      // @storybook/react is the correct import for types in react-vite projects
      'storybook/no-renderer-packages': 'off',
    },
  },
  {
    // Ignore MDX files - they're handled by Storybook, not ESLint
    ignores: ['**/*.mdx'],
  },
];
