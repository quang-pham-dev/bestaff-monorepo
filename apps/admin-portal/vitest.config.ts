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
  lines: 0,
  functions: 0,
  branches: 0,
  statements: 0,
};

export default mergeConfig(
  reactConfig,
  defineConfig({
    resolve: {
      dedupe: reactDedupe,
      alias: getReactAliases(rootDir),
    },
    test: {
      setupFiles: ['./src/tests/vitest.setup.ts'],
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      deps: {
        optimizer: {
          web: {
            include: [
              'react',
              'react-dom',
              '@testing-library/react',
              'lucide-react',
            ],
          },
        },
      },
      server: {
        deps: {
          inline: ['@testing-library/react', 'lucide-react'],
        },
      },
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html', 'lcov'],
        all: true,
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          'src/**/*.{test,spec}.{ts,tsx}',
          'src/tests/**',
          'src/routeTree.gen.ts',
          'src/components/**',
          '**/*.d.ts',
          'dist/**',
        ],
        thresholds: COVERAGE_THRESHOLDS,
      },
    },
  }),
);
