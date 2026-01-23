import { defineConfig } from 'vitest/config';

const COVERAGE_THRESHOLDS = {
  lines: 80,
  functions: 80,
  branches: 80,
  statements: 80,
};

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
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
});
