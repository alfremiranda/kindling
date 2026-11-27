import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderCss, defaultSources } from './index.js';

// process.cwd() is this package's root (packages/theme) under vitest.
const repo = resolve(process.cwd(), '../..');
const config = JSON.parse(readFileSync(resolve(repo, 'kindling.config.json'), 'utf8')) as { prefix: string; name: string; scope?: string };
const built = readFileSync(resolve(repo, 'packages/tokens/dist/tokens.css'), 'utf8');

describe('renderCss of the default sources', () => {
  const out = renderCss(defaultSources, { prefix: config.prefix, scope: config.scope, name: config.name });

  it('is byte-identical to packages/tokens/dist/tokens.css', () => {
    if (out !== built) {
      const a = out.split('\n');
      const b = built.split('\n');
      const i = a.findIndex((line, n) => line !== b[n]);
      throw new Error(`differs at line ${i + 1}:\n  engine: ${a[i]}\n  build:  ${b[i]}`);
    }
    expect(out).toBe(built);
  });
});

describe('the default theme', () => {
  it('generates the same tokens.css as the build, through the whole pipeline (ramps, radii, scale, fonts, shadow)', async () => {
    const { generateTheme, toCSS: themeCss } = await import('./index.js');
    const theme = generateTheme();
    expect(theme.findings.failures).toEqual([]);
    expect(theme.notes).toEqual([]);
    expect(themeCss(theme, { prefix: config.prefix, scope: config.scope, name: config.name })).toBe(built);
  });
});
