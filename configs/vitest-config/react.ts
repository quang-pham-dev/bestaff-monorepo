import { baseConfig } from './index.js';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig, mergeConfig } from 'vitest/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Assuming the monorepo root is 2 levels up from configs/vitest-config/src/react.ts
// Wait, if it's running from node_modules, this might be different.
// It's better to let the user provide the rootDir if they need specific absolute aliases,
// or use a more robust way to find the monorepo root.
// However, Vitest configs usually run in the context of the project.

export const reactConfig = defineConfig(
  mergeConfig(baseConfig, {
    plugins: [react(), tsconfigPaths()],
    test: {
      environment: 'jsdom',
    },
  }),
);

/**
 * Helper to get React deduplication aliases
 * @param rootDir Absolute path to monorepo root
 */
export const getReactAliases = (rootDir: string) => ({
  react: path.join(rootDir, 'node_modules/react'),
  'react-dom': path.join(rootDir, 'node_modules/react-dom'),
  'react-dom/client': path.join(rootDir, 'node_modules/react-dom/client'),
  'react/jsx-runtime': path.join(rootDir, 'node_modules/react/jsx-runtime'),
  'react/jsx-dev-runtime': path.join(
    rootDir,
    'node_modules/react/jsx-dev-runtime',
  ),
});

export const reactDedupe = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
];
