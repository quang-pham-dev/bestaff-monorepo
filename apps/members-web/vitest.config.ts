import { reactConfig } from '@bestaff/vitest-config/react';
import { defineConfig, mergeConfig } from 'vitest/config';

const COVERAGE_THRESHOLDS = {
  lines: 0,
  functions: 0,
  branches: 0,
  statements: 0,
};

export default mergeConfig(
  reactConfig,
  defineConfig({
    test: {
      setupFiles: ['./tests/vitest.setup.ts'],
      include: [
        'app/**/*.{test,spec}.{ts,tsx}',
        'src/**/*.{test,spec}.{ts,tsx}',
        'tests/**/*.{test,spec}.{ts,tsx}',
      ],
      exclude: ['node_modules/', '.next/', 'dist/'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html', 'lcov'],
        all: false,
        include: ['app/**/*.{ts,tsx}', 'src/**/*.{ts,tsx}'],
        exclude: [
          'app/**/*.{test,spec}.{ts,tsx}',
          'src/**/*.{test,spec}.{ts,tsx}',
          'test/**',
          'tests/**',
          '**/*.d.ts',
          '.next/**',
          'dist/**',
          // Exclude Next.js entry files that can't be properly tested
          'app/layout.tsx',
          'app/page.tsx',
          'app/globals.css',
          'app/page.module.css',
        ],
        thresholds: COVERAGE_THRESHOLDS,
      },
    },
  }),
);
