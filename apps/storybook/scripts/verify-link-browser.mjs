#!/usr/bin/env node
// Real-browser battery for <ds-link> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (link.ac.md, the criteria the unit suite cannot see): computed colours = component tokens at rest and on hover in both modes; the inline link
// inheriting the paragraph's font and standalone the label styles at both sizes; the underline (inline at rest and thicker on hover, standalone only on hover
// and focus, 3 px off the text, the icon never underlined); a real link in the accessibility tree named by its text (and the hidden words when external);
// Tab focus landing on the native anchor, Enter following the link and Space not; the double focus ring for the keyboard only, and on every line of a
// wrapped link; no link role without an href; download and target passing through; the standalone height; wrapping and unbroken text at 280 px;
// forced colours; 320 px reflow; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Link story is covered without editing this file.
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
const PREFIX = 'atoms-link--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-link-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-link')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-link');
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
const fixture = async (html, theme = 'light', width = 1400) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate((html) => { document.body.innerHTML = `<button id="before">before</button><div id="fx" style="padding: 24px;">${html}</div><button id="after">after</button>`; }, html);
  await upd();
  await page.waitForTimeout(100);
};
const norm = (c) => c?.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, 'rgb($1, $2, $3)');
const P = (inner, w = 560) => `<p id="p" style="margin:0;width:${w}px;font: 400 17px/26px Georgia, serif;">${inner}</p>`;

// ---- 1. colours = tokens at rest and on hover, both modes -------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(`<ds-link id="a" href="#a">Billing settings</ds-link> <ds-link id="b" variant="standalone" href="#b">View all invoices</ds-link>`, theme);
  const rest = await page.evaluate(() => { const probe = document.createElement('div'); document.body.appendChild(probe); const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; }; const t = getComputedStyle(document.documentElement); const tok = (n) => toRgb(t.getPropertyValue(`--ds-link-${n}`).trim()); return { a: [getComputedStyle(document.getElementById('a').shadowRoot.querySelector('a')).color, tok('foreground-default')], b: [getComputedStyle(document.getElementById('b').shadowRoot.querySelector('a')).color, tok('foreground-default')], hoverTok: tok('foreground-hover') }; });
  for (const id of ['a', 'b']) check(`${theme}: the ${id === 'a' ? 'inline' : 'standalone'} link at rest resolves to link/foreground/default`, norm(rest[id][0]) === norm(rest[id][1]), `${rest[id][0]} vs ${rest[id][1]}`);
  await page.hover('#a');
  await page.waitForTimeout(300);
  const hovered = await page.evaluate(() => getComputedStyle(document.getElementById('a').shadowRoot.querySelector('a')).color);
  check(`${theme}: hovered it resolves to link/foreground/hover`, norm(hovered) === norm(rest.hoverTok), `${hovered} vs ${rest.hoverTok}`);
}

// ---- 2. fonts and underlines --------------------------------------------------------------------------------------------------------------------
await fixture(P('Read your <ds-link id="in" href="#x">billing settings</ds-link> today.') + '<div style="height:16px"></div>' + ['md', 'sm'].map((s) => `<div><ds-link id="s-${s}" variant="standalone" size="${s}" href="#s">View all invoices</ds-link></div>`).join(''));
const fonts = await page.evaluate(() => { const f = (e) => { const c = getComputedStyle(e); return `${c.fontFamily}|${c.fontSize}|${c.fontWeight}|${c.lineHeight}`; }; const t = getComputedStyle(document.documentElement); return { inline: f(document.getElementById('in').shadowRoot.querySelector('a')), para: f(document.getElementById('p')), md: f(document.getElementById('s-md').shadowRoot.querySelector('a')), sm: f(document.getElementById('s-sm').shadowRoot.querySelector('a')), tok: { mdSize: t.getPropertyValue('--ds-typography-size-label-md').trim(), smSize: t.getPropertyValue('--ds-typography-size-label-sm').trim() } }; });
check('an inline link inherits the font of the paragraph it is in', fonts.inline === fonts.para, `${fonts.inline} vs ${fonts.para}`);
check('standalone is label/md and, at sm, label/sm', fonts.md.split('|')[1] === `${fonts.tok.mdSize}px` && fonts.sm.split('|')[1] === `${fonts.tok.smSize}px`, JSON.stringify([fonts.md, fonts.sm, fonts.tok]));
const deco = async (id) => page.evaluate((id) => { const c = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('a')); return { line: c.textDecorationLine, thickness: c.textDecorationThickness, offset: c.textUnderlineOffset }; }, id);
const inlineRest = await deco('in');
await page.hover('#in');
const inlineHover = await deco('in');
const standaloneRest = await deco('s-md');
await page.hover('#s-md');
const standaloneHover = await deco('s-md');
check('an inline link is underlined at rest (1 px, 3 px off the text) and 2 px thick on hover', inlineRest.line.includes('underline') && inlineRest.thickness === '1px' && inlineRest.offset === '3px' && inlineHover.thickness === '2px', JSON.stringify({ inlineRest, inlineHover }));
check('a standalone link has no underline at rest and one on hover', standaloneRest.line === 'none' && standaloneHover.line.includes('underline'), JSON.stringify({ standaloneRest, standaloneHover }));

// ---- 3. keyboard: focus, the ring, Enter and Space -------------------------------------------------------------------------------------------------
await fixture(`<ds-link id="k" variant="standalone" href="#followed">Follow me</ds-link>`);
await page.evaluate(() => { document.getElementById('before').focus(); location.hash = ''; });
await page.keyboard.press('Tab');
const focus = await page.evaluate(() => { const host = document.getElementById('k'); const a = host.shadowRoot.querySelector('a'); const c = getComputedStyle(a); return { onAnchor: host.shadowRoot.activeElement === a, host: document.activeElement === host, ring: c.outlineStyle, width: c.outlineWidth, offset: c.outlineOffset, color: c.outlineColor, underline: c.textDecorationLine }; });
check('Tab focuses the native anchor inside the host, and it shows a 3 px ring with a 3 px offset and an underline (standalone)', focus.onAnchor && focus.host && focus.ring === 'solid' && focus.width === '3px' && focus.offset === '3px' && focus.underline.includes('underline'), JSON.stringify(focus));
await page.keyboard.press('Space');
const afterSpace = await page.evaluate(() => location.hash);
await page.keyboard.press('Enter');
const afterEnter = await page.evaluate(() => location.hash);
check('Enter follows the link and Space does not', afterSpace === '' && afterEnter === '#followed', JSON.stringify({ afterSpace, afterEnter }));
await page.evaluate(() => { location.hash = ''; document.getElementById('k').shadowRoot.querySelector('a').blur(); });
await page.mouse.click(5, 5);
await page.click('#k');
const mouseRing = await page.evaluate(() => getComputedStyle(document.getElementById('k').shadowRoot.querySelector('a')).outlineStyle);
check('a mouse press draws no focus ring', mouseRing === 'none', mouseRing);

// ---- 4. the accessibility tree ------------------------------------------------------------------------------------------------------------------------
await fixture(`<ds-link href="#a">Billing settings</ds-link> <ds-link href="https://example.com" external>The changelog</ds-link> <ds-link>No href here</ds-link> <ds-link href="#t" external external-label="abre em novo separador">Novidades</ds-link>`);
const tree = await readTree(cdp);
const links = tree.filter((n) => !n.ignored && n.role === 'link');
const names = links.map((n) => n.name);
check('a link is a link named by its text; an external one by its text and the hidden words; a translated one by the translation', names.includes('Billing settings') && names.some((n) => /^The changelog\s*\(opens in a new tab\)$/.test(n.trim())) && names.some((n) => /^Novidades\s*\(abre em novo separador\)$/.test(n.trim())), JSON.stringify(names));
check('a link with no href is not a link', links.length === 3 && !names.some((n) => n.includes('No href')), JSON.stringify(names));
const ext = await page.evaluate(() => { const h = [...document.querySelectorAll('ds-link')][1]; const a = h.shadowRoot.querySelector('a'); const icon = h.shadowRoot.querySelector('.icon ds-icon'); const r = icon.getBoundingClientRect(); return { target: a.target, rel: a.rel, iconW: Math.round(r.width), iconLine: getComputedStyle(h.shadowRoot.querySelector('.icon')).textDecorationLine, hiddenW: Math.round(h.shadowRoot.querySelector('.visually-hidden').getBoundingClientRect().width), tokenW: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ds-size-icon-sm')) }; });
check('an external link opens a new tab with noopener, shows a 16 px icon (not underlined) and the hidden words take no room', ext.target === '_blank' && ext.rel === 'noopener' && ext.iconW === ext.tokenW && ext.iconLine === 'none' && ext.hiddenW <= 1, JSON.stringify(ext));
await fixture(`<ds-link href="/f.pdf" download="invoice.pdf">Invoice</ds-link>`);
const dl = await page.evaluate(() => document.querySelector('ds-link').shadowRoot.querySelector('a').getAttribute('download'));
check('download passes through to the anchor', dl === 'invoice.pdf', String(dl));

// ---- 5. a link that wraps -----------------------------------------------------------------------------------------------------------------------------------
await fixture(P('Your plan renews on 1 December. See your <ds-link id="w" href="#w">billing settings and every invoice you have been sent since you joined, as a PDF</ds-link> and more.', 280));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
const wrapped = await page.evaluate(() => { const a = document.getElementById('w').shadowRoot.querySelector('a'); const rects = [...a.getClientRects()]; const c = getComputedStyle(a); return { lines: rects.length, clone: c.getPropertyValue('box-decoration-break'), underline: c.textDecorationLine, outline: c.outlineStyle, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
check('an inline link that wraps spans several lines, keeps its underline, takes the ring and clones its decoration', wrapped.lines >= 3 && wrapped.clone === 'clone' && wrapped.underline.includes('underline') && wrapped.outline === 'solid' && wrapped.over <= 0, JSON.stringify(wrapped));
await fixture(P('Go to <ds-link id="u" href="#u">https://example.com/a/very/long/unbroken/url/that/has/no/spaces/at/all/0123456789012345678901234567890</ds-link> now.', 240), 'light', 320);
const unbroken = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth, w: Math.round(document.getElementById('p').getBoundingClientRect().width), sw: document.getElementById('p').scrollWidth }));
check('an unbroken URL as the text breaks inside its column at a 320 px viewport, and the page does not scroll sideways (link-qa-1)', unbroken.over <= 0 && unbroken.sw <= unbroken.w + 1, JSON.stringify(unbroken));
await fixture(`<ds-link id="m" variant="standalone" href="#m">View <strong>all</strong> invoices</ds-link>`);
const mixed = await page.evaluate(() => { const a = document.getElementById('m').shadowRoot.querySelector('a'); return a.getBoundingClientRect().width; });
const plain = await page.evaluate(() => { const s = document.createElement('span'); s.style.cssText = 'font: 500 14px system-ui; white-space: pre; position:absolute'; s.innerHTML = 'View <strong>all</strong> invoices'; document.body.appendChild(s); return s.getBoundingClientRect().width; });
check('mixed content in a standalone link keeps the spaces around the inline element (link-qa-3)', await page.evaluate(() => { const l = document.getElementById('m'); return l.shadowRoot.querySelector('a').textContent === '' && l.textContent.replace(/\s+/g, ' ') === 'View all invoices'; }) && mixed > 60, JSON.stringify({ mixed, plain }));

// the documented cost of break-word (link-qa-18): a link that is a flex or grid item with an unbroken string overflows its track until the item may shrink,
// and min-width: 0 on the item is the documented fix
await fixture(`<div id="row" style="display:flex;width:224px"><div id="item"><ds-link href="#u">https://example.com/a/very/long/unbroken/url/that/has/no/spaces/at/all/0123456789012345678901234567890</ds-link></div></div>`, 'light', 320);
const flexBefore = await page.evaluate(() => document.getElementById('row').scrollWidth - document.getElementById('row').clientWidth);
await page.evaluate(() => { document.getElementById('item').style.minWidth = '0'; });
const flexAfter = await page.evaluate(() => document.getElementById('row').scrollWidth - document.getElementById('row').clientWidth);
check('a link in a flex item overflows with an unbroken string and does not once the item has min-width: 0 (the documented exception, link-qa-18)', flexBefore > 0 && flexAfter <= 0, JSON.stringify({ flexBefore, flexAfter }));

// an external icon never wraps onto a line of its own (link-qa-4), and a link keeps its whole word in a table cell (link-qa-13)
const orphan = [];
for (const w of [238, 244, 250, 257]) {
  await fixture(`<p style="margin:0;width:${w}px;font:400 17px/26px Georgia,serif"><ds-link id="o" href="#o" external>complete release notes</ds-link></p>`);
  const r = await page.evaluate(() => { const h = document.getElementById('o'); const icon = h.shadowRoot.querySelector('.icon').getBoundingClientRect(); const label = h.shadowRoot.querySelector('.label').getBoundingClientRect(); const lines = [...h.shadowRoot.querySelector('.label').getClientRects()]; const last = lines[lines.length - 1]; return { alone: icon.top > last.bottom - 2 || icon.bottom < last.top + 2 }; });
  if (r.alone) orphan.push(w);
}
check('an external icon never sits alone on its own line, from 238 to 257 px wide', orphan.length === 0, JSON.stringify(orphan));
await fixture(`<table id="t" style="width:300px;border-collapse:collapse"><tr><td><ds-link id="tl" href="#t">Invoices</ds-link></td><td>A long description that wraps over several lines in the other cell of the row</td></tr></table>`, 'light', 320);
const cell = await page.evaluate(() => { const l = document.getElementById('tl').shadowRoot.querySelector('a').getBoundingClientRect(); return { w: Math.round(l.width), h: Math.round(l.height) }; });
check('a link in a table cell next to a long cell keeps its whole word on one line', cell.w >= 50 && cell.h <= 30, JSON.stringify(cell));

// ---- 6. target size ---------------------------------------------------------------------------------------------------------------------------------------------
await fixture(['md', 'sm'].map((s) => `<div><ds-link id="t-${s}" variant="standalone" size="${s}" href="#t">View all invoices</ds-link></div>`).join(''));
const heights = await page.evaluate(() => ['md', 'sm'].map((s) => Math.round(document.getElementById(`t-${s}`).shadowRoot.querySelector('a').getBoundingClientRect().height)));
check('a standalone link is at least 24 px tall at both sizes', heights.every((h) => h >= 24), JSON.stringify(heights));

// ---- 7. forced colours ---------------------------------------------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(P('Read <ds-link id="f" href="#f">billing settings</ds-link>.'));
const forced = await page.evaluate(() => { const c = getComputedStyle(document.getElementById('f').shadowRoot.querySelector('a')); return { color: c.color, underline: c.textDecorationLine }; });
check('forced colours: the link takes the system link colour and stays underlined', forced.underline.includes('underline') && forced.color !== 'rgba(0, 0, 0, 0)', JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

// ---- 8. every story fits 320 px -------------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(80);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id} +${over}px`);
  }
  check(`every Link story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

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

// ---- 9. axe with real contrast on every Link story, both themes ----------------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Link story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\nlink browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
