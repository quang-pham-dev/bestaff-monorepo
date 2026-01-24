#!/usr/bin/env node

/**
 * Coverage Threshold Checker
 *
 * Validates that test coverage meets minimum thresholds.
 * Thresholds can be configured per package or globally.
 */

const fs = require('fs');
const path = require('path');

// Global coverage thresholds
const GLOBAL_THRESHOLDS = {
  statements: 80,
  branches: 75,
  functions: 80,
  lines: 80,
};

// Per-package overrides (if needed)
const PACKAGE_THRESHOLDS = {
  // '@bestaff/ui': {
  //   statements: 90,
  //   branches: 85,
  //   functions: 90,
  //   lines: 90,
  // },
};

/**
 * Find all coverage-summary.json files in the workspace
 */
function findCoverageSummaries(rootDir = process.cwd()) {
  const summaries = [];

  function searchDir(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
      if (item.isDirectory()) {
        if (item.name === 'node_modules' || item.name === '.git') continue;
        if (item.name === 'coverage') {
          const summaryPath = path.join(
            dir,
            item.name,
            'coverage-summary.json',
          );
          if (fs.existsSync(summaryPath)) {
            summaries.push(summaryPath);
          }
        }
        searchDir(path.join(dir, item.name));
      }
    }
  }

  searchDir(rootDir);
  return summaries;
}

/**
 * Check if coverage meets thresholds
 */
function checkCoverage(summaryPath) {
  const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
  const packageName = path.basename(path.dirname(path.dirname(summaryPath)));

  const thresholds = PACKAGE_THRESHOLDS[packageName] || GLOBAL_THRESHOLDS;

  const total = summary.total;
  const results = {
    packageName,
    passed: true,
    failures: [],
  };

  for (const [metric, threshold] of Object.entries(thresholds)) {
    const actual = total[metric]?.pct ?? 0;
    if (actual < threshold) {
      results.passed = false;
      results.failures.push({
        metric,
        threshold,
        actual,
        diff: (actual - threshold).toFixed(2),
      });
    }
  }

  return results;
}

/**
 * Main execution
 */
function main() {
  console.log('🔍 Checking test coverage thresholds...\n');

  const summaries = findCoverageSummaries();

  if (summaries.length === 0) {
    console.error('❌ No coverage reports found!');
    console.error('   Run tests with coverage: pnpm test:coverage');
    process.exit(1);
  }

  console.log(`Found ${summaries.length} coverage report(s)\n`);

  let allPassed = true;
  const results = [];

  for (const summaryPath of summaries) {
    const result = checkCoverage(summaryPath);
    results.push(result);

    if (!result.passed) {
      allPassed = false;
    }
  }

  // Print results
  for (const result of results) {
    if (result.passed) {
      console.log(`✅ ${result.packageName}: Coverage thresholds met`);
    } else {
      console.log(`❌ ${result.packageName}: Coverage below threshold`);
      for (const failure of result.failures) {
        console.log(
          `   ${failure.metric}: ${failure.actual}% (threshold: ${failure.threshold}%, diff: ${failure.diff}%)`,
        );
      }
    }
  }

  console.log('');

  if (allPassed) {
    console.log('✅ All packages meet coverage thresholds!');
    process.exit(0);
  } else {
    console.log('❌ Some packages are below coverage thresholds');
    console.log('\nTo fix:');
    console.log('1. Add more tests to increase coverage');
    console.log('2. Or adjust thresholds in scripts/check-coverage.js');
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

module.exports = { checkCoverage, findCoverageSummaries };
