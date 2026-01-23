import { defineConfig } from 'vitest/config';

const COVERAGE_THRESHOLDS = {
  lines: 88,
  functions: 88,
  branches: 88,
  statements: 88,
};

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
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
});
