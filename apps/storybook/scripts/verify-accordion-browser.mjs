#!/usr/bin/env node
// Real-browser battery for <ds-accordion> and <ds-accordion-item> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (accordion.ac.md, the criteria the unit suite cannot see): the roles in the accessibility tree (heading > button with aria-expanded,
// the region named by its header, one focusable named node per header, nothing exposed as invalid); real keys (Tab, Enter, Space, the arrows with
// wrap, Home and End, one open at a time unless `multiple`); ds-toggle fires for a person and not for code; a closed panel is hidden from the tree
// and the tab order; seven items drop the region role; variant and size reach items added later; header heights from tokens at both sizes and the
// 44px touch extender on tablet; the focus ring inside the header; reduced motion runs no animation; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Accordion story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, singleAnnouncementProblems, exposed } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../' + (process.env.STORYBOOK_DIR ?? 'storybook-static') + '/index.json'), 'utf8'));
const PREFIX = 'molecules-accordion--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-accordion-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
  process.exit(1);
}
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
};

const browser = await chromium.launch();
const newPage = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  return { ctx, page, errors };
};
const open = async (page, id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-accordion-item');
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await page.evaluate(() => Promise.all([...document.querySelectorAll('ds-accordion,ds-accordion-item')].map((s) => s.updateComplete)));
  await page.waitForTimeout(150);
};
const states = (page) => page.evaluate(() => [...document.querySelectorAll('ds-accordion-item')].map((i) => (i.open ? 1 : 0)).join(''));
const focused = (page) => page.evaluate(() => {
  const host = document.activeElement;
  return host?.localName === 'ds-accordion-item' ? (host.querySelector('[slot=heading]')?.textContent ?? '').trim() : host?.localName ?? '';
});
const settle = (page) => page.waitForTimeout(450);

// ---- 1. every story, both themes: axe, accessibility tree, no console errors -------------------------------------------------------------------
for (const id of STORIES) {
  for (const theme of ['light', 'dark']) {
    const { ctx, page, errors } = await newPage();
    await open(page, PREFIX + id, theme);
    const ax = await new AxeBuilder({ page }).disableRules(['landmark-one-main', 'page-has-heading-one', 'region']).analyze();
    check(`axe, real contrast · ${id} · ${theme}`, ax.violations.length === 0, ax.violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));
    const cdp = await ctx.newCDPSession(page);
    const tree = await readTree(cdp);
    const count = await page.evaluate(() => document.querySelectorAll('ds-accordion-item').length);
    const problems = singleAnnouncementProblems(tree, count);
    check(`one focusable named node per header, nothing repeated · ${id} · ${theme}`, problems.length === 0, problems.join(' | '));
    const invalid = exposed(tree).filter((n) => n.invalid && n.invalid !== 'false');
    check(`nothing exposed as invalid · ${id} · ${theme}`, invalid.length === 0);
    const shape = await page.evaluate(() => [...document.querySelectorAll('ds-accordion-item')].map((i) => {
      const r = i.shadowRoot;
      const btn = r.querySelector('button');
      const heading = btn.closest('[role=heading]');
      const panel = r.querySelector('[part=panel]');
      return {
        heading: !!heading && Number(heading.getAttribute('aria-level')) >= 2,
        expanded: btn.getAttribute('aria-expanded') === String(i.open),
        controls: !!(btn.getAttribute('aria-controls') || btn.ariaControlsElements?.length),
        region: panel.getAttribute('role') === 'region' ? !!(panel.getAttribute('aria-labelledby') || panel.ariaLabelledByElements?.length) : panel.getAttribute('role') === 'presentation',
        disabled: i.disabled ? btn.getAttribute('aria-disabled') === 'true' && btn.getAttribute('disabled') === null : true,
      };
    }));
    check(`heading > button (aria-expanded, aria-controls), panel region named by its header, disabled via aria-disabled · ${id} · ${theme}`, shape.every((s) => Object.values(s).every(Boolean)), JSON.stringify(shape.find((s) => !Object.values(s).every(Boolean)) ?? {}));
    check(`no console errors · ${id} · ${theme}`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
}

// ---- 2. keyboard: Tab, Enter, Space, arrows with wrap, Home, End -------------------------------------------------------------------------------
{
  const { ctx, page } = await newPage();
  await open(page, PREFIX + 'playground');
  await page.evaluate(() => { window.__t = []; document.addEventListener('ds-toggle', (e) => window.__t.push(e.detail.open)); });
  const items = await page.evaluate(() => [...document.querySelectorAll('ds-accordion-item [slot=heading]')].map((h) => h.textContent.trim()));
  await page.keyboard.press('Tab');
  check('Tab lands on the first header', (await focused(page)) === items[0], await focused(page));
  await page.keyboard.press('ArrowDown');
  check('ArrowDown moves to the next header', (await focused(page)) === items[1], await focused(page));
  await page.keyboard.press('End');
  check('End moves to the last header', (await focused(page)) === items.at(-1), await focused(page));
  await page.keyboard.press('ArrowDown');
  check('ArrowDown on the last header wraps to the first', (await focused(page)) === items[0], await focused(page));
  await page.keyboard.press('ArrowUp');
  check('ArrowUp on the first header wraps to the last', (await focused(page)) === items.at(-1), await focused(page));
  await page.keyboard.press('Home');
  check('Home moves to the first header', (await focused(page)) === items[0], await focused(page));
  const before = await states(page);
  await page.keyboard.press('Enter');
  await settle(page);
  const afterEnter = await states(page);
  check('Enter toggles the focused header', afterEnter !== before, `${before} → ${afterEnter}`);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space');
  await settle(page);
  const afterSpace = await states(page);
  check('Space opens the focused header and, without `multiple`, closes the others', afterSpace.split('1').length === 2 && afterSpace[1] === '1', afterSpace);
  const toggles = await page.evaluate(() => window.__t);
  check('ds-toggle fires once per person action', toggles.length === 2, JSON.stringify(toggles));
  await page.evaluate(() => { window.__t = []; document.querySelector('ds-accordion-item').open = true; });
  await settle(page);
  check('setting open from code fires no ds-toggle', (await page.evaluate(() => window.__t.length)) === 0);
  const hidden = await page.evaluate(async () => {
    const i = document.querySelector('ds-accordion-item');
    i.open = false;
    await new Promise((r) => setTimeout(r, 700));
    return getComputedStyle(i.shadowRoot.querySelector('[part=panel]')).visibility;
  });
  check('a closed panel is visibility:hidden once the collapse ends', hidden === 'hidden', hidden);
  await ctx.close();
}

// ---- 3. multiple keeps several open; a disabled item is focusable and never toggles ------------------------------------------------------------
{
  const { ctx, page } = await newPage();
  await open(page, PREFIX + 'multiple');
  const start = await states(page);
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await settle(page);
  const after = await states(page);
  check('with `multiple`, opening one leaves the others open', (after.match(/1/g) ?? []).length === (start.match(/1/g) ?? []).length + 1, `${start} → ${after}`);
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await open(page, PREFIX + 'disabled-item');
  const index = await page.evaluate(() => [...document.querySelectorAll('ds-accordion-item')].findIndex((i) => i.disabled));
  const start = await states(page);
  await page.keyboard.press('Tab');
  for (let i = 0; i < index; i++) await page.keyboard.press('ArrowDown');
  const onDisabled = await page.evaluate((idx) => document.activeElement === document.querySelectorAll('ds-accordion-item')[idx], index);
  check('a disabled header is still focusable (R8)', onDisabled);
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await settle(page);
  check('a disabled header never toggles', (await states(page)) === start, `${start} → ${await states(page)}`);
  await ctx.close();
}

// ---- 4. seven items drop the region role; variant and size reach items added later -------------------------------------------------------------
{
  const { ctx, page } = await newPage();
  await open(page, PREFIX + 'playground');
  const r = await page.evaluate(async () => {
    const a = document.querySelector('ds-accordion');
    const role = () => [...a.querySelectorAll('ds-accordion-item')].map((i) => i.shadowRoot.querySelector('[part=panel]').getAttribute('role'));
    const before = role();
    for (let i = 0; i < 4; i++) {
      const it = document.createElement('ds-accordion-item');
      it.innerHTML = `<span slot="heading">Extra ${i}</span>Body`;
      a.append(it);
    }
    await new Promise((res) => setTimeout(res, 300));
    const after = role();
    a.variant = 'contained';
    a.size = 'sm';
    await new Promise((res) => setTimeout(res, 200));
    return { before, after, synced: [...a.querySelectorAll('ds-accordion-item')].every((i) => i.variant === 'contained' && i.size === 'sm') };
  });
  check('up to six items keep role=region', r.before.every((x) => x === 'region'), JSON.stringify(r.before));
  check('seven items drop the region role', r.after.length === 7 && r.after.every((x) => x === 'presentation'), JSON.stringify(r.after));
  check('variant and size reach every item, including ones added later', r.synced);
  await ctx.close();
}

// ---- 5. header height from tokens at both sizes, 44px touch extender on tablet, focus ring inside the header ----------------------------------
{
  const { ctx, page } = await newPage({ viewport: { width: 1400, height: 900 } });
  await open(page, PREFIX + 'sizes');
  const heights = await page.evaluate(() => [...document.querySelectorAll('ds-accordion-item')].map((i) => ({ size: i.size, h: Math.round(i.shadowRoot.querySelector('button').getBoundingClientRect().height) })));
  const md = heights.find((x) => x.size === 'md');
  const sm = heights.find((x) => x.size === 'sm');
  check('header min-height is 40 at md and 32 at sm', md?.h === 40 && sm?.h === 32, JSON.stringify([md, sm]));
  await ctx.close();
}
{
  const { ctx, page } = await newPage({ viewport: { width: 834, height: 1000 } });
  await open(page, PREFIX + 'sizes');
  const target = await page.evaluate(() => {
    const b = document.querySelector('ds-accordion-item').shadowRoot.querySelector('button');
    const after = getComputedStyle(b, '::before');
    return { content: after.content, h: parseFloat(after.height) };
  });
  check('tablet width: headers get a 44px touch target', target.content !== 'none' && target.h >= 44, JSON.stringify(target));
  await ctx.close();
}
for (const theme of ['light', 'dark']) {
  const { ctx, page } = await newPage();
  await open(page, PREFIX + 'playground', theme);
  await page.keyboard.press('Tab');
  const ring = await page.evaluate(() => {
    const btn = document.activeElement.shadowRoot.querySelector('button');
    const ring = getComputedStyle(btn, '::after');
    const b = btn.getBoundingClientRect();
    return { w: parseFloat(ring.borderTopWidth), color: ring.borderTopColor, inset: ring.top, host: b.width };
  });
  check(`focus ring is a 3px inset border in the focus colour · ${theme}`, ring.w === 3 && ring.color !== 'rgba(0, 0, 0, 0)' && ring.inset === '0px', JSON.stringify(ring));
  await ctx.close();
}

// ---- 6. reduced motion: nothing animates, the toggle still works ------------------------------------------------------------------------------
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await open(page, PREFIX + 'playground');
  await page.evaluate(() => document.querySelectorAll('ds-accordion-item')[1].shadowRoot.querySelector('button').click());
  await page.waitForTimeout(40);
  const r = await page.evaluate(() => ({
    running: document.getAnimations().filter((a) => a.playState === 'running').length,
    open: document.querySelectorAll('ds-accordion-item')[1].open,
  }));
  check('reduced motion: no running animation and the item still opens', r.running === 0 && r.open, JSON.stringify(r));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nverify-accordion-browser: ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
