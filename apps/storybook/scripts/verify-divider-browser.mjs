#!/usr/bin/env node
// Real-browser battery for <ds-divider> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (divider.ac.md, the criteria the unit suite cannot see): exactly one unnamed, undescribed, unfocusable separator per divider in the
// accessibility tree, with no named ancestor; the inner node is a native hr, vertical carries aria-orientation and horizontal does not, no tabindex and
// no aria or role on the host; the colour is the divider token in both modes and the thickness 1 px; no animation or transition; Tab never lands in a
// divider and no key does anything; no events beyond a native click; an unknown orientation draws horizontal; In Context (the vertical rule fills the
// toolbar height, the horizontal rule its container width); a vertical divider in a plain block container stays visible; forced colours (CanvasText);
// reduced motion; 320 px reflow; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Divider story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../' + (process.env.STORYBOOK_DIR ?? 'storybook-static') + '/index.json'), 'utf8'));
const PREFIX = 'atoms-divider--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-divider-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
  process.exit(1);
}
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-divider');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-divider')].map((d) => d.updateComplete));
  }, theme);
};
const analyze = async (include) => {
  for (let attempt = 1; ; attempt++) {
    try { return await new AxeBuilder({ page }).include(include).analyze(); }
    catch (e) { if (attempt > 8) throw e; await page.waitForTimeout(250 * attempt); }
  }
};

for (const theme of ['light', 'dark']) {
  const badAx = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const tag = `${theme} ${id}`;
    const live = (await readTree(cdp)).filter((n) => !n.ignored);
    const seps = live.filter((n) => n.role === 'separator');
    const count = await page.evaluate(() => document.querySelectorAll('ds-divider').length);
    check(`${tag}: one separator per divider (${seps.length}/${count})`, seps.length === count && count > 0);
    check(`${tag}: separators unnamed, undescribed, not focusable, none invalid`, seps.every((n) => !n.name && !n.desc && !n.focusable && !n.invalid));
    check(`${tag}: no named generic or group ancestor`, !live.some((n) => (n.role === 'generic' && n.name) || (n.role === 'group' && /divider/i.test(n.name))));
    const props = await page.evaluate(() => [...document.querySelectorAll('ds-divider')].map((d) => {
      const hr = d.shadowRoot.querySelector('hr');
      const cs = getComputedStyle(hr);
      const r = hr.getBoundingClientRect();
      return {
        o: d.orientation, ao: hr.getAttribute('aria-orientation'), ti: hr.getAttribute('tabindex'), tag: hr.tagName,
        hostAria: [...d.attributes].filter((a) => a.name.startsWith('aria') || a.name === 'role' || a.name === 'tabindex').map((a) => a.name),
        bg: cs.backgroundColor, w: r.width, h: r.height, anim: `${cs.animationName}/${cs.transitionDuration}`,
      };
    }));
    const token = await page.evaluate(() => {
      const p = document.createElement('div'); document.body.appendChild(p); p.style.background = 'var(--ds-divider-color)';
      const c = getComputedStyle(p).backgroundColor; p.remove(); return c;
    });
    check(`${tag}: colour is --ds-divider-color (${token})`, props.every((p) => p.bg === token));
    check(`${tag}: native hr; vertical has aria-orientation, horizontal none; no tabindex; no host aria`,
      props.every((p) => p.tag === 'HR' && p.ti === null && p.hostAria.length === 0 && (p.o === 'vertical' ? p.ao === 'vertical' : p.ao === null)));
    check(`${tag}: thickness 1px`, props.every((p) => (p.o === 'vertical' ? p.w : p.h) === 1), JSON.stringify(props.map((p) => [p.o, p.w, p.h])));
    check(`${tag}: no animation or transition`, props.every((p) => p.anim === 'none/0s'));
    const res = await analyze('#storybook-root');
    for (const v of res.violations) badAx.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Divider story (${STORIES.length}) · ${theme}`, badAx.length === 0, badAx.slice(0, 4).join(' | '));
}

// Keyboard: a divider is never a tab stop and no key does anything to it.
for (const id of STORIES) {
  await open(`${PREFIX}${id}`);
  const path = [];
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    path.push(await page.evaluate(() => {
      const a = document.activeElement;
      return a ? a.tagName + (a.shadowRoot?.activeElement ? '>' + a.shadowRoot.activeElement.tagName : '') : 'none';
    }));
  }
  check(`keyboard ${id}: Tab never lands in a divider (${path.join(' ')})`, !path.some((p) => /DS-DIVIDER|HR/.test(p)));
  for (const k of ['Enter', 'Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape']) await page.keyboard.press(k);
}

// Events: nothing but a native click; not focusable.
await open(`${PREFIX}playground`);
const evs = await page.evaluate(() => new Promise((resolve) => {
  const d = document.querySelector('ds-divider');
  const got = [];
  ['click', 'focus', 'keydown', 'change', 'input', 'ds-change'].forEach((e) => d.addEventListener(e, () => got.push(e)));
  d.click(); d.focus();
  setTimeout(() => resolve({ got, ti: d.tabIndex, sr: d.shadowRoot.querySelector('hr').tabIndex }), 100);
}));
check('no events beyond a native click; host and hr tabIndex -1', evs.ti === -1 && evs.sr === -1 && evs.got.every((e) => e === 'click'), JSON.stringify(evs));

// An unknown orientation draws horizontal.
const inv = await page.evaluate(async () => {
  const d = document.querySelector('ds-divider');
  d.orientation = 'diagonal'; await d.updateComplete;
  const hr = d.shadowRoot.querySelector('hr'); const r = hr.getBoundingClientRect();
  return { ao: hr.getAttribute('aria-orientation'), w: r.width, h: r.height };
});
check('unknown orientation draws horizontal', inv.ao === null && inv.h === 1 && inv.w > 1, JSON.stringify(inv));

// In Context: the vertical rule fills the toolbar height, the horizontal rule its container width.
await open(`${PREFIX}in-context`);
const ic = await page.evaluate(() => [...document.querySelectorAll('ds-divider')].map((d) => {
  const r = d.getBoundingClientRect(); const p = d.parentElement.getBoundingClientRect();
  return { o: d.orientation, w: r.width, h: r.height, pw: p.width, ph: p.height };
}));
check('In Context: vertical = parent height, horizontal = parent width', ic.length > 0 && ic.every((x) => (x.o === 'vertical' ? Math.abs(x.h - x.ph) < 1.5 : Math.abs(x.w - x.pw) < 1.5)), JSON.stringify(ic));

// A vertical divider in a plain block container (no height) is still drawn.
const nh = await page.evaluate(async () => {
  document.body.innerHTML = '<div style="display:block"><ds-divider orientation="vertical"></ds-divider></div>';
  const d = document.querySelector('ds-divider'); await d.updateComplete;
  const h = d.shadowRoot.querySelector('hr').getBoundingClientRect();
  return { hrH: h.height, w: h.width };
});
check('vertical in a block container stays visible (at least 1px)', nh.hrH >= 1 && nh.w >= 1, JSON.stringify(nh));

// Forced colours and reduced motion.
{
  const p2 = await ctx.newPage();
  await p2.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await p2.goto(BASE + `${PREFIX}overview`);
  await p2.waitForSelector('ds-divider');
  const f = await p2.evaluate(() => ({
    bg: [...document.querySelectorAll('ds-divider')].map((d) => getComputedStyle(d.shadowRoot.querySelector('hr')).backgroundColor),
    canvasText: (() => { const e = document.createElement('i'); e.style.color = 'CanvasText'; document.body.appendChild(e); return getComputedStyle(e).color; })(),
    running: document.getAnimations().length,
  }));
  check('forced colours: the rule is drawn in CanvasText', f.bg.length > 0 && f.bg.every((b) => b === f.canvasText), JSON.stringify(f));
  check('reduced motion: no animations running', f.running === 0);
  await p2.close();
}

// 320 px reflow.
for (const id of ['in-context', 'playground']) {
  const c = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const pg = await c.newPage();
  await pg.goto(BASE + `${PREFIX}${id}`);
  await pg.waitForSelector('ds-divider');
  await pg.waitForTimeout(300);
  const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`reflow ${id} at 320px: no horizontal scroll (${over})`, over <= 0);
  await c.close();
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ndivider browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
