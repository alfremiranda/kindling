#!/usr/bin/env node
// Real-browser battery for <ds-badge> against the built Storybook (storybook-static, served on STORYBOOK_URL). Same reason as
// verify-checkbox-browser.mjs: the unit suite runs in happy-dom, which has no layout engine and no accessibility tree.
//
// Covers (badge.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for the fill, the text and
// the hairline border in every tone and both emphases, in both modes; the 24 px height, the 8 px padding, the 4 px gap, the 6 px
// corners, the 1 px border (subtle) and none (solid), the 16 px icon and the 12/14 label from tokens; the default glyph of each
// tone and a slotted icon replacing it; the label staying on one line however long; never a tab stop and never an exposed node
// of its own (plain text in the accessibility tree); forced colours keeping a border; the badge not moving the line it sits in;
// no motion; 320 px reflow of every story; and axe with real contrast on every Badge story in both themes.
//
// Story ids come from storybook-static/index.json, so a new Badge story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, singleAnnouncementProblems, summarise } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-badge--'))
  .map((e) => e.id.slice('atoms-badge--'.length));
if (STORIES.length === 0) {
  console.error('verify-badge-browser: no atoms-badge--* stories in storybook-static/index.json — was Storybook built?');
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
  await page.waitForSelector('ds-badge');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-badge')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-badge,ds-field')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-badge--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}</div>`;
  }, [html, boxWidth]);
  await upd();
};


const TONES = ['neutral', 'info', 'success', 'warning', 'danger'];
const GLYPH = { neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' };

// ---- 1. computed colours = tokens, every tone and emphasis, both modes ---------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(TONES.flatMap((tone) => ['subtle', 'solid'].map((emphasis) => `<ds-badge id="${tone}-${emphasis}" tone="${tone}" emphasis="${emphasis}" label="${tone}"></ds-badge>`)).join(' '), theme);
  const out = await page.evaluate((tones) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-badge-${n}`).trim());
    const res = {};
    for (const tone of tones) {
      for (const emphasis of ['subtle', 'solid']) {
        const r = getComputedStyle(document.getElementById(`${tone}-${emphasis}`).shadowRoot.querySelector('.root'));
        res[`${tone} ${emphasis} background`] = [r.backgroundColor, tok(`background-${tone}-${emphasis}`)];
        res[`${tone} ${emphasis} text`] = [r.color, tok(`foreground-${tone}-${emphasis}`)];
        res[`${tone} ${emphasis} border`] = emphasis === 'subtle' ? [r.borderTopColor + ' ' + r.borderTopWidth, tok(`border-${tone}-subtle`) + ' 1px'] : [r.borderTopWidth, '0px'];
      }
    }
    return res;
  }, TONES);
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. geometry from tokens -------------------------------------------------------------------------------------------------------
await fixture('<ds-badge id="a" tone="success" label="In stock"></ds-badge> <ds-badge id="b" tone="warning" icon label="Low stock"></ds-badge> <ds-badge id="c" tone="danger" emphasis="solid" label="Out of stock"></ds-badge>');
const geo = await page.evaluate(() => {
  const g = (id) => {
    const sr = document.getElementById(id).shadowRoot; const root = sr.querySelector('.root'); const rs = getComputedStyle(root); const rr = root.getBoundingClientRect();
    const label = sr.querySelector('.label'); const ls = getComputedStyle(root);
    const icon = sr.querySelector('.icon'); const ir = icon ? icon.getBoundingClientRect() : null;
    const lr = label.getBoundingClientRect();
    return { h: Math.round(rr.height), padL: rs.paddingLeft, padR: rs.paddingRight, radius: rs.borderTopLeftRadius, border: rs.borderTopWidth, fontPx: ls.fontSize, lineH: ls.lineHeight, iconW: ir ? Math.round(ir.width) : null, gap: ir ? Math.round(lr.left - ir.right) : null, iconStart: ir ? Math.round(ir.left - rr.left) : null, wrap: ls.whiteSpace };
  };
  return { a: g('a'), b: g('b'), c: g('c') };
});
check('a badge is 24 tall with 8 px inline padding, 6 px corners, a 1 px border (subtle) and none (solid), label 12/14 on one line', geo.a.h === 24 && geo.a.padL === '8px' && geo.a.padR === '8px' && geo.a.radius === '6px' && geo.a.border === '1px' && geo.c.border === '0px' && geo.a.fontPx === '12px' && geo.a.lineH === '14px' && geo.a.wrap === 'nowrap', JSON.stringify(geo.a));
check('with the icon: a 16 px icon 8 px (plus the border) from the start and 4 px from the label; the badge stays 24 tall', geo.b.iconW === 16 && geo.b.gap === 4 && geo.b.iconStart === 9 && geo.b.h === 24, JSON.stringify(geo.b));

// ---- 3. the default glyph of each tone, and a slotted icon replacing it -------------------------------------------------------------
await fixture(TONES.map((tone) => `<ds-badge id="${tone}" tone="${tone}" icon label="${tone}"></ds-badge>`).join(' ') + '<ds-badge id="own" tone="info" icon label="Shipped"><ds-icon slot="icon" name="check"></ds-icon></ds-badge>');
const glyphs = await page.evaluate((tones) => Object.fromEntries([...tones, 'own'].map((id) => { const sr = document.getElementById(id).shadowRoot; const slot = sr.querySelector('slot[name="icon"]'); const slotted = slot.assignedElements(); return [id, slotted.length ? 'slotted:' + slotted[0].getAttribute('name') : sr.querySelector('.icon ds-icon').getAttribute('name')]; })), TONES);
check('each tone shows its own default glyph, and a slotted icon replaces it', TONES.every((t) => glyphs[t] === GLYPH[t]) && glyphs.own === 'slotted:check', JSON.stringify(glyphs));
const iconColour = await page.evaluate(() => { const b = document.getElementById('danger'); const root = getComputedStyle(b.shadowRoot.querySelector('.root')); const svg = getComputedStyle(b.shadowRoot.querySelector('.icon ds-icon').shadowRoot.querySelector('svg')); return { text: root.color, stroke: svg.color }; });
check('the icon takes the text colour of the badge', iconColour.text === iconColour.stroke, JSON.stringify(iconColour));

// ---- 4. one line, however long the label -----------------------------------------------------------------------------------------------
await fixture('<div style="width: 140px; overflow: hidden;"><ds-badge id="long" tone="info" label="Back in stock on Monday morning"></ds-badge></div>', 'light', 1400, 320);
const long = await page.evaluate(() => { const r = document.getElementById('long').shadowRoot.querySelector('.root').getBoundingClientRect(); return { h: Math.round(r.height), w: Math.round(r.width) }; });
check('a long label stays on one line: the badge is still 24 tall and grows past a narrow container', long.h === 24 && long.w > 140, JSON.stringify(long));

// ---- 5. not interactive, plain text in the accessibility tree --------------------------------------------------------------------------
await fixture('<button id="after-btn">after</button><ds-badge id="a" tone="success" icon label="In stock"></ds-badge><button id="next">next</button>');
await page.focus('#before');
await page.keyboard.press('Tab');
const first = await page.evaluate(() => document.activeElement?.id);
await page.keyboard.press('Tab');
const second = await page.evaluate(() => document.activeElement?.id);
check('Tab goes from one button to the next and never stops on the badge', first === 'after-btn' && second === 'next', `${first} ${second}`);
const tree = await readTree(cdp);
const exposedNames = tree.filter((n) => !n.ignored && n.name !== '' && n.role !== 'StaticText' && n.role !== 'InlineTextBox' && n.role !== 'RootWebArea').map((n) => `${n.role}:${n.name}`);
check('the badge adds no node of its own to the accessibility tree: only the buttons are named', exposedNames.join('|') === 'button:before|button:after|button:next' || exposedNames.every((n) => n.startsWith('button:')), exposedNames.join('|'));
check('the status text is in the page text, and the icon is hidden from assistive technology', (await page.evaluate(() => document.getElementById('a').textContent.trim() === '' && document.getElementById('a').shadowRoot.querySelector('.label').textContent.trim() === 'In stock' && document.getElementById('a').shadowRoot.querySelector('.icon').getAttribute('aria-hidden') === 'true')), '');

// ---- 6. forced colours keep a border -------------------------------------------------------------------------------------------------------------
await fixture('<ds-badge id="a" tone="success" emphasis="solid" label="In stock"></ds-badge><ds-badge id="b" tone="danger" label="Out"></ds-badge>');
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forced = await page.evaluate(() => { const g = (id) => { const s = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.root')); return { w: s.borderTopWidth, style: s.borderTopStyle }; }; return { a: g('a'), b: g('b') }; });
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours both emphases keep a 1 px solid border', forced.a.w === '1px' && forced.a.style === 'solid' && forced.b.w === '1px', JSON.stringify(forced));

// ---- 7. the badge does not move the line it sits in --------------------------------------------------------------------------------------------------
await open('atoms-badge--in-context');
const line = await page.evaluate(() => { const h = document.querySelector('h2'); const withBadge = h.getBoundingClientRect().height; const badge = h.querySelector('ds-badge'); badge.style.display = 'none'; const without = h.getBoundingClientRect().height; badge.style.display = ''; return { withBadge: Math.round(withBadge), without: Math.round(without) }; });
check('a badge beside a heading does not make its line taller', line.withBadge === line.without, JSON.stringify(line));

// ---- 8. no motion -----------------------------------------------------------------------------------------------------------------------------------------
await fixture('<ds-badge id="a" label="In stock"></ds-badge>');
const motion = await page.evaluate(() => { const s = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.root')); return [s.transitionDuration, s.animationName]; });
check('nothing transitions or animates', /^0s/.test(motion[0]) && motion[1] === 'none', motion.join());

// ---- 9. every story fits 320 px ------------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-badge--${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Badge story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

// Storybook's a11y addon runs its own axe pass inside the story iframe shortly after render. axe-core refuses to start
// while another run is in flight ("Axe is already running"): wait for the addon's pass, and retry on the collision.
async function analyze(include) {
  await page.waitForFunction(() => window.axe && !window.axe._running, null, { timeout: 5000 }).catch(() => {});
  for (let attempt = 1; ; attempt++) {
    try {
      return await new AxeBuilder({ page }).include(include).analyze();
    } catch (e) {
      if (!/already running/.test(String(e)) || attempt === 8) throw e;
      await page.waitForTimeout(250 * attempt);
    }
  }
}

// ---- 10. axe with real contrast on every Badge story, both themes -----------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-badge--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Badge story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\nbadge browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
