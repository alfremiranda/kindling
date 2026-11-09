import { defineConfig } from 'vitest/config';
// happy-dom is the browser here, so resolve @lit/react's browser build: its Node build skips applying props to the element.
export default defineConfig({
  resolve: { conditions: ['browser', 'development', 'import', 'module', 'default'] },
  test: { environment: 'happy-dom', include: ['src/**/*.test.{ts,tsx}'], server: { deps: { inline: ['@lit/react'] } } },
});
