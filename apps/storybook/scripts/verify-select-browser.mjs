#!/usr/bin/env node
// Real-browser battery for <ds-select> against the built Storybook (storybook-static, served on
// STORYBOOK_URL). Same reason as verify-button-browser.mjs: the unit suite runs in happy-dom, which has no
// layout engine, no `:hover` / `:focus-visible` / `@media`, no native picker and no accessibility tree, and a
// select is the component where those are most of the behaviour.
//
// Covers: computed colours = component tokens for every state in both modes, real hover, keyboard focus and
// the F13a ring (and no ring on a mouse click), sizes/padding/chevron from tokens, options and optgroups
// mirrored into the native control, the filled state, ds-change once per real change and never when disabled or
// re-selecting, disabled keeps focus and blocks the list and the keyboard (R8), form participation (name,
// required, reset, disabled), the accessible name from `<label for>` and `aria-label` (and none from the
// placeholder), the F28 hit-area extender at three widths, width independent of the value, long-option overflow
// and 320px reflow, reduced motion, and axe with real contrast on every Select story in both themes.
//
// Select-specific on purpose, like the Button one: the state/token matrix and the story ids are Select's own.
// The parts both now share (axe per story, overflow, reflow, disabled focus) are what to lift into a shared
// module the next time a component needs them. Story ids come from storybook-static/index.json, so a new Select
// story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, named, singleAnnouncementProblems } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const SELECT_STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-select--'))
  .map((e) => e.id.slice('atoms-select--'.length));
if (SELECT_STORIES.length === 0) {
  console.error('verify-select-browser: no atoms-select--* stories in storybook-static/index.json — was Storybook built?');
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
// CPU_THROTTLE=6 reproduces a slow CI runner: Storybook's a11y addon runs its own axe pass in the iframe after render,
// and the timing of that pass is what an axe run of ours has to wait out (section 12).
const throttle = Number(process.env.CPU_THROTTLE ?? 1);
if (throttle > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: throttle });
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-select');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-select')].map((s) => s.updateComplete));
  }, theme);
};

/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-select--playground', theme);
  await page.evaluate((html) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: 260px;">${html}</div>`;
  }, html);
  await page.evaluate(() => Promise.all([...document.querySelectorAll('ds-select')].map((s) => s.updateComplete)));
};

const OPTIONS = '<option value="ar">Argentina</option><option value="br">Brazil</option><option value="ca">Canada</option>';

// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture('', theme);
  const out = await page.evaluate(async (opts) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = ''; probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-select-${n}`).trim());
    const host = document.getElementById('fx');
    const bad = [];
    let n = 0;
    const cases = [
      ['default', {}, { bg: 'background-default', bd: 'border-default', fg: 'foreground-placeholder', ic: 'icon-default' }],
      ['filled', { value: 'br' }, { bg: 'background-default', bd: 'border-filled', fg: 'foreground-value', ic: 'icon-default' }],
      ['error', { invalid: true }, { bg: 'background-default', bd: 'border-error', fg: 'foreground-placeholder', ic: 'icon-default' }],
      ['disabled', { disabled: true }, { bg: 'background-disabled', bd: 'border-disabled', fg: 'foreground-disabled', ic: 'icon-disabled' }],
      ['disabled+filled', { disabled: true, value: 'br' }, { bg: 'background-disabled', bd: 'border-disabled', fg: 'foreground-disabled', ic: 'icon-disabled' }],
    ];
    for (const [name, props, want] of cases) {
      const el = document.createElement('ds-select');
      el.setAttribute('aria-label', 'x');
      el.innerHTML = opts;
      Object.assign(el, props);
      host.appendChild(el);
      await el.updateComplete;
      const sel = el.shadowRoot.querySelector('select');
      sel.style.transition = 'none';
      const cs = getComputedStyle(sel);
      const chev = getComputedStyle(el.shadowRoot.querySelector('.chevron')).getPropertyValue('--ds-icon-foreground-default').trim();
      const got = { bg: cs.backgroundColor, bd: cs.borderTopColor, fg: cs.color, ic: toRgb(chev) };
      for (const k of Object.keys(want)) { n++; if (got[k] !== tok(want[k])) bad.push(`${name}/${k}: got ${got[k]} want ${tok(want[k])}`); }
      el.remove();
    }
    return { bad, n };
  }, OPTIONS);
  check(`computed colours = tokens (default/filled/error/disabled × bg,border,text,chevron) · ${theme}`, out.bad.length === 0, `${out.n} cells; ${out.bad.slice(0, 3).join(' | ')}`);
}

// ---- 2. real hover, keyboard focus, ring, and no ring on a mouse click ----------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(`<ds-select aria-label="Country" label="Choose">${OPTIONS}</ds-select><button id="after">after</button>`, theme);
  const tokens = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const root = getComputedStyle(document.documentElement);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    return {
      normal: conv(root.getPropertyValue('--ds-select-border-default').trim()),
      hover: conv(root.getPropertyValue('--ds-select-border-hover').trim()),
      focus: conv(root.getPropertyValue('--ds-select-border-focus').trim()),
      error: conv(root.getPropertyValue('--ds-select-border-error').trim()),
      ring: conv(root.getPropertyValue('--ds-color-action-primary-focus').trim()),
    };
  });
  const read = () => page.evaluate(() => {
    const s = document.querySelector('ds-select').shadowRoot.querySelector('select');
    const cs = getComputedStyle(s);
    return { bd: cs.borderTopColor, ow: cs.outlineWidth, os: cs.outlineStyle, oo: cs.outlineOffset, oc: cs.outlineColor, fv: s.matches(':focus-visible'), hover: s.matches(':hover') };
  });
  await page.evaluate(() => { document.querySelector('ds-select').shadowRoot.querySelector('select').style.transition = 'none'; });
  await page.mouse.move(2, 2);
  let s0 = await read();
  check(`border at rest = select/border/default · ${theme}`, s0.bd === tokens.normal, `${s0.bd}`);
  const box = await page.locator('ds-select').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(60);
  const sh = await read();
  check(`real :hover → select/border/hover · ${theme}`, sh.hover && sh.bd === tokens.hover, `${sh.bd}`);
  await page.mouse.move(2, 2);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(60);
  const sf = await read();
  check(`Tab → :focus-visible, border select/border/focus, F13a ring 3px solid + 3px gap in action/primary/focus · ${theme}`,
    sf.fv && sf.bd === tokens.focus && sf.ow === '3px' && sf.os === 'solid' && sf.oo === '3px' && sf.oc === tokens.ring, JSON.stringify(sf));
  // error + focus: the ring wins visually, the error border stays beneath it
  await page.evaluate(() => { document.querySelector('ds-select').invalid = true; });
  await page.waitForTimeout(60);
  const se = await read();
  check(`error AND focus → ring drawn, border stays select/border/error · ${theme}`, se.fv && se.bd === tokens.error && se.ow === '3px' && se.oc === tokens.ring, JSON.stringify(se));
  // Whether a mouse click matches :focus-visible is the platform's rule, and for a native select Chromium
  // matches it (as for a text field; a button does not). So the reference is a plain <select> beside ours:
  // the ring must follow :focus-visible exactly, and whatever the platform decides for a plain select is what
  // ours decides (select-qa-2). The spec's "keyboard only, not mouse click" wording cannot be met with :focus-visible.
  await page.evaluate(() => {
    const el = document.querySelector('ds-select'); el.invalid = false; el.shadowRoot.querySelector('select').blur();
    document.body.insertAdjacentHTML('beforeend', '<select id="plain" aria-label="plain"><option>a</option></select>');
  });
  const pb = await page.locator('#plain').boundingBox();
  await page.mouse.click(pb.x + pb.width / 2, pb.y + pb.height / 2);
  await page.waitForTimeout(60);
  const plainFv = await page.evaluate(() => document.getElementById('plain').matches(':focus-visible'));
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.getElementById('plain').blur());
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(80);
  const sc = await read();
  check(`after a mouse click the ring follows :focus-visible exactly, as the platform decides it for a plain select (${plainFv}) · ${theme}`,
    sc.fv === plainFv && (sc.os === 'solid') === sc.fv && (!sc.fv || (sc.ow === '3px' && sc.oc === tokens.ring)), JSON.stringify(sc));
  await page.keyboard.press('Escape');
}

// ---- 3. sizes, padding, chevron, R10 ---------------------------------------------------------------------------
await fixture(['sm', 'md', 'lg'].map((s) => `<ds-select aria-label="${s}" size="${s}" data-s="${s}">${OPTIONS}</ds-select>`).join('<br>'));
{
  const m = await page.evaluate(() => {
    const px = (n) => Number(getComputedStyle(document.documentElement).getPropertyValue(`--ds-${n}`));
    const per = { sm: ['component-sm', 'spacing-inline-md', 'icon-sm'], md: ['component-md', 'spacing-inline-lg', 'icon-md'], lg: ['component-lg', 'spacing-inline-xl', 'icon-lg'] };
    return ['sm', 'md', 'lg'].map((s) => {
      const el = document.querySelector(`[data-s="${s}"]`);
      const sel = el.shadowRoot.querySelector('select');
      const cs = getComputedStyle(sel);
      const chev = el.shadowRoot.querySelector('.chevron').getBoundingClientRect();
      const [h, pad, ico] = per[s].map((n) => px(n.replace(/^(component|icon)/, 'size-$1').replace(/^spacing-inline-(.*)$/, 'spacing-inline-$1')));
      return {
        s, h: sel.getBoundingClientRect().height, wantH: h, padStart: cs.paddingInlineStart, wantPad: pad, padBlock: [cs.paddingTop, cs.paddingBottom],
        ico: chev.width, wantIco: ico, host: getComputedStyle(el).minHeight, rad: cs.borderTopLeftRadius, bw: cs.borderTopWidth,
        radTok: px('radius-control'), bwTok: px('size-border-default'),
      };
    });
  });
  for (const r of m) {
    check(`${r.s}: height ${r.wantH}, inline padding ${r.wantPad}, no vertical padding, chevron ${r.wantIco}, radius ${r.radTok}, border ${r.bwTok}, no min-height on :host`,
      r.h === r.wantH && r.padStart === `${r.wantPad}px` && r.padBlock.every((p) => p === '0px') && Math.round(r.ico) === r.wantIco && r.rad === `${r.radTok}px` && r.bw === `${r.bwTok}px` && (r.host === '0px' || r.host === 'auto' || r.host === 'normal'),
      JSON.stringify(r));
  }
}

// ---- 4. options mirrored, filled state, ds-change ---------------------------------------------------------------
await fixture(`<ds-select id="s" aria-label="City" label="Choose a city"><optgroup label="Argentina"><option value="bue">Buenos Aires</option></optgroup><optgroup label="Brazil"><option value="sao">São Paulo</option><option value="rio">Rio</option></optgroup></ds-select>`);
{
  const r = await page.evaluate(() => {
    const el = document.getElementById('s');
    const sel = el.shadowRoot.querySelector('select');
    return { groups: sel.querySelectorAll('optgroup').length, options: sel.querySelectorAll('option').length, placeholder: sel.options[0].text, filled: sel.classList.contains('is-filled'), value: sel.value };
  });
  check('option and optgroup children are mirrored into the native select, placeholder first', r.groups === 2 && r.options === 4 && r.placeholder === 'Choose a city' && !r.filled && r.value === '', JSON.stringify(r));
  const seen = await page.evaluate(() => { window.__ev = []; document.getElementById('s').addEventListener('ds-change', (e) => window.__ev.push({ v: e.detail.value, b: e.bubbles, c: e.composed })); });
  await page.locator('#s select').selectOption('rio');
  await page.waitForTimeout(40);
  const ev1 = await page.evaluate(() => ({ ev: window.__ev, value: document.getElementById('s').value, filled: document.getElementById('s').shadowRoot.querySelector('select').classList.contains('is-filled') }));
  check('choosing an option → one ds-change {value}, bubbling and composed; host value follows; filled state on', ev1.ev.length === 1 && ev1.ev[0].v === 'rio' && ev1.ev[0].b && ev1.ev[0].c && ev1.value === 'rio' && ev1.filled, JSON.stringify(ev1));
  await page.locator('#s select').selectOption('rio');
  await page.waitForTimeout(40);
  const ev2 = await page.evaluate(() => window.__ev.length);
  check('re-selecting the current option dispatches no ds-change', ev2 === 1, `${ev2} events`);
  // options added later (a framework appending children after connect)
  await page.evaluate(async () => { const el = document.getElementById('s'); const o = document.createElement('option'); o.value = 'new'; o.textContent = 'New'; el.appendChild(o); await new Promise((r) => setTimeout(r, 30)); });
  const added = await page.evaluate(() => document.getElementById('s').shadowRoot.querySelectorAll('option').length);
  check('an option appended to the host after connect appears in the control', added === 5, `${added} options`);
  await page.evaluate(() => { document.getElementById('s').value = ''; });
  await page.waitForTimeout(40);
  const cleared = await page.evaluate(() => { const s = document.getElementById('s').shadowRoot.querySelector('select'); return { text: s.selectedOptions[0].text, filled: s.classList.contains('is-filled') }; });
  check('value = "" returns to the placeholder (not filled)', cleared.text === 'Choose a city' && !cleared.filled, JSON.stringify(cleared));
}

// ---- 5. disabled keeps focus, blocks the list and the keyboard (R8) ---------------------------------------------
await fixture(`<ds-select id="d" disabled value="br" aria-label="Country">${OPTIONS}</ds-select><button id="after">after</button>`);
{
  const attr = await page.evaluate(() => { const s = document.getElementById('d').shadowRoot.querySelector('select'); return { aria: s.getAttribute('aria-disabled'), native: s.hasAttribute('disabled'), delegates: document.getElementById('d').shadowRoot.delegatesFocus }; });
  check('disabled: aria-disabled="true" on the control, never its native disabled attribute; delegatesFocus (R7/R8)', attr.aria === 'true' && attr.native === false && attr.delegates === true, JSON.stringify(attr));
  await page.evaluate(() => { window.__ev = []; document.getElementById('d').addEventListener('ds-change', (e) => window.__ev.push(e.detail.value)); });
  const active = () => page.evaluate(() => { let a = document.activeElement; const p = [a?.id || a?.tagName]; while (a?.shadowRoot?.activeElement) { a = a.shadowRoot.activeElement; p.push(a.tagName); } return p.join('>'); });
  await page.keyboard.press('Tab');
  check('disabled: Tab lands on the control (one tab stop)', (await active()) === 'd>SELECT', await active());
  await page.keyboard.press('Tab');
  check('disabled: the next Tab leaves it', (await active()) === 'after', await active());
  await page.keyboard.press('Shift+Tab');
  for (const key of [' ', 'Enter', 'Alt+ArrowDown', 'ArrowDown', 'ArrowUp', 'b', 'Home', 'End']) await page.keyboard.press(key);
  await page.waitForTimeout(60);
  const st = await page.evaluate(() => { const s = document.getElementById('d').shadowRoot.querySelector('select'); return { value: s.value, open: s.matches(':open'), ev: window.__ev.length, host: document.getElementById('d').value }; });
  check('disabled: Space, Enter, Alt+ArrowDown, arrows, type-ahead, Home/End neither open the list nor change the value', !st.open && st.value === 'br' && st.host === 'br' && st.ev === 0, JSON.stringify(st));
  const box = await page.locator('#d').boundingBox();
  await page.evaluate(() => document.activeElement.blur());
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(60);
  const cl = await page.evaluate(() => { const s = document.getElementById('d').shadowRoot.querySelector('select'); return { open: s.matches(':open'), focused: document.getElementById('d').shadowRoot.activeElement === s, value: s.value }; });
  check('disabled: a click focuses the control but does not open the list', !cl.open && cl.focused && cl.value === 'br', JSON.stringify(cl));
  // an enabled control does open and close natively
  await page.evaluate(() => { document.getElementById('d').disabled = false; });
  await page.locator('#d select').focus();
  await page.keyboard.press('Space');
  await page.waitForTimeout(80);
  const op = await page.evaluate(() => document.getElementById('d').shadowRoot.querySelector('select').matches(':open'));
  // Escape itself cannot be driven here: a plain native <select> stays open on Escape under Playwright too (the
  // popup is a separate widget), so closing is done with Tab, which a plain select also honours. The Escape,
  // arrow-key and type-ahead behaviours are the platform's and stay a manual check (select-int-7..10).
  await page.keyboard.press('Tab');
  await page.waitForTimeout(80);
  const cd = await page.evaluate(() => { const s = document.getElementById('d').shadowRoot.querySelector('select'); return { open: s.matches(':open'), value: s.value }; });
  check('enabled: Space opens the native list; leaving it closes the list with the value unchanged', op && !cd.open && cd.value === 'br', `opened=${op} ${JSON.stringify(cd)}`);
}

// ---- 6. form participation ---------------------------------------------------------------------------------------
await fixture(`<form id="f"><ds-select id="a" name="country" value="br" aria-label="A">${OPTIONS}</ds-select><ds-select id="r" name="req" required aria-label="R">${OPTIONS}</ds-select><ds-select id="x" name="off" disabled value="ar" aria-label="X">${OPTIONS}</ds-select></form>`);
{
  const f1 = await page.evaluate(() => ({ data: [...new FormData(document.getElementById('f')).entries()], valid: document.getElementById('f').checkValidity() }));
  check('form: name/value submit; a disabled select is not submitted; required + empty is invalid', JSON.stringify(f1.data) === JSON.stringify([['country', 'br'], ['req', '']]) && f1.valid === false, JSON.stringify(f1));
  await page.locator('#r select').selectOption('ca');
  await page.waitForTimeout(40);
  const f2 = await page.evaluate(() => ({ data: [...new FormData(document.getElementById('f')).entries()], valid: document.getElementById('f').checkValidity() }));
  check('form: choosing a value satisfies required and updates the submitted value', f2.valid === true && f2.data.some(([k, v]) => k === 'req' && v === 'ca'), JSON.stringify(f2));
  await page.evaluate(() => document.getElementById('f').reset());
  await page.waitForTimeout(40);
  const f3 = await page.evaluate(() => ({ a: document.getElementById('a').value, r: document.getElementById('r').value }));
  check('form: reset returns each select to its initial value', f3.a === 'br' && f3.r === '', JSON.stringify(f3));
}

// ---- 7. accessible name -----------------------------------------------------------------------------------------
await fixture(`<label id="lab" for="n1">Shipping country</label><ds-select id="n1" label="Choose a country">${OPTIONS}</ds-select><ds-select id="n2" aria-label="Billing country" label="Choose a country">${OPTIONS}</ds-select><ds-select id="n3" label="Choose a country">${OPTIONS}</ds-select>`);
{
  const cdp = await ctx.newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const names = nodes.filter((n) => n.role?.value === 'combobox').map((n) => n.name?.value ?? '');
  check('name: <label for> names the control (its text is copied onto it)', names.includes('Shipping country'), JSON.stringify(names));
  check('name: aria-label names the control', names.includes('Billing country'), JSON.stringify(names));
  check('name: the placeholder is NOT a name (an unlabelled select has none)', names.includes('') && !names.includes('Choose a country'), JSON.stringify(names));
  await page.evaluate(() => { document.getElementById('lab').textContent = 'Destination'; });
  await page.waitForTimeout(80);
  const after = (await cdp.send('Accessibility.getFullAXTree')).nodes.filter((n) => n.role?.value === 'combobox').map((n) => n.name?.value ?? '');
  check('name: editing the label text updates the control\'s name', after.includes('Destination'), JSON.stringify(after));
  await page.evaluate(() => document.getElementById('lab').click());
  const foc = await page.evaluate(() => document.activeElement?.id);
  check('a click on the <label for> focuses the select', foc === 'n1', String(foc));
  const chev = await page.evaluate(() => { const c = document.getElementById('n1').shadowRoot.querySelector('.chevron'); return { hidden: c.getAttribute('aria-hidden'), pe: getComputedStyle(c).pointerEvents }; });
  check('the chevron is decorative: aria-hidden, no pointer events', chev.hidden === 'true' && chev.pe === 'none', JSON.stringify(chev));
}

// ---- 7b. required: blocks its form, but is not exposed as invalid until it has been touched or a submit fails --------
await fixture(`<form id="rf"><ds-select id="rq" required aria-label="Country" label="Choose a country">${OPTIONS}</ds-select></form>`);
{
  const cdp = await ctx.newCDPSession(page);
  // Every node, not only the combobox: the host is exposed too, and Chromium reports a form-associated element whose
  // validity is value-missing as invalid on the host unless it says otherwise (ElementInternals.ariaInvalid).
  const invalidNodes = async () => (await cdp.send('Accessibility.getFullAXTree')).nodes.filter((n) => !n.ignored && (n.properties ?? []).some((p) => p.name === 'invalid' && p.value?.value === 'true')).map((n) => n.role?.value);
  const onLoad = await invalidNodes();
  const blocked = await page.evaluate(() => { const f = document.getElementById('rf'); let n = 0; f.addEventListener('submit', (e) => { e.preventDefault(); n++; }); f.requestSubmit(); return { submits: n, valid: f.checkValidity(), host: document.getElementById('rq').internals?.validity?.valueMissing }; });
  await page.waitForTimeout(200);
  const afterAttempt = await invalidNodes();
  check('a required select blocks its form, and no node is exposed as invalid on load; after a failed submit only the native select is', onLoad.length === 0 && blocked.submits === 0 && blocked.valid === false && afterAttempt.length === 1 && afterAttempt[0] === 'combobox', JSON.stringify({ onLoad, blocked, afterAttempt }));
}

// ---- 7c. every Select story: one named focusable node per select, and no ancestor repeating a name or description --------
// A name on the host as an attribute made the browser expose the host as a second named node beside the native select
// (a screen reader says the name twice), and so does a <label for>. The stories name the control through the ariaLabel
// property. The rules are the shared ones (lib/ax-tree.mjs, component-qa layer 2).
{
  const cdp = await ctx.newCDPSession(page);
  const bad = [];
  for (const id of SELECT_STORIES) {
    await open(`atoms-select--${id}`);
    await page.waitForTimeout(150);
    const selects = await page.evaluate(() => document.querySelectorAll('ds-select').length);
    const problems = singleAnnouncementProblems(await readTree(cdp), selects);
    const others = named(await readTree(cdp)).filter((n) => n.role !== 'combobox');
    if (problems.length || others.length) bad.push(`${id}: ${[...problems, ...others.map((n) => `named ${n.role} "${n.name}"`)].join('; ')}`);
  }
  check(`every Select story (${SELECT_STORIES.length}) exposes one named focusable node per select, no named wrapper and no ancestor repeating a name`, bad.length === 0, bad.slice(0, 3).join(' | '));
}

// ---- 8. F28 hit-area extender at three widths ---------------------------------------------------------------------
for (const width of [390, 800, 1400]) {
  await fixture(['sm', 'md', 'lg'].map((s) => `<div style="margin: 24px 0;"><ds-select aria-label="${s}" size="${s}" data-s="${s}">${OPTIONS}</ds-select></div>`).join(''), 'light', width);
  const r = await page.evaluate(() => {
    const touch = Number(getComputedStyle(document.documentElement).getPropertyValue('--ds-size-touch-target'));
    return ['sm', 'md', 'lg'].map((s) => {
      const host = document.querySelector(`[data-s="${s}"]`);
      const b = host.shadowRoot.querySelector('select').getBoundingClientRect();
      const x = b.x + b.width / 2;
      const each = Math.max(0, (touch - b.height) / 2);
      const inside = each > 1 ? document.elementFromPoint(x, b.top - each + 1) === host : null;
      const outside = document.elementFromPoint(x, b.top - each - 2) === host;
      return { s, h: b.height, each, inside, outside };
    });
  });
  const expectExt = width < 1280;
  for (const x of r) {
    const want = x.each > 1 && expectExt;
    const ok = x.h === { sm: 32, md: 40, lg: 48 }[x.s] && (want ? x.inside === true : x.inside !== true) && x.outside === false;
    check(`F28 extender at ${width}px · ${x.s}: visual ${x.h}, ${want ? `hit area reaches ±${x.each}px` : 'no extender'}`, ok, JSON.stringify(x));
  }
}
{
  await fixture(`<div style="margin: 24px 0;"><ds-select id="e" aria-label="sm" size="sm">${OPTIONS}</ds-select></div>`, 'light', 800);
  const b = await page.locator('#e').evaluate((h) => { const r = h.shadowRoot.querySelector('select').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.top - 4 }; });
  await page.mouse.click(b.x, b.y);
  await page.waitForTimeout(60);
  const f = await page.evaluate(() => { const h = document.getElementById('e'); return { focused: h.shadowRoot.activeElement?.tagName, open: h.shadowRoot.querySelector('select').matches(':open') }; });
  check('a tap on the extender (outside the visual box) focuses and opens the control', f.focused === 'SELECT' && f.open, JSON.stringify(f));
  await page.keyboard.press('Escape');
}

// ---- 9. width independent of value, long text, reflow ----------------------------------------------------------------
await fixture(`<ds-select id="w" aria-label="w" label="Choose">${OPTIONS}<option value="long">An extremely long option label that is far wider than the control could ever be</option></ds-select>`);
{
  const w0 = await page.evaluate(() => document.getElementById('w').getBoundingClientRect().width);
  await page.locator('#w select').selectOption('long');
  await page.waitForTimeout(40);
  const w1 = await page.evaluate(() => document.getElementById('w').getBoundingClientRect().width);
  await page.locator('#w select').selectOption('ar');
  await page.waitForTimeout(40);
  const w2 = await page.evaluate(() => document.getElementById('w').getBoundingClientRect().width);
  check('width never changes with the value, and equals its container', w0 === w1 && w1 === w2 && w0 === 260, `${w0} / ${w1} / ${w2}`);
  await page.evaluate(() => { document.getElementById('fx').style.width = '160px'; });
  await page.locator('#w select').selectOption('long');
  await page.waitForTimeout(40);
  const nar = await page.evaluate(() => ({ host: document.getElementById('w').getBoundingClientRect().width, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check('a long option in a 160px container fills it and never overflows it or the page', nar.host === 160 && nar.sw <= nar.cw, JSON.stringify(nar));
}
{
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(BASE + 'atoms-select--overview');
  await page.waitForSelector('ds-select');
  await page.waitForTimeout(150);
  const rf = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check('reflow: Overview has no horizontal overflow at 320px', rf.sw <= rf.cw, JSON.stringify(rf));
  await page.setViewportSize({ width: 1400, height: 900 });
}

// ---- 10. reduced motion -----------------------------------------------------------------------------------------------
{
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await fixture(`<ds-select aria-label="m">${OPTIONS}</ds-select>`);
  const rm = await page.evaluate(() => {
    const el = document.querySelector('ds-select');
    const cs = getComputedStyle(el.shadowRoot.querySelector('select'));
    const chev = getComputedStyle(el.shadowRoot.querySelector('.chevron'));
    return { dur: cs.transitionDuration, prop: cs.transitionProperty, anim: chev.animationName };
  });
  check('reduced motion: the hover transition is instant and the chevron has no animation', /^0s$|^0ms$/.test(rm.dur) && rm.anim === 'none', JSON.stringify(rm));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await fixture(`<ds-select aria-label="m">${OPTIONS}</ds-select>`);
  const nm = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('ds-select').shadowRoot.querySelector('select')); return { dur: cs.transitionDuration, prop: cs.transitionProperty }; });
  check('default motion: border-color and background-color transition over duration/fast', nm.prop === 'border-color, background-color' && nm.dur === '0.12s', JSON.stringify(nm));
}

// ---- 10b. has-value precedence (real mouse and keyboard) and the body text styles ------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(`<button id="before">b</button><ds-select id="f" aria-label="f" value="br">${OPTIONS}</ds-select><div style="height:12px"></div><ds-select id="e" aria-label="e" value="br" invalid>${OPTIONS}</ds-select><div style="height:12px"></div><ds-select id="d" aria-label="d" value="br" disabled>${OPTIONS}</ds-select>`, theme);
  const tk = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const root = getComputedStyle(document.documentElement);
    const c = (n) => { probe.style.color = root.getPropertyValue(`--ds-select-border-${n}`).trim(); return getComputedStyle(probe).color; };
    return { filled: c('filled'), hover: c('hover'), focus: c('focus'), error: c('error'), disabled: c('disabled') };
  });
  const bd = (id) => page.evaluate((id) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector('select')).borderTopColor, id);
  const at = async (id) => { const b = await page.locator(`#${id}`).boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(200); };
  await page.mouse.move(0, 0); await page.waitForTimeout(200);
  const rest = await bd('f');
  await at('f'); const hov = await bd('f');
  await at('e'); const err = await bd('e');
  await at('d'); const dis = await bd('d');
  await page.mouse.move(0, 0);
  await page.focus('#before'); await page.keyboard.press('Tab'); await page.waitForTimeout(200);
  const foc = await bd('f');
  check(`has-value precedence: filled at rest, hover over it, error stays under hover, disabled stays under hover, focus beats filled · ${theme}`, rest === tk.filled && hov === tk.hover && err === tk.error && dis === tk.disabled && foc === tk.focus, JSON.stringify({ rest, hov, err, dis, foc, tk }));
}
await fixture(`<ds-select id="s" size="sm" aria-label="s">${OPTIONS}</ds-select><ds-select id="m" aria-label="m">${OPTIONS}</ds-select><ds-select id="l" size="lg" aria-label="l">${OPTIONS}</ds-select>`);
{
  const r = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const num = (n) => parseFloat(root.getPropertyValue(n));
    const want = { s: ['sm', 'body-sm'], m: ['md', 'body-md'], l: ['lg', 'body-md'] };
    const bad = [];
    for (const [id, [, style]] of Object.entries(want)) {
      const cs = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('select'));
      const exp = { fs: num(`--ds-typography-size-${style}`), lh: num(`--ds-typography-line-height-${style}`), fw: num(`--ds-typography-weight-${style}`) };
      if (parseFloat(cs.fontSize) !== exp.fs || parseFloat(cs.lineHeight) !== exp.lh || Number(cs.fontWeight) !== exp.fw) bad.push(`${id}: ${cs.fontSize}/${cs.lineHeight}/${cs.fontWeight} want ${exp.fs}/${exp.lh}/${exp.fw}`);
    }
    return bad;
  });
  check('the value text is typography/body/sm at sm and body/md at md and lg (computed font-size, line-height, weight)', r.length === 0, r.join(' | '));
}

// ---- 11. forced-state stories ------------------------------------------------------------------------------------------
for (const [id, want] of [['hover', 'hover'], ['focus', 'focus']]) {
  await open(`atoms-select--${id}`);
  await page.waitForTimeout(80);
  const r = await page.evaluate(() => {
    const s = document.querySelector('ds-select').shadowRoot.querySelector('select');
    s.style.transition = 'none';
    const root = getComputedStyle(document.documentElement);
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    const cs = getComputedStyle(s);
    return { bd: cs.borderTopColor, force: s.getAttribute('data-force'), ow: cs.outlineWidth, hover: conv(root.getPropertyValue('--ds-select-border-hover').trim()), focus: conv(root.getPropertyValue('--ds-select-border-focus').trim()) };
  });
  const ok = r.force === want && r.bd === r[want] && (want === 'focus' ? r.ow === '3px' : true);
  check(`${id} story forces the ${want} tokens${want === 'focus' ? ' and the ring' : ''}`, ok, JSON.stringify(r));
}

// Storybook's a11y addon runs its own axe pass inside the story iframe shortly after render. axe-core refuses to start
// while another run is in flight ("Axe is already running"), so a fixed sleep only works on a fast machine: it passed
// locally and failed on CI, and CPU_THROTTLE=4 reproduces it. Wait for the addon's pass to finish, and retry on the
// collision instead of guessing a delay.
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

// ---- 12. axe with real contrast on every Select story, both themes ------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of SELECT_STORIES) {
    await open(`atoms-select--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Select story (${SELECT_STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nselect browser: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
