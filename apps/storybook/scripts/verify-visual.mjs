#!/usr/bin/env node
// component-qa layer 3: the visual matrix, zoom and reflow, generic over components.
//
//   node apps/storybook/scripts/verify-visual.mjs <name>
//
// Captures PNGs into packages/core/src/<name>/artifacts/ and checks each one for horizontal overflow. It does not judge
// how anything looks: the agent (or the designer) looks at the images. What it does check is mechanical:
//   - Overview × {light, dark} × {desktop 1440, tablet 834, mobile 390} (the D24 viewports), full page;
//   - Playground at 200 % zoom (a 640 px wide viewport at device scale factor 2: the same CSS width a 200 % zoom leaves
//     on a 1280 px window) and at 320 px (SC 1.4.10 reflow);
//   - no horizontal scroll in any of them, and no running animation under prefers-reduced-motion: reduce.
// Serves the built Storybook itself (run `bun run storybook:build` first), or uses STORYBOOK_URL.
// Exit codes: 0 all clear, 1 an overflow or a running animation, 2 usage or no build / no stories.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStorybook, storybookStatic } from './lib/storybook-server.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const name = process.argv[2];
if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) { console.error('usage: verify-visual.mjs <component-folder-name>'); process.exit(2); }

const DEVICES = { desktop: { width: 1440, height: 900 }, tablet: { width: 834, height: 1194 }, mobile: { width: 390, height: 844 } };
const outDir = resolve(here, `../../../packages/core/src/${name}/artifacts`);
let index;
try { index = JSON.parse(readFileSync(resolve(storybookStatic, 'index.json'), 'utf8')).entries; } catch { console.error('storybook-static/index.json is missing: run `bun run storybook:build` first'); process.exit(2); }
const mine = Object.values(index).filter((e) => e.type === 'story' && String(e.importPath).includes(`/${name}/${name}.stories`));
const overview = mine.find((e) => e.name === 'Overview')?.id;
const playground = mine.find((e) => e.name === 'Playground')?.id;
if (!overview || !playground) { console.error(`no Overview and Playground stories for "${name}" in the built Storybook`); process.exit(2); }
mkdirSync(outDir, { recursive: true });

const server = await serveStorybook();
const browser = await chromium.launch();
const results = [];
try {
  const capture = async ({ label, id, theme = 'light', device = 'desktop', viewport, scale = 1, reduced = false }) => {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: scale, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    await page.goto(`${server.url}/iframe.html?viewMode=story&id=${id}&globals=theme:${theme};device:${device}`);
    await page.waitForSelector('#storybook-root > *', { timeout: 15000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const m = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      running: document.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName ?? a.constructor.name),
    }));
    const file = `visual-${label}.png`;
    await page.screenshot({ path: resolve(outDir, file), fullPage: true });
    await ctx.close();
    results.push({ label, file, viewport: `${viewport.width}x${viewport.height}@${scale}x`, overflowPx: Math.max(0, m.overflowX), runningAnimations: m.running, ok: m.overflowX <= 0 && (!reduced || m.running.length === 0) });
  };
  for (const theme of ['light', 'dark']) for (const [device, viewport] of Object.entries(DEVICES)) await capture({ label: `overview-${theme}-${device}`, id: overview, theme, device, viewport });
  await capture({ label: 'playground-zoom200', id: playground, device: 'desktop', viewport: { width: 640, height: 450 }, scale: 2 });
  await capture({ label: 'playground-320', id: playground, device: 'mobile', viewport: { width: 320, height: 640 } });
  await capture({ label: 'overview-reduced-motion', id: overview, device: 'desktop', viewport: DEVICES.desktop, reduced: true });
} finally {
  await browser.close();
  await server.stop();
}
writeFileSync(resolve(outDir, 'visual-summary.json'), JSON.stringify({ component: name, capturedAt: new Date().toISOString(), results }, null, 2) + '\n');
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.label.padEnd(28)} ${r.viewport.padEnd(14)} overflow ${r.overflowPx}px${r.runningAnimations.length ? `  running: ${r.runningAnimations.join(',')}` : ''}  → ${r.file}`);
const failed = results.filter((r) => !r.ok);
console.log(`\nvisual: ${results.length - failed.length}/${results.length} clear; ${results.length} images in ${outDir.replace(resolve(here, '../../..') + '/', '')}`);
console.log('Look at every image: this script checks overflow and animation only, not how it looks.');
process.exit(failed.length ? 1 : 0);
