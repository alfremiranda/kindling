#!/usr/bin/env node
// Real-browser battery for <ds-field> with a real <ds-select> slotted in it, against the built Storybook
// (storybook-static, served on STORYBOOK_URL). Same reason as the Button and Select ones: the unit suite runs in
// happy-dom, which has no layout engine and no accessibility tree, and the field's whole job is what the browser
// tells a screen reader about the control it wraps.
//
// Covers: computed colours = field/* tokens in both modes (label, asterisk, helper, error text, error icon),
// the accessibility tree of the slotted select (name = the label, description = the message, invalid, aria-required on the native
// element, and none of them from the placeholder), a click on the label focusing the select (also a disabled one, R8) and
// Tab skipping the label and message, the message row appearing and disappearing without a jump or a reserved
// row, the one message node, spacing / type / icon size from tokens at three sizes, size forwarded to the control,
// a root that paints no box, filling its container, the label keeping its colour beside a disabled control, what
// the field set being put back when the control leaves, long content and 320px reflow, no motion, and axe with real
// contrast on every Field story in both themes.
//
// Field-specific on purpose, like the Button and Select ones: the token matrix and the story ids are Field's own.
// Story ids come from storybook-static/index.json, so a new Field story is covered without editing this file.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const FIELD_STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-field--'))
  .map((e) => e.id.slice('atoms-field--'.length));
if (FIELD_STORIES.length === 0) {
  console.error('verify-field-browser: no atoms-field--* stories in storybook-static/index.json — was Storybook built?');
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
// CPU_THROTTLE=6 reproduces a slow CI runner (see verify-select-browser.mjs: Storybook's a11y addon runs its own axe pass).
const throttle = Number(process.env.CPU_THROTTLE ?? 1);
const cdp = await ctx.newCDPSession(page);
if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-field');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-field, ds-select')].map((s) => s.updateComplete));
  }, theme);
};

const OPTIONS = '<option value="ar">Argentina</option><option value="br">Brazil</option><option value="ca">Canada</option>';
const SELECT = `<ds-select label="Choose a country">${OPTIONS}</ds-select>`;

/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-field--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;">${html}</div>`;
  }, [html, boxWidth]);
  await page.evaluate(() => Promise.all([...document.querySelectorAll('ds-field, ds-select')].map((s) => s.updateComplete)));
  await page.waitForTimeout(40);
};

/** The slotted selects as the browser's accessibility tree reports them. */
const ax = async () => {
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  return nodes
    .filter((n) => n.role?.value === 'combobox' && !n.ignored)
    .map((n) => ({ name: n.name?.value ?? '', desc: n.description?.value ?? '', props: Object.fromEntries((n.properties ?? []).map((p) => [p.name, p.value?.value])) }));
};

/**
 * Every node the browser exposes from the page root down, not only the combobox: a second node (the control's host)
 * once announced the same name and description as a "group", and said "invalid data" on load, and a check on the native
 * select alone never saw it. Text and option nodes are left out; what is left is what a screen reader can land on.
 */
const fullTree = async () => {
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  return nodes
    .filter((n) => !n.ignored && !['StaticText', 'InlineTextBox', 'LineBreak', 'LabelText', 'option', 'MenuListPopup', 'RootWebArea'].includes(n.role?.value))
    .map((n) => ({ role: n.role?.value, name: n.name?.value ?? '', desc: n.description?.value ?? '', props: Object.fromEntries((n.properties ?? []).map((p) => [p.name, p.value?.value])) }));
};
const summarise = (t) => JSON.stringify(t.filter((n) => n.name || n.desc || n.props.invalid === 'true').map((n) => `${n.role}|${n.name}|${n.desc}|invalid=${n.props.invalid}`));

// ---- 1. computed colours = tokens, both modes ---------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture('', theme);
  const out = await page.evaluate(async (select) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = ''; probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-field-${n}`).trim());
    const host = document.getElementById('fx');
    const bad = [];
    let n = 0;
    for (const [name, props, want] of [
      ['default', { required: true }, { label: 'label-foreground', star: 'required-foreground', msg: 'helper-foreground' }],
      ['error', { required: true, invalid: true }, { label: 'label-foreground', star: 'required-foreground', msg: 'error-foreground', icon: 'error-icon' }],
    ]) {
      const el = document.createElement('ds-field');
      el.innerHTML = select;
      Object.assign(el, { label: 'Country', message: 'Choose a country' }, props);
      host.appendChild(el);
      await el.updateComplete;
      const sr = el.shadowRoot;
      const got = {
        label: getComputedStyle(sr.querySelector('.label')).color,
        star: getComputedStyle(sr.querySelector('.required')).color,
        msg: getComputedStyle(sr.querySelector('.message')).color,
      };
      const icon = sr.querySelector('ds-icon');
      if (icon) {
        got.icon = toRgb(getComputedStyle(icon).getPropertyValue('--ds-icon-foreground-default').trim());
        const glyph = icon.shadowRoot.querySelector('svg *');
        got.glyph = glyph ? getComputedStyle(glyph).stroke : '(no glyph)';
        n++; if (got.glyph !== tok('error-icon')) bad.push(`${name}/glyph stroke: got ${got.glyph} want ${tok('error-icon')}`);
      }
      for (const k of Object.keys(want)) { n++; if (got[k] !== tok(want[k])) bad.push(`${name}/${k}: got ${got[k]} want ${tok(want[k])}`); }
      el.remove();
    }
    return { bad, n };
  }, SELECT);
  check(`computed colours = field tokens (default/error × label, asterisk, message, icon) · ${theme}`, out.bad.length === 0, `${out.n} cells; ${out.bad.slice(0, 3).join(' | ')}`);
}

// ---- 2. the accessibility tree of the slotted select --------------------------------------------------------------
await fixture(`<ds-field label="Shipping country" message="Choose where we ship your order." required>${SELECT}</ds-field>`);
let tree = (await ax())[0];
check('a11y tree: the select\'s name is the field label, never its placeholder', tree?.name === 'Shipping country' && tree.name !== 'Choose a country', JSON.stringify(tree));
check('a11y tree: its description is the message', tree?.desc === 'Choose where we ship your order.', JSON.stringify(tree));
const nativeState = () => page.evaluate(() => { const i = document.querySelector('ds-select').shadowRoot.querySelector('select'); return { ariaRequired: i.getAttribute('aria-required'), nativeRequired: i.required, ariaInvalid: i.getAttribute('aria-invalid') }; });
// Chromium's tree lists no `required` property for any <select>, even with aria-required (checked against a plain
// <select>: only an <input required> shows it), so required is asserted on the native element. What the tree can show
// is the half that matters most: a pristine required select is NOT reported invalid, because it is aria-required and
// not natively required (a native `required` select is reported invalid: true from page load).
const ns = await nativeState();
check('a required field marks the native select aria-required and is not reported invalid while pristine',
  ns.ariaRequired === 'true' && ns.nativeRequired === false && ns.ariaInvalid === null && tree?.props.invalid === 'false', JSON.stringify({ ns, props: tree?.props }));

await page.evaluate(() => { const f = document.querySelector('ds-field'); f.invalid = true; f.message = 'Choose a country'; f.required = false; });
await page.waitForTimeout(60);
tree = (await ax())[0];
const ns2 = await nativeState();
check('a11y tree: invalid is exposed, the description becomes the error, aria-required clears', tree?.props.invalid === 'true' && tree.desc === 'Choose a country' && ns2.ariaRequired === null, JSON.stringify({ ns2, tree }));

await page.evaluate(() => { document.querySelector('ds-field').showMessage = false; });
await page.waitForTimeout(60);
tree = (await ax())[0];
check('a11y tree: with the message row off the description is gone', tree?.desc === '', JSON.stringify(tree));

await page.evaluate(() => { const f = document.querySelector('ds-field'); f.showMessage = true; f.label = 'Billing country'; });
await page.waitForTimeout(60);
tree = (await ax())[0];
check('a11y tree: editing the label updates the name', tree?.name === 'Billing country', JSON.stringify(tree));

// ---- 2b. the tree from the field host down: one named node, nothing invalid before the form says so ----------------
await fixture(`<ds-field label="Country" message="Choose where we ship your order." required>${SELECT}</ds-field>`);
let full = await fullTree();
const named = full.filter((n) => n.name === 'Country'), described = full.filter((n) => n.desc === 'Choose where we ship your order.');
check('the full tree has exactly one node named by the label and one described by the message, and it is the select (no host group)',
  named.length === 1 && named[0].role === 'combobox' && described.length === 1 && described[0].role === 'combobox', summarise(full));
check('no node is exposed as invalid on load, host included', !full.some((n) => n.props.invalid === 'true'), summarise(full));
const hostAttrs = await page.evaluate(() => { const s = document.querySelector('ds-select'); return ['aria-label', 'aria-description', 'aria-required', 'aria-invalid'].filter((a) => s.hasAttribute(a)); });
check('the select\'s host carries no ARIA attribute: everything is on the native select', hostAttrs.length === 0, JSON.stringify(hostAttrs));

// A host the consumer named themselves (aria-label as an attribute, as Select's own stories do) is exposed by the browser
// as a node of its own, and a form-associated element whose validity is value-missing would be reported invalid on it.
await fixture(`<ds-field label="Country" message="Choose where we ship your order." required><ds-select aria-label="Country" label="Choose a country">${OPTIONS}</ds-select></ds-field>`);
full = await fullTree();
check('even a host the consumer named is not exposed as invalid on load (ElementInternals.ariaInvalid)', !full.some((n) => n.props.invalid === 'true'), summarise(full));

// ---- 2c. required is enforced; inside a field the error appears together, set by the form after a failed submit --------
await fixture(`<form id="f"><ds-field label="Country" message="Choose where we ship your order." required>${SELECT}</ds-field><button id="go" type="submit">Go</button></form>`);
const sel = () => page.evaluate(() => {
  const f = document.querySelector('ds-field'); const s = document.querySelector('ds-select'); const i = s.shadowRoot.querySelector('select');
  const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ds-select-border-error').trim();
  const err = getComputedStyle(probe).color; probe.remove();
  return { host: s.hasAttribute('required'), inField: s.hasAttribute('in-field'), aria: i.getAttribute('aria-required'), inv: i.getAttribute('aria-invalid'), native: i.required, focused: document.activeElement === s && s.shadowRoot.activeElement?.tagName === 'SELECT',
    border: getComputedStyle(i).borderTopColor === err, icon: !!f.shadowRoot.querySelector('ds-icon'), msg: f.shadowRoot.querySelector('.message-text')?.textContent ?? null };
});
let state = await sel();
check('a required field sets required and in-field on the select, which is marked aria-required and not natively required', state.host && state.inField && state.aria === 'true' && state.native === false, JSON.stringify(state));
const attempt = await page.evaluate(() => { const f = document.getElementById('f'); window.__submits = 0; f.addEventListener('submit', (e) => { e.preventDefault(); window.__submits++; }); f.requestSubmit(); return { submits: window.__submits, valid: f.checkValidity() }; });
await page.waitForTimeout(300); // the border colour transitions over duration/fast: read it once it has settled
state = await sel();
full = await fullTree();
check('an empty required field blocks a real form submit and focuses the select', attempt.submits === 0 && attempt.valid === false && state.focused, JSON.stringify({ attempt, state }));
check('a failed submit alone shows nothing: the field owns the error and the form has not set it (no border, no aria-invalid, no icon, helper text, no invalid node)',
  state.inv === null && !state.border && !state.icon && state.msg === 'Choose where we ship your order.' && !full.some((n) => n.props.invalid === 'true'), JSON.stringify({ state, tree: summarise(full) }));
await page.evaluate(() => { const f = document.querySelector('ds-field'); f.invalid = true; f.message = 'Choose a country'; });
await page.waitForTimeout(300);
state = await sel();
full = await fullTree();
const invalidNodes = full.filter((n) => n.props.invalid === 'true');
check('when the form sets invalid and the message the border, the icon, the message and aria-invalid appear together, on one node',
  state.inv === 'true' && state.border && state.icon && state.msg === 'Choose a country' && invalidNodes.length === 1 && invalidNodes[0].role === 'combobox' && invalidNodes[0].desc === 'Choose a country', JSON.stringify({ state, tree: summarise(full) }));
await page.evaluate(() => { const i = document.querySelector('ds-select').shadowRoot.querySelector('select'); i.value = 'br'; i.dispatchEvent(new Event('change', { bubbles: true })); const f = document.querySelector('ds-field'); f.invalid = false; f.message = 'Choose where we ship your order.'; });
await page.waitForTimeout(300);
const sent = await page.evaluate(() => { document.getElementById('f').requestSubmit(); return window.__submits; });
state = await sel();
full = await fullTree();
check('choosing a value and clearing invalid removes them together and the form submits', sent === 1 && state.inv === null && !state.border && !state.icon && !full.some((n) => n.props.invalid === 'true'), JSON.stringify({ sent, state }));

await fixture(`<button id="before">before</button><ds-field label="Country" message="Choose where we ship your order." required>${SELECT}</ds-field><button id="after">after</button>`);
await page.focus('#before');
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await page.waitForTimeout(300);
state = await sel();
full = await fullTree();
check('tabbing into and past an empty required select shows nothing: no aria-invalid, no error border, helper text, no invalid node', state.inv === null && !state.border && !state.icon && state.msg === 'Choose where we ship your order.' && !full.some((n) => n.props.invalid === 'true'), JSON.stringify({ state, tree: summarise(full) }));

// The Form Submit story, driven by a real mouse the way a person would try it.
await open('atoms-field--form-submit');
await page.waitForTimeout(200);
full = await fullTree();
check('Form Submit on load: one named node, nothing invalid', full.filter((n) => n.name === 'Country').length === 1 && !full.some((n) => n.props.invalid === 'true'), summarise(full));
await page.click('ds-button');
await page.waitForTimeout(400);
state = await sel();
full = await fullTree();
const flipped = full.filter((n) => n.props.invalid === 'true');
check('Form Submit: pressing Place order with nothing chosen focuses the select and shows border, icon, message and invalid together',
  state.focused && state.inv === 'true' && state.border && state.icon && state.msg === 'Choose a country' && flipped.length === 1 && flipped[0].role === 'combobox' && flipped[0].desc === 'Choose a country', JSON.stringify({ state, tree: summarise(full) }));
await page.evaluate(() => { const i = document.querySelector('ds-select').shadowRoot.querySelector('select'); i.value = 'br'; i.dispatchEvent(new Event('change', { bubbles: true })); });
await page.waitForTimeout(300);
state = await sel();
await page.click('ds-button');
await page.waitForTimeout(200);
const done = await page.evaluate(() => document.querySelector('[data-status]').textContent);
check('Form Submit: choosing a country clears them together and the form submits', state.inv === null && !state.border && !state.icon && state.msg === 'Choose where we ship your order.' && done === 'Order placed.', JSON.stringify({ state, done }));

// ---- 3. focus: the label relays a click, Tab skips label and message ----------------------------------------------
await fixture(`<button id="before">before</button><ds-field label="Country" message="Hint">${SELECT}</ds-field><button id="after">after</button>`);
const stops = [];
await page.focus('#before');
for (let i = 0; i < 3; i++) {
  await page.keyboard.press('Tab');
  stops.push(await page.evaluate(() => {
    const a = document.activeElement;
    // The field gives the select an id, so classify by what it is before reading an id.
    if (a.tagName.toLowerCase() === 'ds-select') return a.shadowRoot.activeElement?.tagName === 'SELECT' ? 'select' : 'ds-select (no inner focus)';
    return a.id || a.tagName.toLowerCase();
  }));
}
check('Tab goes before → the select → after: the label and message are not focus stops', JSON.stringify(stops.slice(0, 2)) === '["select","after"]', JSON.stringify(stops));
await page.evaluate(() => document.activeElement.blur());
const labelBox = await page.locator('ds-field').evaluate((f) => { const r = f.shadowRoot.querySelector('label').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
await page.mouse.click(labelBox.x + labelBox.w / 2, labelBox.y + labelBox.h / 2);
const clicked = await page.evaluate(() => { const s = document.querySelector('ds-select'); return { host: document.activeElement === s, inner: s.shadowRoot.activeElement?.tagName }; });
check('a real mouse click on the label focuses the select', clicked.host && clicked.inner === 'SELECT', JSON.stringify(clicked));
const ring = await page.evaluate(() => { const s = document.querySelector('ds-select').shadowRoot.querySelector('select'); const cs = getComputedStyle(s); const f = getComputedStyle(document.querySelector('ds-field').shadowRoot.querySelector('.root')); return { ow: cs.outlineWidth, fieldOutline: f.outlineStyle, fieldBox: f.boxShadow }; });
check('the control draws its own focus ring and the field draws none', ring.ow === '3px' && ring.fieldOutline === 'none' && ring.fieldBox === 'none', JSON.stringify(ring));

await fixture(`<ds-field label="Country">${'<ds-select disabled label="Choose a country">' + OPTIONS + '</ds-select>'}</ds-field>`);
const labelBox2 = await page.locator('ds-field').evaluate((f) => { const r = f.shadowRoot.querySelector('label').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
await page.mouse.click(labelBox2.x + labelBox2.w / 2, labelBox2.y + labelBox2.h / 2);
const dis = await page.evaluate(() => { const s = document.querySelector('ds-select'); return { focused: document.activeElement === s, aria: s.shadowRoot.querySelector('select').getAttribute('aria-disabled'), native: s.shadowRoot.querySelector('select').hasAttribute('disabled') }; });
check('beside a disabled select a click on the label still focuses it (R8: aria-disabled, never the attribute)', dis.focused && dis.aria === 'true' && !dis.native, JSON.stringify(dis));

for (const theme of ['light', 'dark']) {
  await fixture(`<ds-field label="Country">${'<ds-select disabled label="Choose a country">' + OPTIONS + '</ds-select>'}</ds-field>`, theme);
  const lc = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ds-field-label-foreground').trim();
    return { label: getComputedStyle(document.querySelector('ds-field').shadowRoot.querySelector('.label')).color, want: getComputedStyle(probe).color };
  });
  check(`the label is not dimmed beside a disabled control · ${theme}`, lc.label === lc.want, JSON.stringify(lc));
}

// ---- 4. the message row: no jump, no reserved row, one node --------------------------------------------------------
await fixture(`<ds-field id="a" label="Country" message="Choose where we ship">${SELECT}</ds-field>`);
const h = await page.evaluate(async () => {
  const f = document.getElementById('a');
  const height = () => f.getBoundingClientRect().height;
  const node = f.shadowRoot.querySelector('.message');
  const base = height();
  f.invalid = true; await f.updateComplete;
  const err = height();
  const same = f.shadowRoot.querySelector('.message') === node;
  const count = f.shadowRoot.querySelectorAll('.message').length;
  f.invalid = false; f.showMessage = false; await f.updateComplete;
  const off = height();
  const label = f.shadowRoot.querySelector('.label-row').getBoundingClientRect().height;
  const control = f.querySelector('ds-select').getBoundingClientRect().height;
  const rowGap = parseFloat(getComputedStyle(f.shadowRoot.querySelector('.root')).rowGap);
  return { base, err, off, same, count, label, control, rowGap };
});
check('helper → error: the height does not change, the message node is the same one and there is only one', h.base === h.err && h.same && h.count === 1, JSON.stringify(h));
check('show-message off reserves no row: the field is exactly label row + gap + control', h.off === h.label + h.rowGap + h.control, JSON.stringify(h));

// ---- 5. spacing, type and icon from tokens, at three sizes ---------------------------------------------------------
for (const [size, ctl, lblPx, lblLh] of [['sm', 32, 12, 14], ['md', 40, 14, 17], ['lg', 48, 14, 17]]) {
  await fixture(`<ds-field label="Country" message="Choose a country" size="${size}" required invalid>${SELECT}</ds-field>`);
  const m = await page.evaluate(() => {
    const f = document.querySelector('ds-field'); const sr = f.shadowRoot;
    const r = (el) => el.getBoundingClientRect();
    const cs = (el) => getComputedStyle(el);
    const tok = (n) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--ds-${n}`));
    const row = r(sr.querySelector('.label-row')), sel = r(f.querySelector('ds-select')), msg = r(sr.querySelector('.message'));
    const label = sr.querySelector('.label'), star = sr.querySelector('.required'), text = sr.querySelector('.message-text'), icon = sr.querySelector('ds-icon');
    return {
      gapTop: Math.round((sel.top - row.bottom) * 100) / 100, gapBottom: Math.round((msg.top - sel.bottom) * 100) / 100,
      starGap: Math.round((r(star).left - r(label).right) * 100) / 100, iconGap: Math.round((r(text).left - r(icon).right) * 100) / 100,
      iconW: r(icon).width, iconH: r(icon).height, ctlH: sel.height, ctlSize: f.querySelector('ds-select').size,
      lblFs: cs(label).fontSize, lblLh: cs(label).lineHeight, lblFw: cs(label).fontWeight, starFs: cs(star).fontSize,
      msgFs: cs(text).fontSize, msgLh: cs(text).lineHeight, msgFw: cs(text).fontWeight, fam: cs(label).fontFamily,
      stack: tok('spacing-stack-xs'), inline: tok('spacing-inline-xs'), iconTok: tok('size-icon-sm'),
      lblW: tok('typography-weight-label-md'), msgW: tok('typography-weight-body-sm'),
    };
  });
  const ok = m.gapTop === m.stack && m.gapBottom === m.stack && m.starGap === m.inline && m.iconGap === m.inline && m.iconW === m.iconTok && m.iconH === m.iconTok
    && m.ctlH === ctl && m.ctlSize === size && m.lblFs === `${lblPx}px` && m.lblLh === `${lblLh}px` && m.starFs === `${lblPx}px`
    && m.msgFs === '14px' && m.msgLh === '20px' && Number(m.msgFw) === m.msgW && /Inter/.test(m.fam) && (size === 'sm' || Number(m.lblFw) === m.lblW);
  check(`size ${size}: rows ${m.stack}px apart, inline gap ${m.inline}px, icon ${m.iconTok}px, label ${lblPx}/${lblLh}, message 14/20, control forwarded to ${ctl}px`, ok, JSON.stringify(m));
}

// ---- 6. paints no box; fills its container -------------------------------------------------------------------------
for (const boxWidth of [260, 480]) {
  await fixture(`<ds-field label="Country" message="Hint">${SELECT}</ds-field>`, 'light', 1400, boxWidth);
  const p = await page.evaluate(() => {
    const f = document.querySelector('ds-field'); const root = f.shadowRoot.querySelector('.root');
    const pick = (el) => { const c = getComputedStyle(el); return { bg: c.backgroundColor, bd: c.borderTopWidth + c.borderRightWidth + c.borderBottomWidth + c.borderLeftWidth, pad: c.paddingTop + c.paddingRight + c.paddingBottom + c.paddingLeft, shadow: c.boxShadow }; };
    return { host: pick(f), root: pick(root), w: f.getBoundingClientRect().width, fx: document.getElementById('fx').clientWidth - 48 };
  });
  const clean = (o) => o.bg === 'rgba(0, 0, 0, 0)' && o.bd === '0px0px0px0px' && o.pad === '0px0px0px0px' && o.shadow === 'none';
  check(`paints no box of its own and fills a ${boxWidth}px container`, clean(p.host) && clean(p.root) && p.w === p.fx, JSON.stringify(p));
}

// ---- 7. what the field set is put back when the control leaves -----------------------------------------------------
await fixture(`<ds-field label="Country" message="Hint" size="lg" required invalid><ds-select id="s" aria-label="Mine" label="Choose a country">${OPTIONS}</ds-select></ds-field>`);
const restore = await page.evaluate(async () => {
  const f = document.querySelector('ds-field'); const s = document.getElementById('s');
  // The field sets the ARIA strings through the select's properties, so the host gets no attribute: read them there.
  const read = () => ({ name: s.ariaLabel, desc: s.ariaDescription, req: s.ariaRequired, size: s.getAttribute('size'), inv: s.hasAttribute('invalid'), inField: s.hasAttribute('in-field'), required: s.hasAttribute('required'), hostAria: ['aria-label', 'aria-description', 'aria-required'].filter((a) => s.hasAttribute(a)) });
  const during = read();
  f.removeChild(s); await new Promise((r) => setTimeout(r, 50)); await s.updateComplete;
  const after = { ...read(), inner: s.shadowRoot.querySelector('select').getAttribute('aria-label') };
  return { during, after };
});
check('while wrapped the select is wired; once removed its own attributes are back', restore.during.name === 'Country' && restore.during.desc === 'Hint' && restore.during.size === 'lg' && restore.during.req === 'true' && restore.during.inv && restore.during.inField && restore.during.required
  && restore.during.hostAria.length === 1 && restore.during.hostAria[0] === 'aria-label'
  && restore.after.name === 'Mine' && restore.after.desc === null && restore.after.size === null && restore.after.req === null && !restore.after.inv && !restore.after.inField && !restore.after.required && restore.after.inner === 'Mine', JSON.stringify(restore));

// ---- 8. long content and reflow --------------------------------------------------------------------------------------
await fixture(`<ds-field label="${'L'.repeat(70)}" message="${'m'.repeat(70)}" required invalid>${SELECT}</ds-field>`, 'light', 1400, 200);
const long = await page.evaluate(() => { const f = document.querySelector('ds-field'); const box = document.getElementById('fx'); return { host: f.getBoundingClientRect().width, boxInner: box.clientWidth - 48, scroll: f.shadowRoot.querySelector('.root').scrollWidth, client: f.shadowRoot.querySelector('.root').clientWidth }; });
check('an unbreakable 70-character label and message wrap inside a 200px container', long.host === long.boxInner && long.scroll <= long.client, JSON.stringify(long));
await open('atoms-field--overview');
await page.setViewportSize({ width: 320, height: 800 });
await page.waitForTimeout(80);
const reflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
check('Overview reflows at 320px with no horizontal scroll (SC 1.4.10)', reflow.sw <= reflow.iw, JSON.stringify(reflow));

// ---- 9. no motion -----------------------------------------------------------------------------------------------------
await page.emulateMedia({ reducedMotion: 'reduce' });
await fixture(`<ds-field label="Country" message="Hint" invalid required>${SELECT}</ds-field>`);
const motion = await page.evaluate(() => {
  const sr = document.querySelector('ds-field').shadowRoot;
  return [...sr.querySelectorAll('.root, .label-row, .label, .required, .message, .message-text')].map((el) => { const c = getComputedStyle(el); return `${c.transitionDuration}/${c.animationName}/${c.transform}`; });
});
check('the field has no transition, animation or transform (SC 2.3.3)', motion.every((m) => /^(0s)(, 0s)*\/none\/none$/.test(m)), JSON.stringify([...new Set(motion)]));
await page.emulateMedia({ reducedMotion: 'no-preference' });

// ---- 10. every story ---------------------------------------------------------------------------------------------------
for (const id of FIELD_STORIES) {
  await open(`atoms-field--${id}`);
  const present = await page.evaluate(() => ({ field: document.querySelectorAll('ds-field').length, select: document.querySelectorAll('ds-field > ds-select').length }));
  if (present.field === 0 || present.field !== present.select) check(`story ${id} slots a ds-select in every ds-field`, false, JSON.stringify(present));
}
check(`every Field story (${FIELD_STORIES.length}) slots a ds-select in every ds-field`, !results.some((r) => !r.ok && r.name.startsWith('story ')));

// Storybook's a11y addon runs its own axe pass inside the story iframe shortly after render. axe-core refuses to start
// while another run is in flight ("Axe is already running"): wait for the addon's pass, retry on the collision.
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
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of FIELD_STORIES) {
    await open(`atoms-field--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Field story (${FIELD_STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nfield browser: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
