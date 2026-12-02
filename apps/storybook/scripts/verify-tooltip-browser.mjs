#!/usr/bin/env node
// Real-browser battery for <ds-tooltip> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no top layer, no popover, no focus model, no ARIA element reflection and no
// accessibility tree.
//
// Covers (tooltip.ac.md, the criteria the unit suite cannot see): colours = component tokens in both modes and the label contrast; the placement
// geometry (the bubble tooltip/offset away from the trigger, centred, the arrow pointing at the trigger) for all four placements, with CSS anchor
// positioning and with the script fallback; flip and shift at every edge, the arrow still aimed at the trigger; the top layer (an overflow:hidden
// ancestor never clips it); real hover timing (500 ms, no delay after another tooltip, the 100 ms grace, hoverable), keyboard focus opening at once, a
// mouse press not opening by focus, Escape (dismisses, keeps focus, and does not close a dialog under it), one at a time, touch; the accessibility
// tree for a native trigger and for every ds-* control (the description, the name for purpose=label, a control's own description kept); the focus ring
// never covered; forced colours; RTL; reduced motion; 320 px reflow; the anchor-name put back; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Tooltip story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, focusableNamed } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../' + (process.env.STORYBOOK_DIR ?? 'storybook-static') + '/index.json'), 'utf8'));
const PREFIX = 'atoms-tooltip--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-tooltip-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-tooltip, ds-button, ds-link, ds-input, ds-textarea, ds-select, ds-checkbox, ds-radio, ds-switch, ds-dialog')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-tooltip', { state: 'attached' });
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
const fixture = async (html, { theme = 'light', width = 1400, dir = 'ltr', anchored = true } = {}) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate(({ html, dir, anchored }) => {
    customElements.get('ds-tooltip').anchorPositioning = anchored;
    document.documentElement.dir = dir;
    document.body.innerHTML = `<button id="before" style="position:fixed;left:0;top:0">before</button>${html}<button id="after" style="position:fixed;left:0;bottom:0">after</button>`;
  }, { html, dir, anchored });
  await upd();
  await page.waitForTimeout(80);
};
const norm = (c) => c?.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, 'rgb($1, $2, $3)');
const shown = (sel = '#tip') => page.evaluate((sel) => document.querySelector(sel).shown, sel);
const inTopLayer = (sel = '#tip') => page.evaluate((sel) => document.querySelector(sel).matches(':popover-open'), sel);
const BTN = (id, style) => `<button id="${id}" style="position:absolute;${style};padding:6px 12px;font:14px/20px system-ui">Copy</button>`;
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const rgbOf = (c) => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
const contrast = (a, b) => { const [x, y] = [lum(rgbOf(a)), lum(rgbOf(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// What the layout looks like: the trigger, the bubble and the arrow, as rectangles, plus which side the arrow says.
const geo = () => page.evaluate(() => {
  const t = document.getElementById('t').getBoundingClientRect();
  const tip = document.getElementById('tip');
  const b = tip.getBoundingClientRect();
  const arrow = tip.shadowRoot.querySelector('.arrow');
  const a = arrow?.getBoundingClientRect();
  const r = (x) => x && { l: x.left, t: x.top, r: x.right, b: x.bottom, cx: (x.left + x.right) / 2, cy: (x.top + x.bottom) / 2, w: x.width, h: x.height };
  return { t: r(t), b: r(b), a: r(a), side: arrow?.dataset.side, anchored: tip.hasAttribute('data-anchored'), vw: document.documentElement.clientWidth, vh: document.documentElement.clientHeight };
});
const near = (x, y, tol = 1.5) => Math.abs(x - y) <= tol;
const supportsAnchor = await page.evaluate(() => CSS.supports('anchor-name', '--a') && CSS.supports('position-area', 'top'));

// ---- 1. colours = tokens in both modes, and the contrast ------------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`, { theme });
  const c = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const toRgb = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-${n}`).trim());
    const tip = document.getElementById('tip');
    const bubble = getComputedStyle(tip.shadowRoot.querySelector('.bubble'));
    const arrow = getComputedStyle(tip.shadowRoot.querySelector('.arrow'));
    return { bg: bubble.backgroundColor, fg: getComputedStyle(tip).color, arrow: arrow.backgroundColor, tokBg: tok('tooltip-background'), tokFg: tok('tooltip-foreground'), radius: bubble.borderTopLeftRadius, pad: [bubble.paddingTop, bubble.paddingLeft], tokR: root.getPropertyValue('--ds-radius-indicator').trim(), shadow: bubble.boxShadow };
  });
  check(`${theme}: the bubble fill is tooltip/background and the text tooltip/foreground, and the arrow matches the fill`, norm(c.bg) === norm(c.tokBg) && norm(c.fg) === norm(c.tokFg) && norm(c.arrow) === norm(c.tokBg), JSON.stringify(c));
  check(`${theme}: the label is at least 4.5:1 on the bubble (15.75:1 by the spec)`, contrast(c.fg, c.bg) >= 15, contrast(c.fg, c.bg).toFixed(2));
  check(`${theme}: radius/indicator, padding 4 by 8 and the elevation/2 shadow`, c.radius === `${c.tokR}px` && c.pad[0] === '4px' && c.pad[1] === '8px' && c.shadow !== 'none', JSON.stringify([c.radius, c.pad, c.shadow.slice(0, 40)]));
}

// ---- 2. placement geometry, anchored and script ---------------------------------------------------------------------------------------------------------
for (const anchored of [true, false]) {
  const mode = anchored ? (supportsAnchor ? 'anchor positioning' : 'anchor positioning (not in this Chromium: the script runs)') : 'script';
  const bad = [];
  for (const placement of ['top', 'bottom', 'start', 'end']) {
    await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" placement="${placement}" open>Copy link</ds-tooltip>`, { anchored });
    const g = await geo();
    const expectSide = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' }[placement];
    const ok = {
      top: near(g.b.b, g.t.t - 13) && near(g.b.cx, g.t.cx) && near(g.a.t + g.a.h, g.b.b + 5) && near(g.t.t - (g.a.b), 8),
      bottom: near(g.b.t, g.t.b + 13) && near(g.b.cx, g.t.cx) && near(g.a.t - g.t.b, 8),
      start: near(g.b.r, g.t.l - 13) && near(g.b.cy, g.t.cy) && near(g.t.l - g.a.r, 8),
      end: near(g.b.l, g.t.r + 13) && near(g.b.cy, g.t.cy) && near(g.a.l - g.t.r, 8),
    }[placement];
    const arrowAimed = g.side === expectSide && (placement === 'top' || placement === 'bottom' ? near(g.a.cx, g.t.cx) : near(g.a.cy, g.t.cy));
    const hasAnchored = anchored && supportsAnchor ? g.anchored : !g.anchored;
    if (!ok || !arrowAimed || !hasAnchored) bad.push(`${placement}: ${JSON.stringify({ ok, arrowAimed, hasAnchored, b: g.b, t: g.t, a: g.a, side: g.side })}`);
  }
  check(`${mode}: all four placements put the arrow tip 8 px (tooltip/offset) from the trigger and the bubble 8 + 5 px, centred, with the arrow pointing at it`, bad.length === 0, bad[0] ?? '');
}

{
  await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" arrow="false" open>Copy link</ds-tooltip>`);
  const g = await geo();
  check('with no arrow the bubble is tooltip/offset (8 px) from the trigger, and there is no arrow', near(g.b.b, g.t.t - 8) && g.a === undefined, JSON.stringify({ b: g.b.b, t: g.t.t, a: g.a }));
}
{
  await fixture(`${BTN('t', 'left:300px;top:400px')}<ds-tooltip id="tip" for="t" open>A hint long enough to wrap onto several lines at the default size and fit on fewer when the text is larger</ds-tooltip>`);
  const w16 = (await geo()).b.w;
  await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
  await page.waitForTimeout(150);
  const w32 = (await geo()).b.w;
  check('max-width is in rem: the bubble is 240 px at 16 px text and 480 px at 32 px (200%), never wider than the viewport', near(w16, 240, 1) && near(w32, 480, 1), JSON.stringify({ w16, w32 }));
}

// ---- 3. flip and shift at every edge, anchored and script -----------------------------------------------------------------------------------------------
const EDGES = [
  ['top edge, placement top → flips below', 'left:600px;top:4px', 'top', (g) => g.b.t >= g.t.b && g.side === 'bottom'],
  ['bottom edge, placement bottom → flips above', 'left:600px;bottom:4px', 'bottom', (g) => g.b.b <= g.t.t && g.side === 'top'],
  ['left edge, placement start → flips to the end side', 'left:4px;top:400px', 'start', (g) => g.b.l >= g.t.r && g.side === 'right'],
  ['right edge, placement end → flips to the start side', 'right:4px;top:400px', 'end', (g) => g.b.r <= g.t.l && g.side === 'left'],
  ['left edge, placement top → shifts along the edge and stays inside', 'left:2px;top:400px', 'top', (g) => g.b.l >= 0 && g.b.r <= g.vw && g.side === 'top' && near(g.a.cx, g.t.cx)],
  ['right edge, placement bottom → shifts along the edge and stays inside', 'right:2px;top:400px', 'bottom', (g) => g.b.l >= 0 && g.b.r <= g.vw && g.side === 'bottom' && near(g.a.cx, g.t.cx)],
  ['top-left corner, placement top → flips below and shifts', 'left:2px;top:2px', 'top', (g) => g.b.t >= g.t.b && g.b.l >= 0 && g.side === 'bottom' && near(g.a.cx, g.t.cx)],
];
for (const anchored of [true, false]) {
  const bad = [];
  for (const [name, style, placement, expect] of EDGES) {
    await fixture(`${BTN('t', style)}<ds-tooltip id="tip" for="t" placement="${placement}" open>Copy link</ds-tooltip>`, { anchored });
    const g = await geo();
    if (!expect(g) || g.b.l < -0.5 || g.b.t < -0.5 || g.b.r > g.vw + 0.5 || g.b.b > g.vh + 0.5) bad.push(`${name}: ${JSON.stringify({ b: g.b, t: g.t, a: g.a, side: g.side })}`);
  }
  check(`${anchored ? 'anchor positioning' : 'script'}: flip and shift at the top, bottom, left and right edges and a corner keep the bubble in the viewport and the arrow on the trigger`, bad.length === 0, bad[0] ?? '');
}

// ---- 4. the top layer -----------------------------------------------------------------------------------------------------------------------------------
await fixture(`<div style="position:absolute;left:600px;top:400px;width:90px;height:40px;overflow:hidden;border:1px solid #888;transform:translateZ(0)"><button id="t" style="width:80px;height:30px">Copy</button><ds-tooltip id="tip" for="t" placement="bottom" open>Not clipped by its parent</ds-tooltip></div>`);
const layer = await page.evaluate(() => { const tip = document.getElementById('tip'); const r = tip.getBoundingClientRect(); const hit = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return { top: tip.matches(':popover-open'), hit: hit === tip, popover: tip.getAttribute('popover'), role: tip.shadowRoot && getComputedStyle(tip).position }; });
check('the tooltip is a manual popover in the top layer: an overflow:hidden, transformed ancestor does not clip it and the bubble is what a hit-test finds', layer.top && layer.hit && layer.popover === 'manual', JSON.stringify(layer));

// ---- 5. real hover timing, hoverable, no delay after another, one at a time --------------------------------------------------------------------------------
await fixture(`${BTN('t', 'left:300px;top:400px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>${BTN('u', 'left:600px;top:400px')}<ds-tooltip id="tip2" for="u">Second</ds-tooltip>`);
await page.hover('#t');
await page.waitForTimeout(250);
const early = await shown();
await page.waitForTimeout(450);
const late = await shown();
check('hover opens it after about 500 ms: not at 250 ms, open by 700 ms', !early && late, JSON.stringify({ early, late }));
await page.mouse.move(5, 300);
await page.waitForTimeout(40);
const grace = await shown();
await page.waitForTimeout(400);
const gone = await shown();
check('mouse-out closes it, after the 100 ms grace', grace && !gone, JSON.stringify({ grace, gone }));
await page.hover('#t');
await page.waitForTimeout(700);
const rect = await page.evaluate(() => { const r = document.getElementById('tip').getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; });
await page.mouse.move(rect.x, rect.y, { steps: 6 });
await page.waitForTimeout(600);
const onTip = await shown();
await page.mouse.move(5, 300);
await page.waitForTimeout(400);
check('hoverable (1.4.13): the pointer can cross onto the tooltip and it stays open; leaving both closes it', onTip && !(await shown()), String(onTip));
await page.hover('#t');
await page.waitForTimeout(700);
await page.hover('#u');
await page.waitForTimeout(120);
const handover = await page.evaluate(() => ({ a: document.getElementById('tip').shown, b: document.getElementById('tip2').shown }));
check('moving to a second trigger opens its tooltip at once and the first closes (one at a time, no delay)', handover.b && !handover.a, JSON.stringify(handover));
await page.mouse.move(5, 300);
await page.waitForTimeout(500);
await page.waitForTimeout(400); // past the 300 ms rule
await page.hover('#t');
await page.waitForTimeout(250);
check('after 300 ms with nothing open the delay is back', !(await shown()), '');
await page.mouse.move(5, 300);

// ---- 6. keyboard: focus opens at once, Escape, Tab away, a mouse press does not --------------------------------------------------------------------------
await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
await page.waitForTimeout(40);
const focusOpen = await shown();
const ring = await page.evaluate(() => { const t = document.getElementById('t').getBoundingClientRect(); const b = document.getElementById('tip').getBoundingClientRect(); const reach = 6; const inflate = { l: t.left - reach, t: t.top - reach, r: t.right + reach, b: t.bottom + reach }; return { overlap: !(b.right <= inflate.l || b.left >= inflate.r || b.bottom <= inflate.t || b.top >= inflate.b) }; });
check('Tab to the trigger opens the tooltip at once (no delay) and it stays clear of the 6 px focus ring', focusOpen && !ring.overlap, JSON.stringify({ focusOpen, ring }));
await page.keyboard.press('Escape');
await page.waitForTimeout(40);
const esc = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, focus: document.activeElement.id }));
check('Escape closes it and focus stays on the trigger', !esc.shown && esc.focus === 't', JSON.stringify(esc));
await page.keyboard.press('Tab');
await page.waitForTimeout(40);
check('Tab away leaves it closed, and Shift+Tab back to the trigger opens it again', !(await shown()), '');
await page.keyboard.press('Shift+Tab');
await page.waitForTimeout(40);
check('…Shift+Tab back to the trigger opens it again', await shown(), '');
await page.keyboard.press('Tab');
await page.waitForTimeout(40);
check('…and Tab away hides it', !(await shown()), '');
await page.evaluate(() => document.activeElement.blur());
await page.waitForTimeout(400); // past the 300 ms rule: a pointer that arrives straight after a tooltip closed would open this one at once, by hover
await page.mouse.click(700, 800);
await page.mouse.click(await page.evaluate(() => { const r = document.getElementById('t').getBoundingClientRect(); return (r.left + r.right) / 2; }), await page.evaluate(() => { const r = document.getElementById('t').getBoundingClientRect(); return (r.top + r.bottom) / 2; }));
await page.waitForTimeout(150);
const pressed = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, active: document.activeElement.id, focusVisible: document.getElementById('t').matches(':focus-visible') }));
check('a press with the mouse focuses the trigger but does not open the tooltip by focus alone', !pressed.shown && pressed.active === 't', JSON.stringify(pressed));
await page.mouse.move(5, 300);

// Escape inside a dialog
await fixture(`<ds-dialog id="d"><span slot="title">Delete project?</span><p>This cannot be undone.</p><ds-button id="t" slot="footer" data-ds-close="ok">Delete</ds-button><ds-tooltip id="tip" for="t" placement="top">Removes it for good</ds-tooltip></ds-dialog>`);
await page.evaluate(() => { document.getElementById('d').open = true; });
await upd();
await page.waitForTimeout(200);
for (let i = 0; i < 6 && (await page.evaluate(() => !document.getElementById('tip').shown)); i++) await page.keyboard.press('Tab');
const inDialog = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, top: document.getElementById('tip').matches(':popover-open'), open: document.getElementById('d').open }));
await page.keyboard.press('Escape');
await page.waitForTimeout(100);
const afterOne = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, open: document.getElementById('d').open }));
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
const afterTwo = await page.evaluate(() => document.getElementById('d').open);
check('in a dialog: the tooltip opens on focus above the modal, the first Escape closes only the tooltip, the second closes the dialog', inDialog.shown && inDialog.top && inDialog.open && !afterOne.shown && afterOne.open && !afterTwo, JSON.stringify({ inDialog, afterOne, afterTwo }));

// open from code; Escape still dismisses it
await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
await page.hover('#t');
await page.mouse.move(5, 300);
await page.waitForTimeout(500);
const stays = await shown();
await page.evaluate(() => document.getElementById('tip').removeAttribute('open'));
await page.waitForTimeout(60);
check('open from code stays through hover and mouse-out and goes when open is removed', stays && !(await shown()), String(stays));

// touch
{
  const touchCtx = await browser.newContext({ viewport: { width: 400, height: 800 }, hasTouch: true });
  const tp = await touchCtx.newPage();
  await tp.goto(BASE + `${PREFIX}playground`);
  await tp.waitForSelector('ds-tooltip', { state: 'attached' });
  await tp.evaluate(() => { document.body.innerHTML = '<button id="t" style="margin:200px">Copy</button><ds-tooltip id="tip" for="t">Copy link</ds-tooltip>'; });
  await tp.waitForTimeout(200);
  await tp.tap('#t');
  await tp.waitForTimeout(800);
  check('touch: a tap does not open the tooltip', !(await tp.evaluate(() => document.getElementById('tip').shown)), '');
  await touchCtx.close();
}

// ---- 7. the accessibility tree: native, ds-* and every control --------------------------------------------------------------------------------------------
const tipText = 'Opens the pricing page';
{
  await fixture(`<button id="t">Compare</button><ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
  const n = focusableNamed(await readTree(cdp)).find((x) => x.role === 'button' && x.name === 'Compare');
  check('tier 1: a native button is described by the tooltip (aria-describedby)', n?.desc === tipText, JSON.stringify(n));
}
const CONTROLS = [
  ['ds-button', '<ds-button id="t">Compare</ds-button>', 'button', 'Compare'],
  ['ds-link', '<ds-link id="t" href="#x">Compare</ds-link>', 'link', 'Compare'],
  ['ds-input', '<ds-input id="t" aria-label="Compare"></ds-input>', 'textbox', 'Compare'],
  ['ds-textarea', '<ds-textarea id="t" aria-label="Compare"></ds-textarea>', 'textbox', 'Compare'],
  ['ds-select', '<ds-select id="t" aria-label="Compare"><option>One</option></ds-select>', 'combobox', 'Compare'],
  ['ds-checkbox', '<ds-checkbox id="t">Compare</ds-checkbox>', 'checkbox', 'Compare'],
  ['ds-radio', '<ds-radio id="t" value="a">Compare</ds-radio>', 'radio', 'Compare'],
  ['ds-switch', '<ds-switch id="t">Compare</ds-switch>', 'switch', 'Compare'],
];
{
  const bad = [];
  for (const [tag, markup, role, name] of CONTROLS) {
    await fixture(`${markup}<ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
    const n = focusableNamed(await readTree(cdp)).find((x) => x.role === role && x.name !== 'before' && x.name !== 'after');
    if (!n || n.name !== name || n.desc !== tipText) bad.push(`${tag}: ${JSON.stringify(n)}`);
  }
  check('tier 2: every ds-* control (Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch) has its native element described by the tooltip, with the right name and one focusable node', bad.length === 0, bad[0] ?? '');
}
{
  const bad = [];
  for (const [tag, markup, role] of CONTROLS) {
    await fixture(`${markup.replace(' id="t"', ' id="t" aria-label="X"').replace(/>Compare</, '><')}<ds-tooltip id="tip" for="t" purpose="label">Pricing</ds-tooltip>`);
    const n = focusableNamed(await readTree(cdp)).find((x) => x.role === role && x.name !== 'before' && x.name !== 'after');
    if (!n || n.name !== 'Pricing' || n.desc === 'Pricing') bad.push(`${tag}: ${JSON.stringify(n)}`);
  }
  check('purpose=label: the tooltip text is the accessible name of the native element in every control, and it is not also its description', bad.length === 0, bad[0] ?? '');
}
{
  await fixture(`<button id="t" aria-label="Copy"></button><ds-tooltip id="tip" for="t" purpose="label">Copy link</ds-tooltip>`);
  const n = focusableNamed(await readTree(cdp)).find((x) => x.role === 'button' && x.name !== 'before' && x.name !== 'after');
  check('tier 1, purpose=label: an icon-only native button is named by the tooltip (aria-labelledby wins over aria-label)', n?.name === 'Copy link', JSON.stringify(n));
}
{
  await fixture(`<ds-checkbox id="t" description="Needed to continue">Agree</ds-checkbox><ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
  const n = focusableNamed(await readTree(cdp)).find((x) => x.role === 'checkbox');
  check('a control keeps its own description next to the tooltip (own first)', n?.desc === `Needed to continue ${tipText}`, JSON.stringify(n));
  await page.evaluate(() => document.getElementById('tip').remove());
  await page.waitForTimeout(80);
  const after = focusableNamed(await readTree(cdp)).find((x) => x.role === 'checkbox');
  check('…and has only its own again when the tooltip is removed', after?.desc === 'Needed to continue', JSON.stringify(after));
}
{
  await fixture(`<ds-button id="t">Compare</ds-button><ds-tooltip id="tip" for="t" open>${tipText}</ds-tooltip>`);
  const host = await page.evaluate(() => { const t = document.getElementById('tip'); return { id: t.id, text: t.textContent, popover: t.getAttribute('popover') }; });
  check('the host has an id and its text is plain text in the light DOM', host.id !== '' && host.text === tipText && host.popover === 'manual', JSON.stringify(host));
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const tipNodes = nodes.filter((n) => !n.ignored && n.role?.value === 'tooltip');
  check('the accessibility tree has exactly one tooltip node while it is open, and none of its text is exposed twice', tipNodes.length === 1, String(tipNodes.length));
}

// ---- 7b. QA fixes: a field's own description, the narrow viewport, a trigger that comes and goes, a press, following, Escape on open ------------------------------
{
  await fixture(`<ds-field label="Email" message="Helper text"><ds-input id="t"></ds-input></ds-field><ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
  const n = focusableNamed(await readTree(cdp)).find((x) => x.role === 'textbox');
  check('tooltip-qa-1: a field keeps its helper text next to the tooltip on the control it wraps', n?.name === 'Email' && n.desc === `Helper text ${tipText}`, JSON.stringify(n));
  await fixture(`<ds-field label="Email" message="Enter a valid email" invalid><ds-input id="t"></ds-input></ds-field><ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
  const e = focusableNamed(await readTree(cdp)).find((x) => x.role === 'textbox');
  check('…and its error text (the control stays invalid and described by it)', e?.desc.startsWith('Enter a valid email') && e.desc.includes(tipText) && e.invalid === 'true', JSON.stringify(e));
  for (const tag of ['ds-textarea', 'ds-select', 'ds-switch']) {
    const inner = tag === 'ds-select' ? '<option>One</option>' : tag === 'ds-switch' ? 'Thing' : '';
    await fixture(`<ds-field label="Thing" message="Helper text"><${tag} id="t">${inner}</${tag}></ds-field><ds-tooltip id="tip" for="t">${tipText}</ds-tooltip>`);
    const x = focusableNamed(await readTree(cdp)).find((y) => ['textbox', 'combobox', 'switch'].includes(y.role));
    check(`…the same for ${tag}`, !!x && x.desc.includes('Helper text') && x.desc.includes(tipText), JSON.stringify(x ?? 'no node found'));
  }
}
for (const anchored of [true, false]) {
  const bad = [];
  for (const placement of ['start', 'end']) {
    await fixture(`${BTN('t', 'left:130px;top:400px')}<ds-tooltip id="tip" for="t" placement="${placement}" open>A hint that is a good deal longer than the room on either side of its trigger</ds-tooltip>`, { width: 320, anchored });
    const g = await geo();
    const overlap = !(g.b.r <= g.t.l || g.b.l >= g.t.r || g.b.b <= g.t.t || g.b.t >= g.t.b);
    if (overlap || g.b.l < -0.5 || g.b.r > g.vw + 0.5) bad.push(`${placement}: ${JSON.stringify({ b: g.b, t: g.t, side: g.side })}`);
    if (g.side !== 'top' && g.side !== 'bottom') bad.push(`${placement}: side ${g.side}`);
  }
  check(`tooltip-qa-3 (${anchored ? 'anchor positioning' : 'script'}): at 320 px a long start or end tooltip goes above the trigger instead of onto it`, bad.length === 0, bad[0] ?? '');
}
{
  const bad = [];
  for (const anchored of [true, false]) {
    for (const id of ['overview', 'near-the-edge']) {
      await page.setViewportSize({ width: 320, height: 900 });
      await open(`${PREFIX}${id}`);
      await page.evaluate((anchored) => { customElements.get('ds-tooltip').anchorPositioning = anchored; }, anchored);
      const res = await page.evaluate(async () => {
        const out = [];
        for (const tip of document.querySelectorAll('ds-tooltip')) {
          const t = document.getElementById(tip.getAttribute('for'));
          t.scrollIntoView({ block: 'center' });
          tip.open = true;
          await tip.updateComplete;
          await new Promise((r) => setTimeout(r, 60));
          const a = tip.getBoundingClientRect(), b = t.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          out.push({ id: tip.getAttribute('for'), cover: Math.round((overlap / (b.width * b.height)) * 100), inside: a.left >= -0.5 && a.right <= document.documentElement.clientWidth + 0.5 });
          tip.open = false;
          await tip.updateComplete;
        }
        return out;
      });
      for (const r of res) if (r.cover > 0 || !r.inside) bad.push(`${anchored ? 'anchored' : 'script'} ${id} ${r.id}: covers ${r.cover}%, inside ${r.inside}`);
    }
  }
  await page.setViewportSize({ width: 1400, height: 900 });
  check('tooltip-qa-3: at 320 px no tooltip in the Overview or Near The Edge stories covers any part of its own trigger, and none leaves the viewport', bad.length === 0, bad.slice(0, 3).join(' | '));
}
{
  await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
  await page.evaluate(() => document.getElementById('before').focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(60);
  await page.evaluate(() => document.getElementById('t').remove());
  await page.waitForTimeout(120);
  check('tooltip-qa-4: a trigger removed while its tooltip is open closes it', !(await shown()), '');
  await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
  await page.evaluate(() => { const old = document.getElementById('t'); const fresh = old.cloneNode(true); old.replaceWith(fresh); });
  await page.waitForTimeout(100);
  const rewired = await page.evaluate(() => document.getElementById('t').getAttribute('aria-describedby'));
  await page.evaluate(() => document.getElementById('before').focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(60);
  check('tooltip-qa-4: a new element that takes the trigger’s id (a framework remount) is wired and opens the tooltip', rewired === 'tip' && (await shown()), String(rewired));
}
{
  await fixture(`<ds-input id="t" aria-label="Name" style="position:absolute;left:600px;top:400px;width:200px"></ds-input><ds-tooltip id="tip" for="t">Shown on invoices</ds-tooltip>`);
  await page.mouse.move(5, 300);
  await page.waitForTimeout(450);
  await page.mouse.click(700, 420);
  await page.waitForTimeout(200);
  const pressed = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, focused: document.activeElement.id }));
  check('tooltip-qa-6: a mouse click into a text field focuses it but does not open the tooltip (a text field is always focus-visible)', !pressed.shown && pressed.focused === 't', JSON.stringify(pressed));
  await page.mouse.move(5, 300);
  await page.evaluate(() => document.activeElement.blur());
  await page.waitForTimeout(400);
  await page.evaluate(() => document.getElementById('before').focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(60);
  check('…and Tab into the same field does', await shown(), '');
}
{
  await fixture(`${BTN('t', 'left:300px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`, { anchored: false });
  await page.evaluate(() => { document.getElementById('t').style.left = '900px'; });
  await page.waitForTimeout(120);
  const g = await geo();
  check('tooltip-qa-7: a script-placed bubble follows the trigger when it moves, and the arrow stays on it', near(g.b.cx, g.t.cx, 2) && near(g.a.cx, g.t.cx, 2), JSON.stringify({ b: g.b.cx, t: g.t.cx, a: g.a.cx }));
  await fixture(`${BTN('t', 'left:300px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`, { anchored: true });
  await page.evaluate(() => { document.getElementById('t').style.left = '900px'; });
  await page.waitForTimeout(120);
  const h = await geo();
  check('…and so does an anchored one', near(h.b.cx, h.t.cx, 2) && near(h.a.cx, h.t.cx, 2), JSON.stringify({ b: h.b.cx, t: h.t.cx, a: h.a.cx }));
  await fixture(`<div style="height:3000px"></div>${BTN('t', 'left:600px;top:200px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
  await page.evaluate(() => document.getElementById('before').focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(60);
  const openFirst = await shown();
  await page.evaluate(() => window.scrollTo(0, 2000));
  await page.waitForTimeout(150);
  check('tooltip-qa-12: when the trigger scrolls out of the viewport the tooltip closes instead of staying pinned at the edge', openFirst && !(await shown()), String(openFirst));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  check('tooltip-qa-12: …and it comes back with the trigger while the trigger still has keyboard focus', await shown(), '');
  await page.evaluate(() => window.scrollTo(0, 2000));
  await page.waitForTimeout(150);
  await page.evaluate(() => document.activeElement.blur());
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  check('…but not if the focus left while it was away', !(await shown()), '');
  await page.hover('#t');
  await page.waitForTimeout(700);
  const hoverOpened = await shown();
  await page.evaluate(() => window.scrollTo(0, 2000));
  await page.waitForTimeout(200);
  await page.mouse.move(5, 300); // the pointer is somewhere else when the trigger comes back: a pointer resting on it would be a new hover
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  check('…and a tooltip that hover opened does not come back on its own', hoverOpened && !(await shown()), String(hoverOpened));
}
{
  await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(60);
  const esc = await page.evaluate(() => ({ shown: document.getElementById('tip').shown, open: document.getElementById('tip').hasAttribute('open') }));
  check('tooltip-qa-11: Escape on a tooltip opened from code clears open, so the attribute says what is on screen', !esc.shown && !esc.open, JSON.stringify(esc));
}
{
  const warnings = [];
  const onConsole = (m) => { if (m.type() === 'warning') warnings.push(m.text()); };
  page.on('console', onConsole);
  await open(`${PREFIX}icon-button`);
  await open(`${PREFIX}overview`);
  page.off('console', onConsole);
  check('tooltip-qa-9: the documented icon-only button with purpose="label" logs no "icon with no label" warning', !warnings.some((w) => /icon with no label/.test(w)), warnings.slice(0, 2).join(' | '));
}

// ---- 7c. QA run 3: the band near the edge, an id that moves, a trigger with no box --------------------------------------------------------------------------------------
for (const anchored of [true, false]) {
  const bad = [];
  for (const k of [30, 41, 44, 47, 50, 60, 80, 101, 108]) {
    await fixture(`${BTN('t', `left:600px;top:${k}px`)}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`, { anchored });
    const g = await geo();
    const tip = g.side === 'top' ? g.t.t - g.a.b : g.side === 'bottom' ? g.a.t - g.t.b : NaN;
    if (!(tip >= 7 && tip <= 9) || g.b.t < -0.5) bad.push(`top ${k}: side ${g.side}, arrow tip ${tip}`);
  }
  check(`tooltip-qa-24 (${anchored ? 'anchor positioning' : 'script'}): from 30 to 108 px under the top edge the arrow tip stays 8 px from the trigger (the ring is never touched): it goes below instead of being pushed onto the trigger`, bad.length === 0, bad.join(' | '));
}
{
  await fixture(`${BTN('t', 'left:300px;top:400px')}${BTN('u', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
  await page.evaluate(() => { const t = document.getElementById('t'), u = document.getElementById('u'); t.id = 'old'; u.id = 't'; document.body.appendChild(document.createElement('i')); });
  await page.waitForTimeout(150);
  const swapped = await page.evaluate(() => ({ old: document.getElementById('old').getAttribute('aria-describedby'), now: document.getElementById('t').getAttribute('aria-describedby') }));
  check('tooltip-qa-25: an id that moves to another element is followed: the old one is let go of, the new one is wired', swapped.old === null && swapped.now === 'tip', JSON.stringify(swapped));
}
{
  await fixture(`<span id="t" style="display:contents"><button id="inner" style="position:absolute;left:600px;top:400px">Copy</button></span><ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`);
  await page.evaluate(() => document.getElementById('before').focus());
  await page.keyboard.press('Tab');
  await page.waitForTimeout(150);
  check('tooltip-qa-26: a trigger with display: contents (no box of its own) still opens on keyboard focus', await shown(), '');
}

// ---- 7d. QA run 4: a jump in scroll, and a trigger as tall as the viewport ------------------------------------------------------------------------------------------------
for (const anchored of [true, false]) {
  const bad = [];
  for (const jump of [20, 60, 140]) {
    await fixture(`<div style="height:3000px"></div>${BTN('t', 'left:600px;top:500px')}<ds-tooltip id="tip" for="t">Copy link</ds-tooltip>`, { anchored });
    await page.evaluate(() => window.scrollTo(0, 100));
    await page.evaluate(() => document.getElementById('before').focus());
    await page.keyboard.press('Tab');
    await page.waitForTimeout(80);
    await page.evaluate((n) => window.scrollBy({ top: n, behavior: 'instant' }), jump);
    await page.waitForTimeout(150);
    const g = await geo();
    const tip = g.side === 'top' ? g.t.t - g.a.b : g.side === 'bottom' ? g.a.t - g.t.b : NaN;
    if (!(g.side === 'top' && tip >= 7 && tip <= 9 && near(g.a.cx, g.t.cx, 2))) bad.push(`jump ${jump}: side ${g.side}, tip ${tip}`);
  }
  check(`tooltip-qa-35 (${anchored ? 'anchor positioning' : 'script'}): after a sudden scroll jump of 20, 60 or 140 px the arrow points from the right side, 8 px from the trigger`, bad.length === 0, bad.join(' | '));
}
for (const anchored of [true, false]) {
  await page.setViewportSize({ width: 1000, height: 720 });
  await fixture(`<button id="t" style="position:absolute;left:300px;top:10px;width:60px;height:700px">Tall</button><ds-tooltip id="tip" for="t" placement="top" open>Copy link</ds-tooltip>`, { width: 1000, anchored });
  const g = await geo();
  const overlap = !(g.b.r <= g.t.l || g.b.l >= g.t.r || g.b.b <= g.t.t || g.b.t >= g.t.b);
  check(`tooltip-qa-36 (${anchored ? 'anchor positioning' : 'script'}): beside a trigger as tall as the viewport the bubble goes beside it, not onto it`, !overlap, JSON.stringify({ b: g.b, t: g.t, side: g.side }));
}

// ---- 8. the focus ring is never covered; the gap on every placement --------------------------------------------------------------------------------------------------
{
  const bad = [];
  for (const placement of ['top', 'bottom', 'start', 'end']) {
    await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" placement="${placement}">Copy link</ds-tooltip>`);
    await page.evaluate(() => document.getElementById('before').focus());
    await page.keyboard.press('Tab');
    await page.waitForTimeout(40);
    const g = await geo();
    const gap = { top: g.t.t - g.a.b, bottom: g.a.t - g.t.b, start: g.t.l - g.a.r, end: g.a.l - g.t.r }[placement];
    const bubble = { top: g.t.t - g.b.b, bottom: g.b.t - g.t.b, start: g.t.l - g.b.r, end: g.b.l - g.t.r }[placement];
    if (!(gap > 6 && bubble > gap)) bad.push(`${placement}: arrow tip ${gap}, bubble ${bubble}`);
  }
  check('with the trigger focused the arrow tip is more than 6 px from it (and the bubble further) on every placement, so the arrow never notches the ring', bad.length === 0, bad.join(' | '));
}

// ---- 9. the anchor-name is put back; nothing is left behind -------------------------------------------------------------------------------------------------------
await fixture(`<button id="t" style="anchor-name: --mine; position:absolute; left:600px; top:400px">Copy</button><ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
const during = await page.evaluate(() => document.getElementById('t').style.getPropertyValue('anchor-name'));
await page.evaluate(() => { document.getElementById('tip').open = false; });
await page.waitForTimeout(60);
const after = await page.evaluate(() => document.getElementById('t').style.getPropertyValue('anchor-name'));
await page.evaluate(() => { document.getElementById('tip').remove(); });
const left = await page.evaluate(() => ({ describedby: document.getElementById('t').getAttribute('aria-describedby'), anchor: document.getElementById('t').style.getPropertyValue('anchor-name') }));
check('the trigger gets anchor-name only while the tooltip is open, its own value comes back, and a removed tooltip leaves no aria-describedby behind', (supportsAnchor ? during !== '--mine' : true) && after === '--mine' && left.describedby === null && left.anchor === '--mine', JSON.stringify({ during, after, left }));

// ---- 10. forced colours, RTL, reduced motion, 320 px ----------------------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
const forced = await page.evaluate(() => { const tip = document.getElementById('tip'); const b = getComputedStyle(tip.shadowRoot.querySelector('.bubble')); return { w: b.borderTopWidth, style: b.borderTopStyle, color: b.borderTopColor, bg: b.backgroundColor, fg: b.color }; });
check('forced colours: the bubble has a visible 1 px border in a system colour', forced.w === '1px' && forced.style === 'solid' && forced.color !== 'rgba(0, 0, 0, 0)', JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

for (const anchored of [true, false]) {
  const bad = [];
  for (const placement of ['start', 'end']) {
    await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" placement="${placement}" open>Copy link</ds-tooltip>`, { dir: 'rtl', anchored });
    const g = await geo();
    const ok = placement === 'start' ? near(g.b.l, g.t.r + 13) && g.side === 'right' : near(g.b.r, g.t.l - 13) && g.side === 'left';
    if (!ok) bad.push(`${placement}: ${JSON.stringify({ b: g.b, t: g.t, side: g.side })}`);
  }
  check(`RTL (${anchored ? 'anchor positioning' : 'script'}): start is the right side of the trigger and end the left`, bad.length === 0, bad[0] ?? '');
}

await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
const reduced = await page.evaluate(() => getComputedStyle(document.getElementById('tip')).animationDuration);
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
await fixture(`${BTN('t', 'left:600px;top:400px')}<ds-tooltip id="tip" for="t" open>Copy link</ds-tooltip>`);
const motion = await page.evaluate(() => getComputedStyle(document.getElementById('tip')).animationDuration);
check('reduced motion: no fade (0 s); otherwise it fades over duration/fast (0.12 s)', /^0(\.0+)?m?s$/.test(reduced) && motion === '0.12s', JSON.stringify({ reduced, motion }));

for (const anchored of [true, false]) {
  await fixture(`${BTN('t', 'left:140px;top:300px')}<ds-tooltip id="tip" for="t" placement="top" open>A much longer hint that has to wrap over two or three lines because it is long</ds-tooltip>`, { width: 320, anchored });
  const g = await geo();
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(`320 px (${anchored ? 'anchor positioning' : 'script'}): a long label wraps inside the viewport, is at most 240 px wide and the page does not scroll sideways`, g.b.l >= 0 && g.b.r <= 320 && g.b.w <= 240.5 && g.b.h > 40 && over <= 0, JSON.stringify({ b: g.b, over }));
}

// ---- 11. every story fits 320 px, and every story has no console error --------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(80);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id} +${over}px`);
  }
  check(`every Tooltip story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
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

// ---- 12. axe with real contrast on every Tooltip story, with its first tooltip open, both themes ------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    await page.evaluate(() => { const t = document.querySelector('ds-tooltip'); t.open = true; return t.updateComplete; });
    await page.waitForTimeout(250);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Tooltip story (${STORIES.length}), the first tooltip open · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ntooltip browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
