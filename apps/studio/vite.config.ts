import { defineConfig } from 'vitest/config';

// Relative base: the app is served from a GitHub Pages sub-path (https://<user>.github.io/<repo>/studio/).
export default defineConfig({
  base: './',
  build: { outDir: 'dist', target: 'es2022' },
  test: { environment: 'node' },
});
