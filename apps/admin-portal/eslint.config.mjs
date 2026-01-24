import { config as baseConfig } from '@bestaff/eslint-config/react-internal-library';

export default [
  ...baseConfig,
  {
    ignores: ['prettier.config.js', 'routeTree.gen.ts', 'coverage'],
  },
];
