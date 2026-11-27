import type { StorybookConfig } from '@storybook/web-components-vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const config: StorybookConfig = {
  framework: '@storybook/web-components-vite',
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(ts|tsx)',
    '../../../packages/core/src/**/*.mdx',
    '../../../packages/core/src/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  // Aliases point at TypeScript source so HMR works without `bun run build` in packages (project rule).
  viteFinal: async (cfg) => ({
    ...cfg,
    resolve: {
      ...cfg.resolve,
      alias: {
        ...(cfg.resolve?.alias as object),
        '@kindling-ds/core': resolve(here, '../../../packages/core/src/index.ts'),
        '@kindling-ds/react': resolve(here, '../../../packages/react/src/index.ts'),
        '@kindling-ds/motion/layout': resolve(here, '../../../packages/motion/src/layout.ts'),
        '@kindling-ds/motion': resolve(here, '../../../packages/motion/src/index.ts'),
        '@kindling-ds/docs-kit': resolve(here, '../../../packages/docs-kit/src/index.ts'),
        '@kindling-ds/theme': resolve(here, '../../../packages/theme/src/index.ts'),
      },
      dedupe: [...(cfg.resolve?.dedupe ?? []), '@storybook/addon-docs'],
    },
  }),
  typescript: { check: false },
};
export default config;
