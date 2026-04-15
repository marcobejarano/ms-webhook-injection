import { defineConfig } from 'vitest/config';
import swc from 'unplugin-swc';

export const baseConfig = defineConfig({
  resolve: {
    tsconfigPaths: true, // Replaces vite-tsconfig-paths plugin
  },
  plugins: [
    swc.vite({
      module: { type: 'es6' },
      jsc: {
        parser: { syntax: 'typescript', decorators: true },
        transform: { legacyDecorator: true, decoratorMetadata: true },
      },
    }),
  ],
  test: {
    globals: true,
    environment: 'node',
  },
});
