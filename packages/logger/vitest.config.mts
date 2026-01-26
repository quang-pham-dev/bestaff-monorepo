import { nodeConfig } from '@bestaff/vitest-config/node';
import { defineConfig, mergeConfig } from 'vitest/config';

const COVERAGE_THRESHOLDS = {
  lines: 80,
  functions: 80,
  branches: 80,
  statements: 80,
};

export default mergeConfig(
  nodeConfig,
  defineConfig({
    test: {
      setupFiles: ['./tests/vitest.setup.mts'],
      include: ['src/**/*.test.{ts,tsx}'],
      exclude: ['node_modules/', 'dist/'],
      poolOptions: {
        threads: {
          singleThread: true,
        },
      },
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html', 'lcov'],
        all: true,
        include: ['src/**/*.ts'],
        exclude: [
          'src/**/*.test.ts',
          'src/types.ts',
          'src/index.ts',
          'src/tests/**',
          '**/*.d.ts',
          'dist/**',
        ],
        thresholds: COVERAGE_THRESHOLDS,
      },
    },
  }),
);
