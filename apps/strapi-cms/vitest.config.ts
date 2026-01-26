import { nodeConfig } from '@bestaff/vitest-config/node';
import { defineConfig, mergeConfig } from 'vitest/config';

const COVERAGE_THRESHOLDS = {
  lines: 0,
  functions: 0,
  branches: 0,
  statements: 0,
};

export default mergeConfig(
  nodeConfig,
  defineConfig({
    test: {
      include: ['src/**/*.{test,spec}.{ts,tsx,js,jsx}'],
      exclude: ['node_modules/', 'dist/', 'build/', '.tmp/'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html', 'lcov'],
        all: true,
        include: ['src/**/*.{ts,tsx,js,jsx}'],
        exclude: [
          'src/**/*.{test,spec}.{ts,tsx,js,jsx}',
          'src/tests/**',
          'src/admin/**',
          'src/plugins/**',
          '**/*.d.ts',
          'dist/**',
          'build/**',
          '.tmp/**',
        ],
        thresholds: COVERAGE_THRESHOLDS,
      },
    },
  }),
);
