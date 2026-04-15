import { mergeConfig } from 'vitest/config';
import { baseConfig } from '../../vitest.config.base';

export default mergeConfig(baseConfig, {
  test: {
    include: ['test/integration/**/*.spec.ts'],
    hookTimeout: 360_000, // Containers need time
    testTimeout: 30_000, // Tests should be fast
    globalSetup: 'test/integration/setup/global-setup.ts',
    fileParallelism: true,
  },
  pool: 'forks',
  poolOptions: {
    forks: {
      singleFork: false,
    },
  },
});
