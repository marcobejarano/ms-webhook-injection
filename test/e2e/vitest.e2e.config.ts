import { mergeConfig } from 'vitest/config';
import { baseConfig } from '../../vitest.config.base';

export default mergeConfig(baseConfig, {
  test: {
    include: ['test/e2e/**/*.spec.ts'],
    hookTimeout: 240_000, // Containers need time
    testTimeout: 30_000, // Tests should be fast
  },
  pool: 'forks',
  poolOptions: {
    forks: {
      singleFork: true,
    },
  },
});
