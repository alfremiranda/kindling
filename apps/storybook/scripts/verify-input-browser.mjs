#!/usr/bin/env node
// Real-browser battery for <ds-input> against the built Storybook (storybook-static, served on STORYBOOK_URL). Same reason
// as verify-select-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no `:hover` /
// `:focus-visible` / `:has()` / `@media`, no typing and no accessibility tree, and an input is the component where those
// are most of the behaviour.
//
// Covers (input.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for every state in
// both modes, real hover, real keyboard focus and the F13a ring, Tab order input → clear → out, sizes, padding, gap, icon,
// text style and clear inset from tokens, real typing and ds-input / ds-change / ds-clear, clear returns focus, disabled
// keeps focus and blocks typing (R8), read-only blocks typing and keeps focus, form participation (name, value, Enter
// submits, required and type mismatch block it, reset), the Escape rule, width independent of the value, long-value
// overflow, the F28 hit-area extender at two widths and a click on it, reduced motion (nothing animates), the full
// accessibility tree inside a ds-field (one named control, the label as its name, the message as its description, invalid
// while the field is), and axe with real contrast on every Input story in both themes.
//
// Story ids come from storybook-static/index.json, so a new Input story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, named, singleAnnouncementProblems, summarise } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const INPUT_STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-input--'))
  .map((e) => e.id.slice('atoms-input--'.length));
if (INPUT_STORIES.length === 0) {
  console.error('verify-input-browser: no atoms-input--* stories in storybook-static/index.json — was Storybook built?');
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
const throttle = Number(process.env.CPU_THROTTLE ?? 1);
if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-input');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-input')].map((s) => s.updateComplete));
  }, theme);
};

/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 260) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-input--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;">${html}</div>`;
  }, [html, boxWidth]);
  await page.evaluate(() => Promise.all([...document.querySelectorAll('ds-input,ds-field')].map((s) => s.updateComplete)));
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-input,ds-field')].map((s) => s.updateComplete)));

// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture('', theme);
  const out = await page.evaluate(async () => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = ''; probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-input-${n}`).trim());
    const host = document.getElementById('fx');
    const bad = [];
    let n = 0;
    const cases = [
      ['default', {}, { bg: 'background-default', bd: 'border-default', ph: 'foreground-placeholder', ic: 'icon-default' }],
      ['filled', { value: 'ana' }, { bg: 'background-default', bd: 'border-filled', fg: 'foreground-value', ic: 'icon-default' }],
      ['error', { invalid: true }, { bg: 'background-default', bd: 'border-error', ph: 'foreground-placeholder' }],
      ['disabled', { disabled: true }, { bg: 'background-disabled', bd: 'border-disabled', ph: 'foreground-disabled', ic: 'icon-disabled' }],
      ['disabled+filled', { disabled: true, value: 'ana' }, { bg: 'background-disabled', bd: 'border-disabled', fg: 'foreground-disabled', ic: 'icon-disabled' }],
      ['read-only', { readonly: true, value: 'ana' }, { bg: 'background-readonly', bd: 'border-readonly', fg: 'foreground-value' }],
      ['read-only+disabled', { readonly: true, disabled: true, value: 'ana' }, { bg: 'background-disabled', bd: 'border-disabled' }],
    ];
    for (const [name, props, want] of cases) {
      const el = document.createElement('ds-input');
      el.ariaLabel = 'x';
      el.placeholder = 'ana@company.com';
      el.leadingIcon = true;
      el.innerHTML = '<ds-icon slot="leading" name="search"></ds-icon>';
      Object.assign(el, props);
      host.appendChild(el);
      await el.updateComplete;
      const box = el.shadowRoot.querySelector('.root');
      const input = el.shadowRoot.querySelector('input');
      const cs = getComputedStyle(box);
      const got = {
        bg: cs.backgroundColor,
        bd: cs.borderTopColor,
        fg: getComputedStyle(input).color,
        ph: getComputedStyle(input, '::placeholder').color,
        ic: toRgb(getComputedStyle(el.shadowRoot.querySelector('.leading')).getPropertyValue('--ds-icon-foreground-default').trim()),
      };
      for (const k of Object.keys(want)) { n++; if (got[k] !== tok(want[k])) bad.push(`${name}/${k}: got ${got[k]} want ${tok(want[k])}`); }
      el.remove();
    }
    return { bad, n };
  });
  check(`computed colours equal the input/* tokens in every state · ${theme}`, out.bad.length === 0 && out.n > 20, `${out.n} comparisons${out.bad.length ? ' · ' + out.bad.slice(0, 3).join(' | ') : ''}`);
}

// ---- 2. real hover, real keyboard focus and the ring, Tab order --------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture('<button id="before">before</button><ds-input id="a" value="ana" placeholder="x"></ds-input><button id="after">after</button>', theme);
  await page.evaluate(() => { document.getElementById('a').ariaLabel = 'Email'; });
  await upd();
  const tokens = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const root = getComputedStyle(document.documentElement);
    const conv = (n) => { probe.style.color = root.getPropertyValue(n).trim(); return getComputedStyle(probe).color; };
    return { hover: conv('--ds-input-border-hover'), focus: conv('--ds-input-border-focus'), filled: conv('--ds-input-border-filled'), ring: conv('--ds-color-action-primary-focus') };
  });
  const box = await page.locator('ds-input').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(250); // the border transitions over duration/fast (120ms)
  const hovered = await page.evaluate(() => getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.root')).borderTopColor);
  check(`real hover on a filled input resolves input/border/hover, not input/border/filled · ${theme}`, hovered === tokens.hover && hovered !== tokens.filled, `${hovered} vs ${tokens.hover}`);
  await page.mouse.move(0, 0);
  await page.focus('#before');
  await page.keyboard.press('Tab');
  await page.waitForTimeout(250);
  const f = await page.evaluate(() => {
    const el = document.getElementById('a');
    const box = el.shadowRoot.querySelector('.root');
    const cs = getComputedStyle(box);
    return { active: el.shadowRoot.activeElement?.localName, bd: cs.borderTopColor, ow: cs.outlineWidth, os: cs.outlineStyle, oc: cs.outlineColor, oo: cs.outlineOffset };
  });
  check(`Tab into the input: focus border and the F13a ring (3px, offset 3px, color/action/primary/focus) · ${theme}`, f.active === 'input' && f.bd === tokens.focus && f.ow === '3px' && f.os === 'solid' && f.oc === tokens.ring && f.oo === '3px', JSON.stringify(f));
  await page.keyboard.press('Tab');
  const second = await page.evaluate(() => document.getElementById('a').shadowRoot.activeElement?.getAttribute('aria-label'));
  check(`Tab again reaches the clear button · ${theme}`, second === 'Clear', String(second));
  await page.keyboard.press('Tab');
  check(`Tab once more leaves the component · ${theme}`, await page.evaluate(() => document.activeElement?.id === 'after'));
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  check(`Shift+Tab walks back clear → input · ${theme}`, await page.evaluate(() => document.getElementById('a').shadowRoot.activeElement?.localName === 'input'));
}

// ---- 3. sizes, padding, gap, icon, text style, clear inset from tokens -------------------------------------------------
await fixture('', 'light');
const sizes = await page.evaluate(async () => {
  const root = getComputedStyle(document.documentElement);
  const num = (n) => Number(root.getPropertyValue(n).trim());
  const host = document.getElementById('fx');
  const bad = [];
  const want = {
    sm: { h: num('--ds-size-component-sm'), pad: num('--ds-spacing-inline-md'), gap: num('--ds-spacing-inline-xs'), ico: num('--ds-size-icon-sm'), fs: num('--ds-typography-size-body-sm'), lh: num('--ds-typography-line-height-body-sm'), padClear: num('--ds-spacing-inline-xs') },
    md: { h: num('--ds-size-component-md'), pad: num('--ds-spacing-inline-lg'), gap: num('--ds-spacing-inline-sm'), ico: num('--ds-size-icon-md'), fs: num('--ds-typography-size-body-md'), lh: num('--ds-typography-line-height-body-md'), padClear: num('--ds-spacing-inline-sm') },
    lg: { h: num('--ds-size-component-lg'), pad: num('--ds-spacing-inline-xl'), gap: num('--ds-spacing-inline-sm'), ico: num('--ds-size-icon-lg'), fs: num('--ds-typography-size-body-md'), lh: num('--ds-typography-line-height-body-md'), padClear: num('--ds-spacing-inline-sm') },
  };
  const clear = num('--ds-size-component-xs');
  const rad = num('--ds-radius-control');
  for (const size of ['sm', 'md', 'lg']) {
    const el = document.createElement('ds-input');
    el.size = size; el.ariaLabel = 'x'; el.leadingIcon = true;
    el.innerHTML = '<ds-icon slot="leading" name="search"></ds-icon>';
    host.appendChild(el);
    await el.updateComplete;
    const box = el.shadowRoot.querySelector('.root');
    const input = el.shadowRoot.querySelector('input');
    const cs = getComputedStyle(box), ics = getComputedStyle(input);
    const w = want[size];
    const icon = el.querySelector('ds-icon').getBoundingClientRect();
    const got = { h: box.getBoundingClientRect().height, padL: parseFloat(cs.paddingLeft), padR: parseFloat(cs.paddingRight), padV: parseFloat(cs.paddingTop), gap: parseFloat(cs.columnGap), rad: parseFloat(cs.borderTopLeftRadius), bw: parseFloat(cs.borderTopWidth), fs: parseFloat(ics.fontSize), lh: parseFloat(ics.lineHeight), icoW: icon.width, icoH: icon.height };
    const exp = { h: w.h, padL: w.pad, padR: w.pad, padV: 0, gap: w.gap, rad, bw: 1, fs: w.fs, lh: w.lh, icoW: w.ico, icoH: w.ico };
    for (const k of Object.keys(exp)) if (Math.abs(got[k] - exp[k]) > 0.51) bad.push(`${size}/${k}: got ${got[k]} want ${exp[k]}`);
    // with a value the clear button shows: 24 square, glyph size/icon/sm, and the end inset drops
    el.value = 'ana';
    await el.updateComplete;
    const btn = el.shadowRoot.querySelector('button.clear');
    const b = btn.getBoundingClientRect();
    const g = btn.querySelector('ds-icon').getBoundingClientRect();
    const padR = parseFloat(getComputedStyle(box).paddingRight);
    const rt = box.getBoundingClientRect().right - parseFloat(cs.borderRightWidth) - b.right;
    if (Math.abs(b.width - clear) > 0.51 || Math.abs(b.height - clear) > 0.51) bad.push(`${size}/clear box ${b.width}x${b.height} want ${clear}`);
    if (Math.abs(g.width - num('--ds-size-icon-sm')) > 0.51) bad.push(`${size}/clear glyph ${g.width}`);
    if (Math.abs(padR - w.padClear) > 0.51) bad.push(`${size}/padding-end with clear ${padR} want ${w.padClear}`);
    if (Math.abs(rt - w.padClear) > 0.51) bad.push(`${size}/clear sits ${rt}px from the inner edge, want ${w.padClear}`);
    if (Math.abs(parseFloat(getComputedStyle(btn).borderTopLeftRadius) - rad) > 0.51) bad.push(`${size}/clear radius`);
    el.remove();
  }
  return bad;
});
check('sizes: height, padding, gap, icon, text style, radius, border, clear box and clear inset all come from tokens', sizes.length === 0, sizes.slice(0, 4).join(' | '));

// ---- 4. real typing, events, clear, commit ----------------------------------------------------------------------------
await fixture('<ds-input id="a"></ds-input>');
await page.evaluate(() => {
  const el = document.getElementById('a');
  el.ariaLabel = 'Email';
  window.__log = [];
  for (const t of ['ds-input', 'ds-change', 'ds-clear', 'input', 'change']) el.addEventListener(t, (e) => window.__log.push(`${t}:${JSON.stringify(e.detail ?? null)}`));
});
await upd();
await page.click('ds-input');
await page.keyboard.type('ana');
let st = await page.evaluate(() => ({ value: document.getElementById('a').value, log: window.__log.slice(), clear: !!document.getElementById('a').shadowRoot.querySelector('button.clear') }));
check('typing updates value, dispatches ds-input per edit and the native input event, and shows the clear button', st.value === 'ana' && st.log.filter((l) => l.startsWith('ds-input')).length === 3 && st.log.filter((l) => l.startsWith('input:')).length === 3 && st.clear, JSON.stringify(st.log));
await page.keyboard.press('Tab'); // to the clear button: leaving the input commits
st = await page.evaluate(() => ({ log: window.__log.filter((l) => l.startsWith('ds-change') || l === 'change:null') }));
check('leaving the field commits: ds-change once with the value; the native change does not leave the component', st.log.length === 1 && st.log[0] === 'ds-change:{"value":"ana"}', JSON.stringify(st.log));
await page.evaluate(() => { window.__log.length = 0; });
await page.keyboard.press('Enter'); // activates the focused clear button
st = await page.evaluate(() => { const el = document.getElementById('a'); return { value: el.value, inner: el.shadowRoot.querySelector('input').value, active: el.shadowRoot.activeElement?.localName, log: window.__log.slice(), clear: !!el.shadowRoot.querySelector('button.clear') }; });
check('the clear button (Enter) empties the field, returns focus to the input, and dispatches ds-clear, ds-input and ds-change', st.value === '' && st.inner === '' && st.active === 'input' && st.log.includes('ds-clear:{}') && st.log.includes('ds-input:{"value":""}') && st.log.includes('ds-change:{"value":""}') && !st.clear, JSON.stringify(st));
const mouseClear = await page.evaluate(async () => {
  const el = document.getElementById('a');
  el.value = 'ana'; await el.updateComplete;
  const btn = el.shadowRoot.querySelector('button.clear');
  const r = btn.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
});
await page.mouse.click(mouseClear.x, mouseClear.y);
check('clicking the clear button with the mouse empties the field and returns focus to the input', await page.evaluate(() => { const el = document.getElementById('a'); return el.value === '' && el.shadowRoot.activeElement?.localName === 'input'; }));

// ---- 5. Escape, disabled and read-only ---------------------------------------------------------------------------------
await fixture('<ds-input id="a" value="ana"></ds-input>');
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'Email'; });
await upd();
await page.click('#a input');
await page.keyboard.press('Escape');
check('Escape in a type=text input leaves the value alone', await page.evaluate(() => document.getElementById('a').value === 'ana'));

await fixture('<button id="before">b</button><ds-input id="a" value="ana" disabled></ds-input><button id="after">a</button>');
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'Email'; window.__n = 0; document.getElementById('a').addEventListener('ds-input', () => window.__n++); });
await upd();
await page.focus('#before');
await page.keyboard.press('Tab');
await page.keyboard.type('zzz');
await page.keyboard.press('Backspace');
const dis = await page.evaluate(() => { const el = document.getElementById('a'); const i = el.shadowRoot.querySelector('input'); return { active: el.shadowRoot.activeElement === i, value: el.value, inner: i.value, n: window.__n, aria: i.getAttribute('aria-disabled'), native: i.disabled, clear: !!el.shadowRoot.querySelector('button.clear') }; });
check('disabled (R8): Tab focuses it, typing and Backspace change nothing, no ds-input, aria-disabled and no native disabled, no clear button', dis.active && dis.value === 'ana' && dis.inner === 'ana' && dis.n === 0 && dis.aria === 'true' && dis.native === false && !dis.clear, JSON.stringify(dis));
const dfocus = await page.evaluate(() => { const el = document.getElementById('a'); const cs = getComputedStyle(el.shadowRoot.querySelector('.root')); const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ds-input-border-disabled').trim(); return { bd: cs.borderTopColor, want: getComputedStyle(probe).color, ow: cs.outlineWidth }; });
check('a focused disabled input keeps the disabled border and still draws the ring (precedence[0], R8)', dfocus.bd === dfocus.want && dfocus.ow === '3px', JSON.stringify(dfocus));
await page.keyboard.press('Tab');
check('disabled: the next Tab leaves it (one tab stop, not a trap)', await page.evaluate(() => document.activeElement?.id === 'after'));

await fixture('<ds-input id="a" value="ana" readonly></ds-input>');
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'Email'; });
await upd();
await page.focus('#a');
await page.keyboard.press('End');
await page.keyboard.type('zzz');
const ro = await page.evaluate(() => { const el = document.getElementById('a'); const i = el.shadowRoot.querySelector('input'); i.select(); return { focused: el.shadowRoot.activeElement === i, value: el.value, ro: i.readOnly, sel: i.selectionEnd - i.selectionStart, clear: !!el.shadowRoot.querySelector('button.clear') }; });
check('read-only: focusable, typing changes nothing, the text is selectable, no clear button', ro.focused && ro.value === 'ana' && ro.ro && ro.sel === 3 && !ro.clear, JSON.stringify(ro));

// ---- 6. forms: name, value, Enter submits, required and type mismatch block it, reset ------------------------------------
await fixture('<form id="f"><ds-input id="e" name="email" type="email" value="ana@company.com"></ds-input><ds-input id="r" name="who" required></ds-input><button id="go" type="submit">Go</button></form>');
await page.evaluate(() => { document.getElementById('e').ariaLabel = 'Email'; document.getElementById('r').ariaLabel = 'Name'; window.__sub = 0; window.__inv = 0; const f = document.getElementById('f'); f.addEventListener('submit', (e) => { e.preventDefault(); window.__sub++; }); f.addEventListener('invalid', () => window.__inv++, true); });
await upd();
await page.evaluate(() => { window.__order = []; window.__clicks = 0; const f = document.getElementById('f'); for (const id of ['e', 'r']) document.getElementById(id).addEventListener('ds-change', () => window.__order.push('ds-change')); document.getElementById('go').addEventListener('click', () => window.__clicks++); f.addEventListener('submit', (e) => window.__order.push('submit:' + (e.submitter?.id ?? 'none'))); });
await page.focus('#e');
await page.keyboard.press('Enter');
await page.waitForTimeout(60);
let fs = await page.evaluate(() => ({ sub: window.__sub, inv: window.__inv, valid: document.getElementById('f').checkValidity() }));
check('Enter in an input of a form requests the submit; an empty required one blocks it and the form fires invalid', fs.sub === 0 && fs.inv >= 1 && fs.valid === false, JSON.stringify(fs));
await page.focus('#r');
await page.keyboard.type('Ana');
await page.evaluate(() => { window.__sub = 0; window.__order.length = 0; window.__clicks = 0; });
await page.keyboard.press('Enter');
await page.waitForTimeout(60);
fs = await page.evaluate(() => { const fd = new FormData(document.getElementById('f')); return { sub: window.__sub, email: fd.get('email'), who: fd.get('who') }; });
check('with every field valid, Enter submits once and FormData carries each value under its name', fs.sub === 1 && fs.email === 'ana@company.com' && fs.who === 'Ana', JSON.stringify(fs));
check('Enter clicks the default button, which becomes the submitter, and submits after ds-change, as a native input does', await page.evaluate(() => window.__order.join(',') === 'ds-change,submit:go' && window.__clicks === 1), await page.evaluate(() => `${window.__order.join(',')} clicks=${window.__clicks}`));
await page.evaluate(() => { window.__order.length = 0; window.__clicks = 0; document.getElementById('go').addEventListener('click', (e) => e.preventDefault(), { once: true }); });
await page.focus('#r'); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
check('a click handler that cancels the default button cancels the Enter submit, as native', await page.evaluate(() => !window.__order.some((o) => o.startsWith('submit')) && window.__clicks === 1), await page.evaluate(() => window.__order.join(',')));
await page.evaluate(() => { window.__order.length = 0; document.getElementById('r').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); }, { once: true }); });
await page.focus('#r'); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
check('a listener that cancels the Enter keydown cancels the submit, as native', await page.evaluate(() => !window.__order.some((o) => o.startsWith('submit'))), await page.evaluate(() => window.__order.join(',')));
await fixture('<form id="f2"><ds-input id="p" name="p"></ds-input><ds-input id="q" name="q"></ds-input></form>');
await page.evaluate(() => { window.__s2 = 0; document.getElementById('f2').addEventListener('submit', (e) => { e.preventDefault(); window.__s2++; }); document.getElementById('p').ariaLabel = 'p'; document.getElementById('q').ariaLabel = 'q'; });
await upd();
await page.focus('#p'); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
check('two fields and no submit button: Enter does not submit, as a native form', await page.evaluate(() => window.__s2 === 0));
await fixture('<form id="f3"><ds-input id="p" name="p"></ds-input></form>');
await page.evaluate(() => { window.__s3 = 0; document.getElementById('f3').addEventListener('submit', (e) => { e.preventDefault(); window.__s3++; }); document.getElementById('p').ariaLabel = 'p'; });
await upd();
await page.focus('#p'); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
check('one field and no submit button: Enter submits, as a native form', await page.evaluate(() => window.__s3 === 1));
await fixture('<form id="f"><ds-input id="e" name="email" type="email" value="ana@company.com"></ds-input><ds-input id="r" name="who" required></ds-input><button id="go" type="submit">Go</button></form>');
await page.evaluate(() => { document.getElementById('e').ariaLabel = 'Email'; document.getElementById('r').ariaLabel = 'Name'; });
await upd();
await page.fill('#e input', 'not-an-email');
fs = await page.evaluate(() => { const el = document.getElementById('e'); return { typeMismatch: el.validity.typeMismatch, valid: el.checkValidity(), msg: el.validationMessage.length > 0 }; });
check('type=email with text that is not an email is a type mismatch to the form, with the browser\'s own message', fs.typeMismatch && !fs.valid && fs.msg, JSON.stringify(fs));
await page.evaluate(() => document.getElementById('f').reset());
await upd();
check('form reset restores the initial value and empties the one typed from nothing', await page.evaluate(() => document.getElementById('e').value === 'ana@company.com' && document.getElementById('r').value === ''));
await fixture('<form><ds-input id="d" name="x" value="v" disabled></ds-input></form>');
check('a disabled input contributes nothing to the form', await page.evaluate(() => !new FormData(document.querySelector('form')).has('x')));

await fixture('<ds-input id="n" type="number" value="3"></ds-input>');
await page.evaluate(() => { document.getElementById('n').ariaLabel = 'Quantity'; });
await upd();
check('type=number: the browser spin buttons are removed (the clear button is the one affordance)', await page.evaluate(() => getComputedStyle(document.getElementById('n').shadowRoot.querySelector('input')).appearance === 'textfield'));

// ---- 7. width independent of the value, long-value overflow, 320px reflow ----------------------------------------------
await fixture('<ds-input id="a"></ds-input>', 'light', 1400, 180);
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'x'; });
await upd();
const w0 = await page.evaluate(() => document.getElementById('a').getBoundingClientRect().width);
await page.click('#a');
await page.keyboard.type('a value that is a good deal longer than the box it is typed into, by design');
const w1 = await page.evaluate(() => { const el = document.getElementById('a'); const box = el.shadowRoot.querySelector('.root'); const fx = document.getElementById('fx'); return { w: el.getBoundingClientRect().width, boxW: box.getBoundingClientRect().width, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, fxW: fx.getBoundingClientRect().width }; });
check('a long value never changes the control\'s width and never overflows its container or the page', w1.w === w0 && w1.boxW <= w1.w && w1.sw <= w1.cw, JSON.stringify({ w0, ...w1 }));
await fixture('<div style="display:grid;gap:16px"><ds-input id="a" leading-icon value="ana@company.com"><ds-icon slot="leading" name="search"></ds-icon></ds-input></div>', 'light', 320, 224);
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'x'; });
await upd();
check('320px: no horizontal scroll with a leading icon and a clear button', await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));

// ---- 8. F28 hit-area extender at two widths ----------------------------------------------------------------------------
for (const [width, extends44] of [[834, true], [1400, false]]) {
  await fixture('<ds-input id="s" size="sm"></ds-input><div style="height:40px"></div><ds-input id="m"></ds-input><div style="height:40px"></div><ds-input id="l" size="lg"></ds-input>', 'light', width);
  await page.evaluate(() => { for (const id of ['s', 'm', 'l']) document.getElementById(id).ariaLabel = id; });
  await upd();
  const hit = await page.evaluate(() => {
    const touch = Number(getComputedStyle(document.documentElement).getPropertyValue('--ds-size-touch-target'));
    return { touch, ...Object.fromEntries(['s', 'm', 'l'].map((id) => { const box = document.getElementById(id).shadowRoot.querySelector('.root'); const a = getComputedStyle(box, '::after'); return [id, { content: a.content, h: parseFloat(a.height) }]; })) };
  });
  const ok = extends44 ? hit.s.h >= hit.touch - 0.5 && hit.m.h >= hit.touch - 0.5 && hit.l.h >= 48 - 0.5 && hit.s.content === '""' : hit.s.content === 'none' && hit.m.content === 'none';
  check(`hit area at ${width}px: ${extends44 ? 'sm and md reach size/touch/target, lg is already 48' : 'no extender on desktop'}`, ok, JSON.stringify(hit));
  if (extends44) {
    const target = await page.evaluate(() => { const r = document.getElementById('m').shadowRoot.querySelector('.root').getBoundingClientRect(); return { x: r.x + 40, y: r.y - 1.5 }; });
    await page.mouse.click(target.x, target.y);
    check('a click on the extender (just above the box) focuses the input', await page.evaluate(() => document.getElementById('m').shadowRoot.activeElement?.localName === 'input'));
  }
}

// ---- 9. reduced motion: nothing animates ------------------------------------------------------------------------------
for (const rm of ['reduce', 'no-preference']) {
  await page.emulateMedia({ reducedMotion: rm });
  await fixture('<ds-input id="a" value="ana"></ds-input>');
  const m = await page.evaluate(() => { const box = document.getElementById('a').shadowRoot.querySelector('.root'); const cs = getComputedStyle(box); const clear = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('button.clear')); return { dur: cs.transitionDuration, prop: cs.transitionProperty, anim: cs.animationName, cdur: clear.transitionDuration, canim: clear.animationName }; });
  const want = rm === 'reduce' ? /^0s$/ : /^0\.12s$/;
  check(`motion · ${rm}: the box transitions border-color and background-color over duration/fast (${rm === 'reduce' ? 'instant' : '120ms'}); nothing animates, the clear button has no transition`, want.test(m.dur) && m.prop === 'border-color, background-color' && m.anim === 'none' && /^0s$/.test(m.cdur) && m.canim === 'none', JSON.stringify(m));
}
await page.emulateMedia({ reducedMotion: 'no-preference' });

// ---- 10. the accessibility tree inside a ds-field ------------------------------------------------------------------------
for (const [label, fieldAttrs, wantDesc, wantInvalid] of [
  ['helper text', 'label="Email" message="We only use it to send the receipt."', 'We only use it to send the receipt.', undefined],
  ['required + error', 'label="Email" required invalid message="Enter an email like ana@company.com."', 'Enter an email like ana@company.com.', 'true'],
]) {
  await fixture(`<ds-field id="f" ${fieldAttrs}><ds-input id="a" type="email" value="ana@company"></ds-input></ds-field>`);
  await upd();
  const tree = await readTree(cdp);
  const problems = singleAnnouncementProblems(tree, 2); // the textbox and the clear button
  const box = tree.find((n) => n.role === 'textbox' && !n.ignored);
  const clear = tree.find((n) => n.role === 'button' && n.name === 'Clear' && !n.ignored);
  const ok = problems.length === 0 && box?.name === 'Email' && box?.desc === wantDesc && (box?.invalid ?? 'false') === (wantInvalid ?? 'false') && !!clear;
  check(`ds-field + ds-input · ${label}: one textbox named by the label, described by the message, ${wantInvalid ? 'invalid, ' : ''}and a named Clear button, no second node`, ok, ok ? '' : `${problems.join('; ')} ${summarise(tree)}`);
}
await fixture('<ds-input id="a" ariaLabel="x"></ds-input>');
await page.evaluate(() => { const el = document.getElementById('a'); el.ariaLabel = 'Standalone'; });
await upd();
{
  const tree = await readTree(cdp);
  const problems = singleAnnouncementProblems(tree, 1);
  const box = tree.find((n) => n.role === 'textbox' && !n.ignored);
  check('a standalone ds-input named by the ariaLabel property is exactly one focusable textbox and no clear button while empty', problems.length === 0 && box?.name === 'Standalone', problems.join('; '));
}

// ---- 11. a failed submit inside a field: no popup, the field goes to Error with the browser's own message ----------------
await fixture('<form id="f"><ds-field id="fld" label="Email" required><ds-input id="a" type="email"></ds-input></ds-field><button id="go" type="submit">Go</button></form>');
await upd();
await page.click('#go');
await page.waitForTimeout(80);
const fe = await page.evaluate(() => { const f = document.getElementById('fld'); const i = document.getElementById('a'); return { invalid: f.invalid, ariaInvalid: i.shadowRoot.querySelector('input').getAttribute('aria-invalid'), focused: i.shadowRoot.activeElement?.localName === 'input', msg: i.validationMessage.length > 0 }; });
check('a failed submit inside ds-field: the field enters Error, the input exposes aria-invalid, focus goes to the input', fe.invalid && fe.ariaInvalid === 'true' && fe.focused && fe.msg, JSON.stringify(fe));

// ---- 12. forced-state stories ---------------------------------------------------------------------------------------------
for (const [id, want] of [['hover', 'hover'], ['focus', 'focus']]) {
  await open(`atoms-input--${id}`);
  await page.waitForTimeout(80);
  const r = await page.evaluate(() => {
    const el = document.querySelector('ds-input');
    const box = el.shadowRoot.querySelector('.root');
    const root = getComputedStyle(document.documentElement);
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    const cs = getComputedStyle(box);
    return { bd: cs.borderTopColor, force: (box.getAttribute('data-force') ?? el.shadowRoot.querySelector('input').getAttribute('data-force')), ow: cs.outlineWidth, hover: conv(root.getPropertyValue('--ds-input-border-hover').trim()), focus: conv(root.getPropertyValue('--ds-input-border-focus').trim()) };
  });
  const ok = r.force === want && r.bd === r[want] && (want === 'focus' ? r.ow === '3px' : true);
  check(`${id} story forces the ${want} tokens${want === 'focus' ? ' and the ring' : ''}`, ok, JSON.stringify(r));
}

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

// ---- 13. axe with real contrast on every Input story, both themes -----------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of INPUT_STORIES) {
    await open(`atoms-input--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Input story (${INPUT_STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

// ---- 14. constraints: maxlength is allowed to be passed; the native ones are enforced --------------------------------------
await fixture('<ds-input id="a" ariaLabel="a" maxlength="5"></ds-input><ds-input id="n" ariaLabel="n" type="number" min="1" max="10" step="2"></ds-input><ds-input id="p" ariaLabel="p" pattern="[a-z]+" minlength="3" inputmode="numeric"></ds-input>');
await page.evaluate(() => document.getElementById('a').shadowRoot.querySelector('input').focus());
await page.keyboard.type('abcdefgh');
const mx = await page.evaluate(() => { const a = document.getElementById('a'); return { value: a.value, valid: a.checkValidity(), tooLong: a.validity.tooLong, aria: a.shadowRoot.querySelector('input').getAttribute('aria-invalid') }; });
check('typing 8 characters into maxlength 5 keeps all 8, is tooLong and shows the error border when standalone', mx.value === 'abcdefgh' && !mx.valid && mx.tooLong && mx.aria === 'true', JSON.stringify(mx));
const nat = await page.evaluate(async () => {
  // `validity` is a live object: read the flags at once, before the next value replaces them.
  const set = async (id, v) => { const el = document.getElementById(id); const input = el.shadowRoot.querySelector('input'); input.value = v; input.dispatchEvent(new Event('input', { bubbles: true, composed: true })); await el.updateComplete; const { rangeUnderflow, rangeOverflow, stepMismatch, tooShort, patternMismatch, valid } = el.validity; return { rangeUnderflow, rangeOverflow, stepMismatch, tooShort, patternMismatch, valid }; };
  const n0 = await set('n', '0'); const n1 = await set('n', '11'); const n2 = await set('n', '4'); const n3 = await set('n', '5');
  const p0 = await set('p', 'ab'); const p1 = await set('p', 'ABC');
  return { under: n0.rangeUnderflow, over: n1.rangeOverflow, stepBad: n2.stepMismatch, stepOk: n3.stepMismatch === false && n3.valid, tooShort: p0.tooShort || p0.patternMismatch, mismatch: p1.patternMismatch, mode: document.getElementById('p').shadowRoot.querySelector('input').getAttribute('inputmode') };
});
check('the native constraints reach the input and its validity: min, max, step, minlength, pattern; inputmode is passed', nat.under && nat.over && nat.stepBad && nat.stepOk && nat.mismatch && nat.mode === 'numeric', JSON.stringify(nat));

// minlength is only a native error for text a person typed: real keys, then a real submit (input-qa-17)
await fixture('<form id="f"><ds-input id="m" ariaLabel="m" name="m" minlength="3"></ds-input><button id="go" type="submit">Go</button></form>');
await page.evaluate(() => { window.__sub = 0; document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__sub++; }); });
await page.evaluate(() => document.getElementById('m').shadowRoot.querySelector('input').focus());
await page.keyboard.type('ab');
const ms = await page.evaluate(() => { const m = document.getElementById('m'); return { tooShort: m.validity.tooShort, valid: m.checkValidity() }; });
await page.click('#go');
await page.waitForTimeout(60);
check('typing "ab" into minlength 3 is tooShort and blocks the submit', ms.tooShort && !ms.valid && (await page.evaluate(() => window.__sub)) === 0, JSON.stringify(ms));
await page.evaluate(() => document.getElementById('m').shadowRoot.querySelector('input').focus());
await page.keyboard.type('c');
await page.click('#go');
await page.waitForTimeout(60);
check('one more character makes it valid and the form submits', (await page.evaluate(() => window.__sub)) === 1);
await fixture('<ds-input id="e" ariaLabel="e" maxlength=""></ds-input><ds-input id="n" ariaLabel="n" maxlength="-1"></ds-input>');
await page.evaluate(() => document.getElementById('e').shadowRoot.querySelector('input').focus());
await page.keyboard.type('abc');
const lim = await page.evaluate(() => ({ empty: document.getElementById('e').checkValidity(), neg: document.getElementById('n').checkValidity() }));
check('maxlength="" and maxlength="-1" are no limit, as they are natively', lim.empty && lim.neg, JSON.stringify(lim));

// input-qa-21 / -22: focus() and a label click keep the caret as a native input does; maxlength is read like the browser reads it.
await fixture('<ds-field id="f" label="Name"><ds-input id="a"></ds-input></ds-field><input id="nat" aria-label="native">');
await page.evaluate(() => document.getElementById('a').shadowRoot.querySelector('input').focus());
await page.keyboard.type('ab');
await page.evaluate(() => document.getElementById('a').blur());
await page.evaluate(() => document.getElementById('a').focus());
const caretHost = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('input'); return [i.selectionStart, i.selectionEnd]; });
await page.evaluate(() => document.getElementById('a').blur());
await page.evaluate(() => document.getElementById('f').shadowRoot.querySelector('label').click());
const caretLabel = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('input'); return [i.selectionStart, i.selectionEnd, document.getElementById('a').shadowRoot.activeElement === i]; });
await page.focus('#nat');
await page.keyboard.type('ab');
await page.evaluate(() => document.getElementById('nat').blur());
await page.evaluate(() => document.getElementById('nat').focus());
const caretNative = await page.evaluate(() => { const i = document.getElementById('nat'); return [i.selectionStart, i.selectionEnd]; });
check('script focus() and a label click leave the caret where it was (no select-all), exactly as a native input does', caretHost.join() === '2,2' && caretLabel.join() === '2,2,true' && caretNative.join() === '2,2', JSON.stringify({ caretHost, caretLabel, caretNative }));
// input-qa-23 (ruled 2026-11-09): a real press on the box outside the input (its left padding, its top edge) puts the caret at the end, never select-all.
await fixture('<ds-input id="a" ariaLabel="a" value="hello" style="width: 260px"></ds-input>');
const boxRect = await page.evaluate(() => { const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect(); const i = document.getElementById('a').shadowRoot.querySelector('input').getBoundingClientRect(); return { left: r.left, top: r.top, h: r.height, inputLeft: i.left, inputTop: i.top }; });
await page.mouse.click(boxRect.left + 4, boxRect.top + boxRect.h / 2);
const caretPadding = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('input'); return [i.selectionStart, i.selectionEnd, document.getElementById('a').shadowRoot.activeElement === i]; });
await page.evaluate(() => document.getElementById('a').blur());
await page.mouse.click(boxRect.left + boxRect.h, boxRect.top + 1);
const caretEdge = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('input'); return [i.selectionStart, i.selectionEnd, document.getElementById('a').shadowRoot.activeElement === i]; });
check('a press on the box\'s left padding or its top edge focuses the input with the caret at the end, not a select-all (input-qa-23)', caretPadding.join() === '5,5,true' && caretEdge.join() === '5,5,true', JSON.stringify({ caretPadding, caretEdge, boxRect }));
// a value wider than the box: a press on the padding puts the caret at the end AND scrolls to it (input-qa-26); shift+click is left to the browser (input-qa-27)
await fixture('<ds-input id="a" ariaLabel="a" style="width: 200px"></ds-input>');
await page.evaluate(() => { const el = document.getElementById('a'); el.value = 'a value much wider than the box that holds it, so it has to scroll sideways to show its end'; });
await upd();
const longRect = await page.evaluate(() => { const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect(); return { left: r.left, top: r.top, h: r.height }; });
await page.mouse.click(longRect.left + 4, longRect.top + longRect.h / 2);
const longCaret = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('input'); return { end: i.selectionStart === i.value.length && i.selectionEnd === i.value.length, scrolled: i.scrollLeft > 0 && i.scrollLeft >= i.scrollWidth - i.clientWidth - 1 }; });
check('a press on the padding of a wide value puts the caret at the end and scrolls the box to it', longCaret.end && longCaret.scrolled, JSON.stringify(longCaret));
// double-click, triple-click and a drag that start on the box's padding give what a native input gives (input-qa-27, ruled 2026-11-09)
await fixture('<ds-input id="a" ariaLabel="a" style="width: 300px"></ds-input><br><input id="n" aria-label="n" style="box-sizing: border-box; width: 300px; height: 40px; padding: 0 12px; margin-top: 12px; border: 1px solid #888">');
await page.evaluate(() => {
  document.getElementById('a').value = 'hello world again'; document.getElementById('n').value = 'hello world again';
  // the native input draws with the same font and the same text inset, so a pointer position means the same character in both
  const inner = document.getElementById('a').shadowRoot.querySelector('input'); const cs = getComputedStyle(inner); const root = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.root'));
  const n = document.getElementById('n');
  n.style.fontFamily = cs.fontFamily; n.style.fontSize = cs.fontSize; n.style.fontWeight = cs.fontWeight; n.style.letterSpacing = cs.letterSpacing;
  n.style.paddingLeft = (parseFloat(root.paddingLeft) + parseFloat(root.borderLeftWidth) - 1) + 'px';
});
await upd();
const gestures = async () => {
  const geo = await page.evaluate(() => {
    const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect(); const n = document.getElementById('n').getBoundingClientRect();
    const ds = document.getElementById('a').shadowRoot.querySelector('input').getBoundingClientRect();
    return { root: { l: r.left, t: r.top, h: r.height }, ds: { l: ds.left, w: ds.width }, native: { l: n.left, t: n.top, h: n.height } };
  });
  const sel = () => page.evaluate(() => { const a = document.getElementById('a').shadowRoot.querySelector('input'); const n = document.getElementById('n'); return { ds: [a.selectionStart, a.selectionEnd], native: [n.selectionStart, n.selectionEnd] }; });
  const out = {};
  const blurAll = () => page.evaluate(() => { document.getElementById('a').blur(); document.getElementById('n').blur(); });
  await blurAll();
  await page.mouse.dblclick(geo.root.l + 4, geo.root.t + geo.root.h / 2);
  const dsDbl = (await sel()).ds;
  await blurAll();
  await page.mouse.dblclick(geo.native.l + 4, geo.native.t + geo.native.h / 2);
  out.dbl = { ds: dsDbl, native: (await sel()).native };
  await blurAll();
  await page.mouse.click(geo.root.l + 4, geo.root.t + geo.root.h / 2, { clickCount: 3 });
  const dsTri = (await sel()).ds;
  await blurAll();
  await page.mouse.click(geo.native.l + 4, geo.native.t + geo.native.h / 2, { clickCount: 3 });
  out.tri = { ds: dsTri, native: (await sel()).native };
  await blurAll();
  // a drag from the left padding to a point 90 px into the text
  await page.mouse.move(geo.root.l + 4, geo.root.t + geo.root.h / 2);
  await page.mouse.down();
  await page.mouse.move(geo.root.l + 60, geo.root.t + geo.root.h / 2, { steps: 6 });
  await page.mouse.move(geo.root.l + 100, geo.root.t + geo.root.h / 2, { steps: 6 });
  await page.mouse.up();
  const dsDrag = (await sel()).ds;
  await blurAll();
  await page.mouse.move(geo.native.l + 4, geo.native.t + geo.native.h / 2);
  await page.mouse.down();
  await page.mouse.move(geo.native.l + 60, geo.native.t + geo.native.h / 2, { steps: 6 });
  await page.mouse.move(geo.native.l + 100, geo.native.t + geo.native.h / 2, { steps: 6 });
  await page.mouse.up();
  out.drag = { ds: dsDrag, native: (await sel()).native };
  return out;
};
const g = await gestures();
const near = (a, b) => Math.abs(a[0] - b[0]) <= 1 && Math.abs(a[1] - b[1]) <= 1;
check('a double-click, a triple-click and a drag that start on the box\'s padding select as a native input\'s do', g.dbl.ds.join() === g.dbl.native.join() && g.tri.ds.join() === g.tri.native.join() && near(g.drag.ds, g.drag.native) && g.drag.ds[1] > 0, JSON.stringify(g));
// a value wider than the box (input-qa-30): the first press scrolls to the caret only once it is released, so a drag and a second click measure the text where it stood
await fixture('<ds-input id="a" ariaLabel="a" style="width: 220px"></ds-input><br><input id="n" aria-label="n" style="box-sizing: border-box; width: 220px; height: 40px; padding: 0 12px; margin-top: 12px; border: 1px solid #888">');
await page.evaluate(() => {
  const v = 'a value much wider than the box that holds it, so it has to scroll sideways to show its end';
  document.getElementById('a').value = v; document.getElementById('n').value = v;
  const inner = document.getElementById('a').shadowRoot.querySelector('input'); const cs = getComputedStyle(inner); const root = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.root'));
  const n = document.getElementById('n');
  n.style.fontFamily = cs.fontFamily; n.style.fontSize = cs.fontSize; n.style.fontWeight = cs.fontWeight; n.style.letterSpacing = cs.letterSpacing;
  n.style.paddingLeft = (parseFloat(root.paddingLeft) + parseFloat(root.borderLeftWidth) - 1) + 'px'; n.style.paddingRight = n.style.paddingLeft;
});
await upd();
const wide = await (async () => {
  const geo = await page.evaluate(() => { const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect(); const n = document.getElementById('n').getBoundingClientRect(); return { r: { l: r.left, t: r.top, h: r.height }, n: { l: n.left, t: n.top, h: n.height } }; });
  const sel = () => page.evaluate(() => { const a = document.getElementById('a').shadowRoot.querySelector('input'); const n = document.getElementById('n'); return { ds: [a.selectionStart, a.selectionEnd], native: [n.selectionStart, n.selectionEnd] }; });
  const blurAll = () => page.evaluate(() => { document.getElementById('a').blur(); document.getElementById('n').blur(); });
  const out = {};
  await blurAll();
  await page.mouse.move(geo.r.l + 4, geo.r.t + geo.r.h / 2); await page.mouse.down();
  await page.mouse.move(geo.r.l + 60, geo.r.t + geo.r.h / 2, { steps: 5 }); await page.mouse.move(geo.r.l + 100, geo.r.t + geo.r.h / 2, { steps: 5 }); await page.mouse.up();
  const dsDrag = (await sel()).ds; await blurAll();
  await page.mouse.move(geo.n.l + 4, geo.n.t + geo.n.h / 2); await page.mouse.down();
  await page.mouse.move(geo.n.l + 60, geo.n.t + geo.n.h / 2, { steps: 5 }); await page.mouse.move(geo.n.l + 100, geo.n.t + geo.n.h / 2, { steps: 5 }); await page.mouse.up();
  out.drag = { ds: dsDrag, native: (await sel()).native };
  await blurAll();
  await page.mouse.dblclick(geo.r.l + 4, geo.r.t + geo.r.h / 2); const dsDbl = (await sel()).ds; await blurAll();
  await page.mouse.dblclick(geo.n.l + 4, geo.n.t + geo.n.h / 2);
  out.dbl = { ds: dsDbl, native: (await sel()).native };
  return out;
})();
check('on a value wider than the box, a drag and a double-click from the left padding select as a native input\'s do', Math.abs(wide.drag.ds[1] - wide.drag.native[1]) <= 1 && wide.drag.ds[0] === 0 && wide.dbl.ds.join() === wide.dbl.native.join(), JSON.stringify(wide));
await fixture('<ds-input id="a" ariaLabel="a" maxlength="5abc"></ds-input><ds-input id="b" ariaLabel="b" maxlength="3.7"></ds-input><input id="na" maxlength="5abc"><input id="nb" maxlength="3.7">');
for (const id of ['a', 'b']) {
  await page.evaluate((id) => document.getElementById(id).shadowRoot.querySelector('input').focus(), id);
  await page.keyboard.type('abcdefg');
}
await page.focus('#na');
await page.keyboard.type('abcdefg');
await page.focus('#nb');
await page.keyboard.type('abcdefg');
const lens = await page.evaluate(() => ({ a: document.getElementById('a').value.length, b: document.getElementById('b').value.length, aTooLong: document.getElementById('a').validity.tooLong, bTooLong: document.getElementById('b').validity.tooLong, nativeA: document.getElementById('na').maxLength, nativeB: document.getElementById('nb').maxLength }));
check('maxlength "5abc" is 5 and "3.7" is 3, the way a native input reads them (the text is too long, not cut)', lens.nativeA === 5 && lens.nativeB === 3 && lens.aTooLong && lens.bTooLong && lens.a === 7 && lens.b === 7, JSON.stringify(lens));

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\ninput browser: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
