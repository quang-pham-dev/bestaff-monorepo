import {
  getReactAliases,
  reactConfig,
  reactDedupe,
} from '@bestaff/vitest-config/react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, mergeConfig } from 'vitest/config';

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

export default mergeConfig(
  reactConfig,
  defineConfig({
    resolve: {
      dedupe: reactDedupe,
      alias: getReactAliases(rootDir),
    },
    test: {
      environmentOptions: {
        url: 'http://localhost',
      },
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
  }),
);
