import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

const rootDir = path.resolve(
  fileURLToPath(new URL('.', import.meta.url)),
  '../..',
);

const COVERAGE_THRESHOLDS = {
  lines: 80,
  functions: 80,
  branches: 80,
  statements: 80,
};

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    dedupe: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
    ],
    alias: {
      // Ensure all React imports resolve to the same instance
      react: path.join(rootDir, 'node_modules/react'),
      'react-dom': path.join(rootDir, 'node_modules/react-dom'),
      'react-dom/client': path.join(rootDir, 'node_modules/react-dom/client'),
      'react/jsx-runtime': path.join(rootDir, 'node_modules/react/jsx-runtime'),
      'react/jsx-dev-runtime': path.join(
        rootDir,
        'node_modules/react/jsx-dev-runtime',
      ),
    },
  },
  test: {
    environment: 'jsdom',
    environmentOptions: {
      url: 'http://localhost',
    },
    globals: true,
    setupFiles: ['./tests/vitest.setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules/', 'dist/'],
    deps: {
      optimizer: {
        web: {
          include: ['react', 'react-dom', '@testing-library/react'],
        },
      },
    },
    server: {
      deps: {
        inline: ['@testing-library/react'],
      },
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      all: true,
      include: ['src/hooks/**/*.{ts,tsx}', 'src/lib/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/tests/**',
        'src/components/**',
        '**/*.d.ts',
        'dist/**',
      ],
      thresholds: COVERAGE_THRESHOLDS,
    },
  },
});
