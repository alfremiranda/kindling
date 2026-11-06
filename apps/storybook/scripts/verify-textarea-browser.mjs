#!/usr/bin/env node
// Real-browser battery for <ds-textarea> and the ds-field character counter against the built Storybook (storybook-static,
// served on STORYBOOK_URL). Same reason as verify-input-browser.mjs: the unit suite runs in happy-dom, which has no layout
// engine, no `:hover` / `:focus-visible` / `@media`, no typing, no resize and no accessibility tree.
//
// Covers (textarea.ac.md and field.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for
// every state in both modes, real hover, real keyboard focus and the F13a ring, the resting height from `rows` at every size
// (76 / 88 / 96 at rows 3, the Figma drawing) and the 44 floor, no auto-grow while typing, `resize: vertical` and `none` while
// disabled or read-only, the text style, real typing with ds-input / ds-change, Enter adds a line and never submits, Tab
// leaves and inserts nothing, disabled keeps focus and blocks typing (R8), read-only blocks typing and keeps focus, form
// participation (name, value with a newline, reset, required blocks submit), typing past `maxlength` (kept, invalid), the
// counter in a ds-field (n / max, over the limit: error line, counter colour, the control invalid; threshold announcements
// after a pause and none per keystroke), reduced motion, the full accessibility tree inside a ds-field (one named textbox,
// the label as its name, the message and the count as its description), and axe with real contrast on every Textarea story
// in both themes.
//
// Story ids come from storybook-static/index.json, so a new Textarea story is covered without editing this file.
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
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-textarea--'))
  .map((e) => e.id.slice('atoms-textarea--'.length));
if (STORIES.length === 0) {
  console.error('verify-textarea-browser: no atoms-textarea--* stories in storybook-static/index.json — was Storybook built?');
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
  await page.waitForSelector('ds-textarea');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-textarea')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-textarea,ds-field')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-textarea--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;">${html}</div>`;
  }, [html, boxWidth]);
  await upd();
};
const inner = (sel = 'ds-textarea') => `document.querySelector('${sel}').shadowRoot.querySelector('textarea')`;

// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(
    `<ds-textarea id="d" ariaLabel="d" placeholder="Placeholder"></ds-textarea>
     <ds-textarea id="f" ariaLabel="f" value="Some text"></ds-textarea>
     <ds-textarea id="e" ariaLabel="e" invalid placeholder="Placeholder"></ds-textarea>
     <ds-textarea id="x" ariaLabel="x" disabled placeholder="Placeholder"></ds-textarea>
     <ds-textarea id="r" ariaLabel="r" readonly value="Read only"></ds-textarea>`,
    theme,
  );
  const out = await page.evaluate(() => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-textarea-${n}`).trim());
    const area = (id) => document.getElementById(id).shadowRoot.querySelector('textarea');
    const cs = (id) => getComputedStyle(area(id));
    const ph = (id) => getComputedStyle(area(id), '::placeholder').color;
    return {
      defaultBg: [cs('d').backgroundColor, tok('background-default')], defaultBd: [cs('d').borderTopColor, tok('border-default')], defaultPh: [ph('d'), tok('foreground-placeholder')],
      filledBd: [cs('f').borderTopColor, tok('border-filled')], filledFg: [cs('f').color, tok('foreground-value')],
      errorBd: [cs('e').borderTopColor, tok('border-error')],
      disBg: [cs('x').backgroundColor, tok('background-disabled')], disBd: [cs('x').borderTopColor, tok('border-disabled')], disPh: [ph('x'), tok('foreground-disabled')],
      roBg: [cs('r').backgroundColor, tok('background-readonly')], roBd: [cs('r').borderTopColor, tok('border-readonly')], roFg: [cs('r').color, tok('foreground-value')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. real hover and keyboard focus ------------------------------------------------------------------------------
await fixture('<ds-textarea id="a" ariaLabel="a"></ds-textarea><br><ds-textarea id="b" ariaLabel="b" readonly value="r"></ds-textarea>');
const colours = await page.evaluate(() => {
  const probe = document.createElement('div'); document.body.appendChild(probe);
  const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
  const root = getComputedStyle(document.documentElement);
  return { hover: conv(root.getPropertyValue('--ds-textarea-border-hover').trim()), focus: conv(root.getPropertyValue('--ds-textarea-border-focus').trim()), ring: conv(root.getPropertyValue('--ds-color-action-primary-focus').trim()), ro: conv(root.getPropertyValue('--ds-textarea-border-readonly').trim()) };
});
await page.hover('#a');
await page.waitForTimeout(260);
check('real hover applies textarea/border/hover', (await page.evaluate(`getComputedStyle(${inner('#a')}).borderTopColor`)) === colours.hover);
await page.hover('#b');
await page.waitForTimeout(260);
check('real hover on a read-only textarea keeps the read-only border', (await page.evaluate(`getComputedStyle(${inner('#b')}).borderTopColor`)) === colours.ro);
await page.mouse.move(0, 0);
await page.keyboard.press('Tab');
await page.waitForTimeout(260);
const focus = await page.evaluate(`(() => { const a = ${inner('#a')}; const cs = getComputedStyle(a); return { bd: cs.borderTopColor, ow: cs.outlineWidth, oc: cs.outlineColor, oo: cs.outlineOffset, os: cs.outlineStyle, focused: a.getRootNode().activeElement === a }; })()`);
check('keyboard focus applies textarea/border/focus and the F13a ring (3px, offset 3px, color/action/primary/focus)', focus.focused && focus.bd === colours.focus && focus.ow === '3px' && focus.oo === '3px' && focus.oc === colours.ring && focus.os === 'solid', JSON.stringify(focus));

// ---- 3. heights from rows, the 44 floor, no auto-grow ---------------------------------------------------------------
await fixture(
  `<ds-textarea id="sm" size="sm" ariaLabel="sm"></ds-textarea><br><ds-textarea id="md" ariaLabel="md"></ds-textarea><br><ds-textarea id="lg" size="lg" ariaLabel="lg"></ds-textarea><br>
   <ds-textarea id="r1" size="sm" ariaLabel="r1" rows="1"></ds-textarea><br><ds-textarea id="r5" ariaLabel="r5" rows="5"></ds-textarea>`,
);
const h = await page.evaluate(() => Object.fromEntries(['sm', 'md', 'lg', 'r1', 'r5'].map((id) => [id, document.getElementById(id).shadowRoot.querySelector('textarea').getBoundingClientRect().height])));
check('rows = 3 is 76 / 88 / 96 tall at sm / md / lg, the Figma drawing', h.sm === 76 && h.md === 88 && h.lg === 96, JSON.stringify(h));
check('rows = 1 keeps a 44px floor (size/touch/target)', h.r1 === 44, String(h.r1));
check('rows = 5 at md is 5 × 24 + 16 = 136', h.r5 === 136, String(h.r5));
const padding = await page.evaluate(() => Object.fromEntries(['sm', 'md', 'lg'].map((id) => { const cs = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('textarea')); return [id, [cs.paddingTop, cs.paddingLeft, cs.borderTopWidth, cs.borderTopLeftRadius, cs.fontSize, cs.lineHeight]]; })));
check('padding, border, radius and text style follow the tokens (sm 7/12, md 7/16, lg 11/20 + 1px border, 6px radius; 14/20 at sm, 16/24 at md and lg)',
  JSON.stringify(padding) === JSON.stringify({ sm: ['7px', '12px', '1px', '6px', '14px', '20px'], md: ['7px', '16px', '1px', '6px', '16px', '24px'], lg: ['11px', '20px', '1px', '6px', '16px', '24px'] }), JSON.stringify(padding));
await page.evaluate(`${inner('#md')}.focus()`);
await page.keyboard.type('one\ntwo\nthree\nfour\nfive\nsix\nseven\neight');
const grown = await page.evaluate(() => { const a = document.getElementById('md').shadowRoot.querySelector('textarea'); return { h: a.getBoundingClientRect().height, scroll: a.scrollHeight > a.clientHeight }; });
check('typing eight lines does not grow it: the height stays and the text scrolls', grown.h === 88 && grown.scroll, JSON.stringify(grown));

// ---- 4. resize and width ---------------------------------------------------------------------------------------------
await fixture('<ds-textarea id="a" ariaLabel="a"></ds-textarea><ds-textarea id="d" ariaLabel="d" disabled></ds-textarea><ds-textarea id="r" ariaLabel="r" readonly value="x"></ds-textarea>');
const rz = await page.evaluate(() => Object.fromEntries(['a', 'd', 'r'].map((id) => [id, getComputedStyle(document.getElementById(id).shadowRoot.querySelector('textarea')).resize])));
check('resize is vertical, and none while disabled or read-only', rz.a === 'vertical' && rz.d === 'none' && rz.r === 'none', JSON.stringify(rz));
const widths = await page.evaluate(() => { const a = document.getElementById('a'); const before = a.getBoundingClientRect().width; a.value = 'a very long line '.repeat(30); return a.updateComplete.then(() => [before, a.getBoundingClientRect().width, document.getElementById('fx').getBoundingClientRect().width - 48]); });
check('fills its container and a long value never changes the width', widths[0] === widths[2] && widths[1] === widths[2], JSON.stringify(widths));

// ---- 5. typing, events, Enter, Tab ----------------------------------------------------------------------------------
await fixture('<form id="f" style="display:grid;gap:8px"><ds-textarea id="a" ariaLabel="a" name="notes"></ds-textarea><input id="after" aria-label="after"><button id="go" type="submit">Go</button></form>');
await page.evaluate(() => { window.__ev = []; window.__sub = 0; const a = document.getElementById('a'); a.addEventListener('ds-input', (e) => window.__ev.push(['in', e.detail.value])); a.addEventListener('ds-change', (e) => window.__ev.push(['ch', e.detail.value])); document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__sub++; }); });
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('ab');
await page.keyboard.press('Enter');
await page.keyboard.type('cd');
const typed = await page.evaluate(() => ({ value: document.getElementById('a').value, ev: window.__ev, sub: window.__sub }));
check('typing fires ds-input per edit with the new value, and Enter inserts a line', typed.value === 'ab\ncd' && typed.ev.filter((e) => e[0] === 'in').map((e) => e[1]).join('|') === 'a|ab|ab\n|ab\nc|ab\ncd', JSON.stringify(typed));
check('Enter never submits the form', typed.sub === 0, String(typed.sub));
await page.keyboard.press('Tab');
const afterTab = await page.evaluate(() => ({ value: document.getElementById('a').value, active: document.activeElement?.id, change: window.__ev.filter((e) => e[0] === 'ch').length }));
check('Tab leaves the textarea, inserts nothing, and the blur commits ds-change once', afterTab.value === 'ab\ncd' && afterTab.active === 'after' && afterTab.change === 1, JSON.stringify(afterTab));
const fd = await page.evaluate(() => new FormData(document.getElementById('f')).get('notes'));
check('the form value is the whole text with its newline, under the name', fd === 'ab\ncd', JSON.stringify(fd));

// ---- 6. disabled and read-only -------------------------------------------------------------------------------------
await fixture('<ds-textarea id="d" ariaLabel="d" disabled value="kept"></ds-textarea><ds-textarea id="r" ariaLabel="r" readonly value="fixed"></ds-textarea><form><ds-textarea id="x" name="x" ariaLabel="x" disabled value="v"></ds-textarea></form>');
await page.evaluate(`${inner('#d')}.focus()`);
await page.keyboard.type('zzz');
const dis = await page.evaluate(() => { const a = document.getElementById('d').shadowRoot.querySelector('textarea'); return { value: document.getElementById('d').value, native: a.value, focused: a.getRootNode().activeElement === a, attr: a.hasAttribute('disabled'), aria: a.getAttribute('aria-disabled') }; });
check('disabled keeps keyboard focus, blocks typing, and never sets the native disabled attribute (R8)', dis.focused && dis.value === 'kept' && dis.native === 'kept' && !dis.attr && dis.aria === 'true', JSON.stringify(dis));
await page.evaluate(`${inner('#r')}.focus()`);
await page.keyboard.type('zzz');
const ro = await page.evaluate(() => { const a = document.getElementById('r').shadowRoot.querySelector('textarea'); return { value: document.getElementById('r').value, focused: a.getRootNode().activeElement === a }; });
check('read-only keeps focus and blocks typing', ro.focused && ro.value === 'fixed', JSON.stringify(ro));
check('a disabled textarea contributes nothing to the form', await page.evaluate(() => !new FormData(document.querySelector('form')).has('x')));

// ---- 7. form: reset, required --------------------------------------------------------------------------------------
await fixture('<form id="f"><ds-textarea id="a" name="n" value="start" ariaLabel="a"></ds-textarea><ds-textarea id="q" name="q" ariaLabel="q" required></ds-textarea><button id="go">Go</button><button id="rs" type="reset">Reset</button></form>');
await page.evaluate(() => { window.__sub = 0; document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__sub++; }); });
await page.click('#go');
await page.waitForTimeout(60);
check('an empty required textarea blocks submission', (await page.evaluate(() => window.__sub)) === 0);
await page.evaluate(() => { const q = document.getElementById('q'); q.value = 'now'; });
await upd();
await page.evaluate(() => { const a = document.getElementById('a'); a.value = 'edited'; });
await page.click('#rs');
await upd();
check('reset restores the initial value', (await page.evaluate(() => document.getElementById('a').value)) === 'start');

// ---- 8. maxlength: typing past it is allowed -------------------------------------------------------------------------
await fixture('<ds-textarea id="a" ariaLabel="a" maxlength="10"></ds-textarea>');
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('abcdefghijklmn');
const ml = await page.evaluate(() => { const a = document.getElementById('a'); return { value: a.value, valid: a.checkValidity(), tooLong: a.validity.tooLong, msg: a.validationMessage, aria: a.shadowRoot.querySelector('textarea').getAttribute('aria-invalid') }; });
check('typing 14 characters into maxlength 10 keeps all 14, is tooLong and shows its own error when standalone', ml.value.length === 14 && !ml.valid && ml.tooLong && ml.aria === 'true' && /10/.test(ml.msg) && /14/.test(ml.msg), JSON.stringify(ml));

// ---- 8b. minlength: a native error for typed text, which blocks the submit -------------------------------------------------
await fixture('<form id="f"><ds-textarea id="m" ariaLabel="m" name="m" minlength="3"></ds-textarea><button id="go" type="submit">Go</button></form>');
await page.evaluate(() => { window.__sub = 0; document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__sub++; }); });
await page.evaluate(`${inner('#m')}.focus()`);
await page.keyboard.type('ab');
const ms = await page.evaluate(() => { const m = document.getElementById('m'); return { tooShort: m.validity.tooShort, valid: m.checkValidity() }; });
await page.click('#go');
await page.waitForTimeout(60);
check('typing "ab" into minlength 3 is tooShort and blocks the submit', ms.tooShort && !ms.valid && (await page.evaluate(() => window.__sub)) === 0, JSON.stringify(ms));
await page.evaluate(`${inner('#m')}.focus()`);
await page.keyboard.type('c');
await page.click('#go');
await page.waitForTimeout(60);
check('one more character makes it valid and the form submits', (await page.evaluate(() => window.__sub)) === 1);
await fixture('<ds-textarea id="e" ariaLabel="e" maxlength=""></ds-textarea>');
await page.evaluate(`${inner('#e')}.focus()`);
await page.keyboard.type('abc');
check('maxlength="" is no limit, as it is natively', await page.evaluate(() => document.getElementById('e').checkValidity()));

// ---- 9. the counter in a ds-field -------------------------------------------------------------------------------------
await fixture('<ds-field id="f" label="Delivery notes" message="Anything the courier should know." counter><ds-textarea id="a" maxlength="20"></ds-textarea></ds-field>');
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('hello');
await page.waitForTimeout(40);
const counterOf = () => page.evaluate(() => { const r = document.getElementById('f').shadowRoot; const c = r.querySelector('.counter'); const live = r.querySelector('[role=status]'); const msg = r.querySelector('.message'); const cs = getComputedStyle(c); return { text: c.textContent, color: cs.color, tab: cs.fontVariantNumeric, align: Math.round(c.getBoundingClientRect().right), rootRight: Math.round(r.querySelector('.root').getBoundingClientRect().right), live: live.textContent, msg: msg?.textContent.trim().replace(/\s+/g, ' '), icon: !!msg?.querySelector('ds-icon'), invalid: document.getElementById('a').hasAttribute('invalid'), border: getComputedStyle(document.getElementById('a').shadowRoot.querySelector('textarea')).borderTopColor }; });
let c = await counterOf();
const want = await page.evaluate(() => { const probe = document.createElement('div'); document.body.appendChild(probe); const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; }; const root = getComputedStyle(document.documentElement); return { fg: conv(root.getPropertyValue('--ds-field-counter-foreground').trim()), over: conv(root.getPropertyValue('--ds-field-counter-over').trim()), err: conv(root.getPropertyValue('--ds-textarea-border-error').trim()) }; });
check('the counter reads "5 / 20" in field/counter/foreground with tabular figures, at the end of the row', c.text === '5 / 20' && c.color === want.fg && /tabular-nums/.test(c.tab) && c.align === c.rootRight, JSON.stringify(c));
check('no announcement while typing (the first keystrokes fall in no threshold)', c.live === '', JSON.stringify(c.live));
await page.keyboard.type('x'.repeat(14)); // 19 characters: 1 left, inside the near band (a tenth of 20, at least 1)
await page.waitForTimeout(150);
c = await counterOf();
check('nothing is announced until typing pauses', c.live === '', JSON.stringify(c.live));
await page.waitForTimeout(1200);
c = await counterOf();
check('after the pause the live region says "1 character left"', c.live === '1 character left', JSON.stringify(c.live));
await page.keyboard.type('yyyy'); // 23 characters: 3 over
await page.waitForTimeout(1300);
c = await counterOf();
check('over the limit: the counter takes field/counter/over, the row is the error line "Shorten by 3 characters" with its icon, the control is invalid with the error border, and it is announced',
  c.text === '23 / 20' && c.color === want.over && c.msg === 'Shorten by 3 characters' && c.icon && c.invalid && c.border === want.err && c.live === '3 characters over the limit', JSON.stringify(c));
await page.keyboard.press('Backspace');
await page.keyboard.press('Backspace');
await page.keyboard.press('Backspace');
await page.waitForTimeout(60);
c = await counterOf();
check('deleting the excess clears the error, the icon, the counter colour and the invalid control', c.text === '20 / 20' && c.color === want.fg && c.msg === 'Anything the courier should know.' && !c.icon && !c.invalid, JSON.stringify(c));

// ---- 9b. the counter follows code: a reset, a controlled value, a new limit (field-qa-18) -----------------------------------
await fixture('<form id="rf"><ds-field id="f" label="Notes" message="Hint" counter><ds-textarea id="a" name="a" maxlength="10" value="ab"></ds-textarea></ds-field></form>');
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('cdefghijklmn'); // 14 characters: over
await page.waitForTimeout(80);
const snap = () => page.evaluate(() => { const r = document.getElementById('f').shadowRoot; return { text: r.querySelector('.counter').textContent, msg: r.querySelector('.message')?.textContent.trim().replace(/\s+/g, ' '), invalid: document.getElementById('a').hasAttribute('invalid'), desc: document.getElementById('a').ariaDescription }; });
let st = await snap();
check('typed over the limit: 14 / 10, the error line, the control invalid', st.text === '14 / 10' && st.msg === 'Shorten by 4 characters' && st.invalid, JSON.stringify(st));
await page.evaluate(() => document.getElementById('rf').reset());
await page.waitForTimeout(80);
st = await snap();
check('form.reset() puts the value back and the counter, the error, the invalid control and the description follow', st.text === '2 / 10' && st.msg === 'Hint' && !st.invalid && st.desc === 'Hint. 2 of 10 characters', JSON.stringify(st));
await page.evaluate(() => { document.getElementById('a').value = 'x'.repeat(12); });
await page.waitForTimeout(80);
st = await snap();
check('a value set from code is counted (12 / 10, error)', st.text === '12 / 10' && st.invalid, JSON.stringify(st));
await page.evaluate(() => { document.getElementById('a').maxlength = 40; });
await page.waitForTimeout(80);
st = await snap();
check('a limit set from code is counted (12 / 40, no error)', st.text === '12 / 40' && !st.invalid && st.msg === 'Hint', JSON.stringify(st));
await page.evaluate(() => { document.getElementById('a').value = ''; });
await page.waitForTimeout(80);
st = await snap();
check('emptying the box from code leaves no stale error', st.text === '0 / 40' && !st.invalid && st.desc === 'Hint. 0 of 40 characters', JSON.stringify(st));

// ---- 9c. the live region never widens the page, even late in a row at 320 px (field-qa-19) -------------------------------------
await page.setViewportSize({ width: 320, height: 900 });
await open('atoms-textarea--playground');
await page.evaluate(() => {
  document.body.innerHTML = '<div id="fx" style="padding: 24px 16px;"><div style="display:flex;gap:8px"><div style="flex:none;width:130px">x</div><ds-field id="f" label="Notes" message="Hint" counter style="flex:1;min-width:0"><ds-textarea id="a" maxlength="5"></ds-textarea></ds-field></div></div>';
});
await upd();
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('x'.repeat(16)); // 11 characters over
await page.waitForTimeout(1400);
const wide = await page.evaluate(() => ({ live: document.getElementById('f').shadowRoot.querySelector('[role=status]').textContent, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
check('an announcement ("11 characters over the limit") does not make the page scroll sideways at 320 px', wide.live === '11 characters over the limit' && wide.over <= 0, JSON.stringify(wide));
await page.setViewportSize({ width: 1400, height: 900 });

// ---- 9d. "Within the limit" when the text comes back under ----------------------------------------------------------------
await fixture('<ds-field id="f" label="Notes" counter><ds-textarea id="a" maxlength="10"></ds-textarea></ds-field>');
await page.evaluate(`${inner('#a')}.focus()`);
await page.keyboard.type('x'.repeat(13));
await page.waitForTimeout(1400);
for (let i = 0; i < 8; i++) await page.keyboard.press('Backspace');
await page.waitForTimeout(1400);
check('coming back under the limit announces "Within the limit" once', (await page.evaluate(() => document.getElementById('f').shadowRoot.querySelector('[role=status]').textContent)) === 'Within the limit');

// ---- 10. reduced motion ---------------------------------------------------------------------------------------------
await fixture('<ds-textarea id="a" ariaLabel="a"></ds-textarea>');
for (const [rm, want] of [['no-preference', '0.12s'], ['reduce', '0s']]) {
  await page.emulateMedia({ reducedMotion: rm });
  await page.reload();
  await page.waitForSelector('ds-textarea');
  const d = await page.evaluate(async () => { document.body.innerHTML = '<ds-textarea id="a" ariaLabel="a"></ds-textarea>'; const a = document.getElementById('a'); await a.updateComplete; return getComputedStyle(a.shadowRoot.querySelector('textarea')).transitionDuration; });
  check(`border transition duration under reducedMotion=${rm} is ${want}`, d === want, d);
}
await page.emulateMedia({ reducedMotion: 'no-preference' });

// ---- 11. the accessibility tree inside a ds-field -----------------------------------------------------------------------
for (const [label, fieldAttrs, wantDesc, wantInvalid] of [
  ['helper text and count', 'label="Delivery notes" message="Anything the courier should know." counter', 'Anything the courier should know. 14 of 200 characters', undefined],
  ['required + error', 'label="Delivery notes" required invalid message="Tell the courier where to leave it."', 'Tell the courier where to leave it.', 'true'],
]) {
  await fixture(`<ds-field id="f" ${fieldAttrs}><ds-textarea id="a" maxlength="200" value="${'x'.repeat(14)}"></ds-textarea></ds-field>`);
  await upd();
  const tree = await readTree(cdp);
  const problems = singleAnnouncementProblems(tree, 1);
  const box = tree.find((n) => n.role === 'textbox' && !n.ignored);
  const ok = problems.length === 0 && box?.name === 'Delivery notes' && box?.desc === wantDesc && (box?.invalid ?? 'false') === (wantInvalid ?? 'false');
  check(`ds-field + ds-textarea · ${label}: one textbox named by the label, described ${wantInvalid ? 'by the error, invalid' : 'by the message and the count'}, no second node`, ok, ok ? '' : `${problems.join('; ')} ${box?.desc} ${summarise(tree)}`);
}
await fixture('<ds-textarea id="a" ariaLabel="x"></ds-textarea>');
await page.evaluate(() => { document.getElementById('a').ariaLabel = 'Standalone'; });
await upd();
{
  const tree = await readTree(cdp);
  const problems = singleAnnouncementProblems(tree, 1);
  const box = tree.find((n) => n.role === 'textbox' && !n.ignored);
  check('a standalone ds-textarea named by the ariaLabel property is exactly one focusable textbox', problems.length === 0 && box?.name === 'Standalone', problems.join('; '));
}

// ---- 12. a failed submit inside a field: no popup, the field goes to Error ---------------------------------------------
await fixture('<form id="f"><ds-field id="fld" label="Notes" required><ds-textarea id="a"></ds-textarea></ds-field><button id="go" type="submit">Go</button></form>');
await page.click('#go');
await page.waitForTimeout(100);
const fe = await page.evaluate(() => { const f = document.getElementById('fld'); const i = document.getElementById('a'); return { invalid: f.invalid, aria: i.shadowRoot.querySelector('textarea').getAttribute('aria-invalid'), focused: i.shadowRoot.activeElement?.localName === 'textarea', msg: i.validationMessage.length > 0 }; });
check('a failed submit inside ds-field: the field enters Error, the textarea exposes aria-invalid, focus goes to the textarea', fe.invalid && fe.aria === 'true' && fe.focused && fe.msg, JSON.stringify(fe));

// ---- 13. forced-state stories --------------------------------------------------------------------------------------------
for (const id of ['hover', 'focus']) {
  await open(`atoms-textarea--${id}`);
  await page.waitForTimeout(80);
  const r = await page.evaluate(() => {
    const a = document.querySelector('ds-textarea').shadowRoot.querySelector('textarea');
    const root = getComputedStyle(document.documentElement);
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    const cs = getComputedStyle(a);
    return { bd: cs.borderTopColor, force: a.getAttribute('data-force'), ow: cs.outlineWidth, hover: conv(root.getPropertyValue('--ds-textarea-border-hover').trim()), focus: conv(root.getPropertyValue('--ds-textarea-border-focus').trim()) };
  });
  check(`${id} story forces the ${id} tokens${id === 'focus' ? ' and the ring' : ''}`, r.force === id && r.bd === r[id] && (id === 'focus' ? r.ow === '3px' : true), JSON.stringify(r));
}

// ---- 13b. reflow: every story fits a 320 px viewport, and no cell is wider than its figure (SC 1.4.10) ----------------------
await page.setViewportSize({ width: 320, height: 900 });
{
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-textarea--${id}`);
    const r = await page.evaluate(() => {
      const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll('figure')].filter((f) => [...f.querySelectorAll('ds-textarea, ds-field')].some((c) => c.getBoundingClientRect().width > f.getBoundingClientRect().width + 0.5)).length;
      return { over, wide };
    });
    if (r.over > 0 || r.wide > 0) bad.push(`${id}: ${r.over}px sideways, ${r.wide} cell(s) wider than their figure`);
  }
  check(`every Textarea story (${STORIES.length}) fits a 320 px viewport: no sideways scroll, no control wider than its cell`, bad.length === 0, bad.join(' | '));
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

// ---- 14. axe with real contrast on every Textarea story, both themes --------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-textarea--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Textarea story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

// textarea twin of input-qa-21: focus() keeps the caret as a native textarea does.
await fixture('<ds-field id="f" label="Note"><ds-textarea id="a"></ds-textarea></ds-field><textarea id="nat" aria-label="native"></textarea>');
await page.evaluate(() => document.getElementById('a').shadowRoot.querySelector('textarea').focus());
await page.keyboard.type('ab');
await page.evaluate(() => document.getElementById('a').blur());
await page.evaluate(() => document.getElementById('a').focus());
const tCaretHost = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('textarea'); return [i.selectionStart, i.selectionEnd]; });
await page.evaluate(() => document.getElementById('a').blur());
await page.evaluate(() => document.getElementById('f').shadowRoot.querySelector('label').click());
const tCaretLabel = await page.evaluate(() => { const i = document.getElementById('a').shadowRoot.querySelector('textarea'); return [i.selectionStart, i.selectionEnd, document.getElementById('a').shadowRoot.activeElement === i]; });
await page.focus('#nat');
await page.keyboard.type('ab');
await page.evaluate(() => document.getElementById('nat').blur());
await page.evaluate(() => document.getElementById('nat').focus());
const tCaretNative = await page.evaluate(() => { const i = document.getElementById('nat'); return [i.selectionStart, i.selectionEnd]; });
check('script focus() and a label click leave the caret where it was (no select-all), exactly as a native textarea does', tCaretHost.join() === '2,2' && tCaretLabel.join() === '2,2,true' && tCaretNative.join() === '2,2', JSON.stringify({ tCaretHost, tCaretLabel, tCaretNative }));

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\ntextarea browser: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
