import { mergeConfig } from 'vitest/config';
import { baseConfig } from 'vitest.base.config';

export default mergeConfig(baseConfig, {
  test: {
    include: ['src/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.spec.ts', 'src/main.ts'],
    },
  },
});
