#!/usr/bin/env node
// Real-browser battery for <ds-dialog> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no top layer, no inertness, no focus model and no accessibility tree.
//
// Covers (dialog.ac.md, the criteria the unit suite cannot see): computed colours = component tokens (and the backdrop's) in both modes; the
// three widths, the corners, the padding, the close button box and the footer's alignment from tokens; the dialog in the top layer with the
// page behind inert (a click on it, Tab, scroll); focus landing on the first body control, the first action of a destructive dialog and the
// close button when nothing else can take it, and returning to the opener; Escape, the close button, the backdrop and an action each closing
// with their reason, and a destructive dialog ignoring the backdrop; the dividers while the body scrolls; the role dialog named by the title
// and described by the first paragraph; toasts above an open dialog (visible, reachable, announced) and following it out when it closes;
// forced colours; reduced motion; 320 px and a short viewport; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Dialog story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const PREFIX = 'molecules-dialog--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-dialog-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-dialog,ds-button,ds-toast,ds-toaster')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-dialog', { state: 'attached' });
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
/** Opens the nth dialog of the story the way a person does: by pressing its button (keyboard), so focus return is real. */
const openNth = async (n = 0) => {
  await page.evaluate((n) => { document.querySelectorAll('ds-dialog')[n].previousElementSibling.focus(); }, n);
  await page.keyboard.press('Enter');
  await page.waitForFunction((n) => document.querySelectorAll('ds-dialog')[n].open, n);
  await page.waitForTimeout(250); // the enter animation
};
const deepActive = () => page.evaluate(() => { let a = document.activeElement; const chain = []; while (a) { chain.push(a.id || a.localName + (a.classList?.[0] ? '.' + a.classList[0] : '')); a = a.shadowRoot?.activeElement; } return chain.join(' > '); });
/** A blank page in the theme with dialogs set up by `html`. */
const fixture = async (html, theme = 'light', width = 1400, height = 900) => {
  await page.setViewportSize({ width, height });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate((html) => { document.body.innerHTML = `<button id="before">before</button>${html}<button id="after">after</button>`; }, html);
  await upd();
};
const LONG = Array.from({ length: 14 }, (_, i) => `<p>Paragraph ${i + 1}. A long body scrolls under the fixed header and footer.</p>`).join('');
const DLG = (attrs = '', body = '<p>People you invite can view this project.</p><ds-input id="in" aria-label="Email"></ds-input>', footer = true) => `<ds-dialog id="d" ${attrs}><span slot="title">Invite people</span>${body}${footer ? '<ds-button id="cancel" slot="footer" variant="outline" data-ds-close="cancel">Cancel</ds-button><ds-button id="ok" slot="footer" data-ds-close="confirm">Send</ds-button>' : ''}</ds-dialog>`;
const openId = async (id = 'd') => { await page.evaluate((id) => { document.getElementById(id).open = true; }, id); await upd(); await page.waitForTimeout(250); };
const record = () => page.evaluate(() => { window.__closes = []; document.querySelectorAll('ds-dialog').forEach((d) => d.addEventListener('ds-close', (e) => window.__closes.push({ ...e.detail, canceled: e.defaultPrevented }))); });

// ---- 1. computed colours = tokens, both modes ------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(DLG('', LONG), theme);
  await openId();
  const out = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-dialog-${n}`).trim());
    const sr = document.getElementById('d').shadowRoot;
    const dlg = sr.querySelector('dialog'); const d = getComputedStyle(dlg);
    return {
      background: [d.backgroundColor, tok('background')], border: [d.borderTopColor, tok('border')],
      title: [getComputedStyle(sr.querySelector('.title')).color, tok('title-foreground')],
      body: [getComputedStyle(sr.querySelector('.body')).color, tok('body-foreground')],
      close: [getComputedStyle(sr.querySelector('.close')).color, tok('close-foreground')],
      divider: [getComputedStyle(sr.querySelector('.divider.show') ?? sr.querySelectorAll('.divider')[1]).backgroundColor, tok('divider')],
      scrim: [getComputedStyle(dlg, '::backdrop').backgroundColor, tok('scrim')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. geometry from tokens ------------------------------------------------------------------------------------------------------
const widths = {};
for (const size of ['sm', 'md', 'lg']) {
  await fixture(DLG(`size="${size}"`));
  await openId();
  widths[size] = await page.evaluate(() => { const sr = document.getElementById('d').shadowRoot; const dlg = sr.querySelector('dialog'); const cs = getComputedStyle(dlg); const R = (e) => e.getBoundingClientRect(); const close = R(sr.querySelector('.close')); const footer = R(sr.querySelector('.footer')); const btns = [...document.getElementById('d').querySelectorAll('[slot=footer]')].map(R); return { w: Math.round(R(dlg).width), radius: cs.borderTopLeftRadius, border: cs.borderTopWidth, shadow: cs.boxShadow !== 'none', closeW: Math.round(close.width), closeH: Math.round(close.height), closeRadius: getComputedStyle(sr.querySelector('.close')).borderRadius, icon: Math.round(R(sr.querySelector('.close ds-icon')).width), padL: getComputedStyle(sr.querySelector('.header')).paddingLeft, want: getComputedStyle(document.documentElement).getPropertyValue('--ds-spacing-inset-md').trim() + 'px', gap: Math.round(btns[1].left - btns[0].right), rightAligned: Math.round(footer.right - btns[1].right - parseFloat(getComputedStyle(sr.querySelector('.footer')).paddingRight)) }; });
}
check('the dialog is 400, 560 and 720 wide at sm, md and lg', widths.sm.w === 400 && widths.md.w === 560 && widths.lg.w === 720, JSON.stringify([widths.sm.w, widths.md.w, widths.lg.w]));
check('16 px corners, a 1 px border and a shadow; the header is padded spacing/inset/md', widths.md.radius === '16px' && widths.md.border === '1px' && widths.md.shadow && widths.md.padL === widths.md.want, JSON.stringify(widths.md));
check('the close button is 32 x 32 with 6 px corners and a 20 px icon; the footer buttons are 8 apart and right-aligned', widths.md.closeW === 32 && widths.md.closeH === 32 && widths.md.closeRadius === '6px' && widths.md.icon === 20 && widths.md.gap === 8 && widths.md.rightAligned === 0, JSON.stringify(widths.md));

// ---- 3. top layer, inert page, focus ----------------------------------------------------------------------------------------------------
await fixture(DLG(''));
await record();
await page.evaluate(() => { document.getElementById('before').addEventListener('click', () => { window.__beforeClicked = true; }); });
await openId();
const hit = await page.evaluate(() => { const b = document.getElementById('before').getBoundingClientRect(); const e = document.elementFromPoint(b.left + 5, b.top + 5); return { target: e?.id || e?.localName, modal: document.getElementById('d').shadowRoot.querySelector('dialog').matches(':modal') }; });
await page.mouse.click(5, 5);
await page.waitForTimeout(80);
const stayed = await page.evaluate(() => ({ beforeClicked: !!window.__beforeClicked, open: document.getElementById('d').open }));
check('the dialog is a modal in the top layer: a press on the page behind it does not reach the page', hit.modal && !stayed.beforeClicked, JSON.stringify({ hit, stayed }));
const closedByBackdrop = await page.evaluate(() => window.__closes);
check('a press on the backdrop closes a default dialog with reason backdrop', closedByBackdrop.length === 1 && closedByBackdrop[0].reason === 'backdrop' && stayed.open === false, JSON.stringify(closedByBackdrop));
await fixture(DLG(''));
await page.evaluate(() => { document.getElementById('before').focus(); });
await record();
await openId();
check('focus lands on the first control of the body, not the close button', (await deepActive()).includes('input') && !(await deepActive()).includes('close'), await deepActive());
const walked = [];
for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); walked.push(await page.evaluate(() => { const d = document.getElementById('d'); const a = document.activeElement; return a.id === 'before' || a.id === 'after' ? 'PAGE' : d.contains(a) ? 'in' : 'browser'; })); }
check('Tab cycles through the dialog\'s controls (and the browser\'s own chrome) and never reaches the page behind', !walked.includes('PAGE') && walked.filter((w) => w === 'in').length >= 4, walked.join());
const shiftWalk = [];
for (let i = 0; i < 3; i++) { await page.keyboard.press('Shift+Tab'); shiftWalk.push(await page.evaluate(() => { const a = document.activeElement; return a.id === 'before' || a.id === 'after' ? 'PAGE' : 'ok'; })); }
check('Shift+Tab never reaches the page behind either', !shiftWalk.includes('PAGE'), shiftWalk.join());
const locked = await page.evaluate(() => document.documentElement.style.overflow);
check('the page does not scroll while the dialog is open', locked === 'hidden', locked);
await page.keyboard.press('Escape');
await page.waitForTimeout(100);
const esc = await page.evaluate(() => ({ closes: window.__closes, open: document.getElementById('d').open, overflow: document.documentElement.style.overflow }));
check('Escape closes with reason escape and the page scrolls again', esc.closes.length === 1 && esc.closes[0].reason === 'escape' && !esc.open && esc.overflow === '', JSON.stringify(esc));

// a press that begins inside the dialog and is released on the backdrop closes nothing (dialog-qa-2)
await fixture(DLG(''));
await record();
await openId();
const box = await page.evaluate(() => { const r = document.getElementById('d').shadowRoot.querySelector('dialog').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 40 }; });
await page.mouse.move(box.x, box.y);
await page.mouse.down();
await page.mouse.move(8, 8, { steps: 5 });
await page.mouse.up();
await page.waitForTimeout(100);
const dragged = await page.evaluate(() => ({ open: document.getElementById('d').open, closes: window.__closes }));
check('a press that starts inside the dialog and is released on the backdrop does not close it', dragged.open && dragged.closes.length === 0, JSON.stringify(dragged));
// destructive: first action, backdrop ignored
await fixture(DLG('intent="destructive"'));
await record();
await openId();
const destFocus = await deepActive();
await page.mouse.click(5, 5);
await page.waitForTimeout(80);
const destOpen = await page.evaluate(() => document.getElementById('d').open);
check('a destructive dialog starts focus on its first action and ignores the backdrop', destFocus.includes('cancel') && destOpen, `${destFocus} open=${destOpen}`);
// nothing focusable in the body: the footer, then the close button
await fixture(DLG('', '<p>Text only.</p>', true));
await openId();
const footerFocus = await deepActive();
await fixture(DLG('', '<p>Text only.</p>', false));
await openId();
const closeFocus = await deepActive();
check('with no control in the body the first action takes focus, and with no action the close button does', footerFocus.includes('cancel') && closeFocus.includes('button.close'), `${footerFocus} | ${closeFocus}`);

// ---- 4. closing: the close button, an action, a cancelled event; focus returns to the opener --------------------------------------
await open(`${PREFIX}playground`);
await page.evaluate(() => { window.__closes = []; document.querySelector('ds-dialog').addEventListener('ds-close', (e) => window.__closes.push({ ...e.detail })); });
await openNth(0);
await page.evaluate(() => { document.querySelector('ds-dialog').shadowRoot.querySelector('.close').click(); });
await page.waitForTimeout(100);
const afterClose = await page.evaluate(() => ({ closes: window.__closes, open: document.querySelector('ds-dialog').open, active: document.activeElement.localName, openerIsActive: document.activeElement === document.querySelector('ds-dialog').previousElementSibling }));
check('the close button closes with reason close-button and focus returns to the button that opened the dialog', afterClose.closes[0]?.reason === 'close-button' && !afterClose.open && afterClose.openerIsActive, JSON.stringify(afterClose));
await openNth(0);
await page.evaluate(() => { document.querySelector('[data-ds-close="confirm"]').click(); });
await page.waitForTimeout(100);
const action = await page.evaluate(() => ({ last: window.__closes.at(-1), open: document.querySelector('ds-dialog').open, rv: document.querySelector('ds-dialog').returnValue }));
check('an action with data-ds-close closes with reason action and its value as the return value', action.last.reason === 'action' && action.last.returnValue === 'confirm' && action.rv === 'confirm' && !action.open, JSON.stringify(action));
await page.evaluate(() => { document.querySelector('ds-dialog').addEventListener('ds-close', (e) => e.preventDefault(), { once: true }); });
await page.evaluate(() => { window.__cancel = (e) => e.preventDefault(); document.querySelector('ds-dialog').addEventListener('ds-close', window.__cancel); });
await openNth(0);
for (let i = 0; i < 5; i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(60); }
const kept = await page.evaluate(() => ({ open: document.querySelector('ds-dialog').open, native: document.querySelector('ds-dialog').shadowRoot.querySelector('dialog').open }));
check('a cancelled ds-close keeps the dialog open however many times Escape is pressed (dialog-qa-1)', kept.open === true && kept.native === true, JSON.stringify(kept));
await page.evaluate(() => document.querySelector('ds-dialog').removeEventListener('ds-close', window.__cancel));
await page.keyboard.press('Escape');
await page.waitForTimeout(100);
check('with the listener gone the next Escape closes it', await page.evaluate(() => !document.querySelector('ds-dialog').open));

// ---- 5. the dividers while the body scrolls ------------------------------------------------------------------------------------------------------
await fixture(DLG('', LONG), 'light', 1400, 700);
await openId();
const dividers = async () => page.evaluate(() => [...document.getElementById('d').shadowRoot.querySelectorAll('.divider')].map((d) => getComputedStyle(d).visibility === 'visible'));
const atTop = await dividers();
await page.evaluate(() => { const b = document.getElementById('d').shadowRoot.querySelector('.body'); b.scrollTop = 120; });
await page.waitForTimeout(120);
const middle = await dividers();
await page.evaluate(() => { const b = document.getElementById('d').shadowRoot.querySelector('.body'); b.scrollTop = b.scrollHeight; });
await page.waitForTimeout(120);
const atEnd = await dividers();
const fixedParts = await page.evaluate(() => { const sr = document.getElementById('d').shadowRoot; const R = (s) => sr.querySelector(s).getBoundingClientRect(); const dlg = R('dialog'); return { headerTop: Math.round(R('.header').top - dlg.top), footerBottom: Math.round(dlg.bottom - R('.footer').bottom), bodyScrolls: sr.querySelector('.body').scrollHeight > sr.querySelector('.body').clientHeight }; });
check('the dividers show only where content remains: under the header once scrolled, above the footer until the end', atTop.join() === 'false,true' && middle.join() === 'true,true' && atEnd.join() === 'true,false', JSON.stringify({ atTop, middle, atEnd }));
check('only the body scrolls: the header and the footer stay at the dialog\'s edges', fixedParts.bodyScrolls && fixedParts.headerTop <= 1 && fixedParts.footerBottom <= 1, JSON.stringify(fixedParts));

// ---- 6. the accessibility tree ----------------------------------------------------------------------------------------------------------------
await fixture(DLG(''));
await openId();
const tree = await readTree(cdp);
const dlgNode = tree.find((n) => !n.ignored && n.role === 'dialog');
check('the open dialog is a dialog named by its title and described by the first paragraph', dlgNode && dlgNode.name === 'Invite people' && dlgNode.desc.includes('People you invite'), JSON.stringify(dlgNode));
const exposed = tree.filter((n) => !n.ignored && n.role === 'button' && (n.name === 'before' || n.name === 'after'));
check('the page behind is not in the accessibility tree while the dialog is open', exposed.length === 0, JSON.stringify(exposed.map((n) => n.name)));
const closeNodes = tree.filter((n) => !n.ignored && n.role === 'button' && n.name === 'Close');
check('there is one Close button', closeNodes.length === 1, String(closeNodes.length));

// ---- 7. toasts above an open dialog and out with it ----------------------------------------------------------------------------------------------
await open(`${PREFIX}with-toast`);
await openNth(0);
await page.getByText('Copy link').click();
await page.waitForFunction(() => !!document.querySelector('ds-dialog')?.shadowRoot?.querySelector('ds-toaster ds-toast'));
await page.waitForTimeout(300);
const toastHit = await page.evaluate(() => {
  const dialog = document.querySelector('ds-dialog'); const toaster = dialog.shadowRoot.querySelector('ds-toaster'); const t = toaster.querySelector('ds-toast'); const r = t.getBoundingClientRect();
  const el = dialog.shadowRoot.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { inside: t.getRootNode() === dialog.shadowRoot, visibleOnTop: !!el && (el === t || t.contains(el) || el.closest?.('ds-toast') === t), topmost: el?.localName, popover: toaster.matches(':popover-open'), pageToasters: document.querySelectorAll('body > ds-toaster').length, width: Math.round(r.width) };
});
check('toast() while a dialog is open puts the toast in the dialog\'s toaster, drawn above the dialog and the backdrop', toastHit.inside && toastHit.visibleOnTop && toastHit.popover && toastHit.pageToasters === 0, JSON.stringify(toastHit));
const toastTree = await readTree(cdp);
const region = toastTree.find((n) => !n.ignored && n.role === 'region' && n.name === 'Notifications');
check('the toast\'s region is in the accessibility tree, inside the modal', !!region, JSON.stringify(region));
await page.evaluate(() => { document.querySelector('ds-dialog').shadowRoot.querySelector('.close').focus(); });
const reach = [];
for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); reach.push(await deepActive()); }
check('Tab reaches the toast\'s close button from inside the dialog', reach.some((r) => r.includes('ds-toast') && r.includes('button.close')), reach.join(' | '));
await page.evaluate(() => { document.querySelector('ds-dialog').open = false; });
await page.waitForTimeout(200);
const moved = await page.evaluate(() => { const t = document.querySelector('ds-toast'); return { connected: !!t, inPage: !!t && t.closest('ds-toaster')?.parentElement === document.body, hasToast: document.querySelectorAll('ds-toast').length }; });
check('when the dialog closes its live toast moves to the page toaster', moved.connected && moved.inPage && moved.hasToast === 1, JSON.stringify(moved));

// ---- 7b. toasts in a dialog: bottom-end from 600 px wide, the top of the viewport below it (ruled 2026-11-10) ---------------------------------------------------------------
for (const [width, top] of [[900, false], [420, true]]) {
  await page.setViewportSize({ width, height: 700 });
  await open(`${PREFIX}with-toast`);
  await openNth(0);
  await page.getByText('Copy link').click();
  await page.waitForFunction(() => !!document.querySelector('ds-dialog')?.shadowRoot?.querySelector('ds-toaster ds-toast'));
  await page.waitForTimeout(300);
  const placed = await page.evaluate(() => { const t = document.querySelector('ds-dialog').shadowRoot.querySelector('ds-toaster ds-toast').getBoundingClientRect(); return { top: Math.round(t.top), bottom: Math.round(innerHeight - t.bottom) }; });
  check(`at ${width} px wide the dialog's toast sits ${top ? 'at the top' : 'at the bottom'} of the viewport`, top ? placed.top < 40 && placed.bottom > 400 : placed.bottom < 40 && placed.top > 400, JSON.stringify(placed));
}
await page.setViewportSize({ width: 1400, height: 900 });

// ---- 8. forced colours and reduced motion -----------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(DLG(''));
await openId();
const forced = await page.evaluate(() => { const c = getComputedStyle(document.getElementById('d').shadowRoot.querySelector('dialog')); return { w: c.borderTopWidth, style: c.borderTopStyle }; });
check('forced colours: the dialog keeps a 1 px border', forced.w === '1px' && forced.style === 'solid', JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await fixture(DLG(''));
await page.evaluate(() => { document.getElementById('d').open = true; });
await page.waitForTimeout(30);
const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().duration > 0).length);
check('under reduced motion nothing animates on open', running === 0, String(running));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
await page.evaluate(() => { const a = document.getElementById('d'); if (a) a.open = false; });

// ---- 8b. a very short viewport: the primary action stays reachable (dialog-qa-10) ----------------------------------------------------------------
await fixture(DLG('size="sm"', LONG), 'light', 320, 180);
await openId();
const tiny = await page.evaluate(() => { const sr = document.getElementById('d').shadowRoot; const dlg = sr.querySelector('dialog'); return { scrolls: dlg.scrollHeight > dlg.clientHeight, canReach: getComputedStyle(dlg).overflowY }; });
await page.evaluate(() => { document.getElementById('ok').scrollIntoView(); });
const okVisible = await page.evaluate(() => { const r = document.getElementById('ok').getBoundingClientRect(); const d = document.getElementById('d').shadowRoot.querySelector('dialog').getBoundingClientRect(); return r.bottom <= d.bottom + 1 && r.top >= d.top - 1; });
check('at 320 x 180 the dialog scrolls as a whole and the primary action can be brought into view', tiny.canReach === 'auto' && okVisible, JSON.stringify({ tiny, okVisible }));

// ---- 9. narrow and short viewports ----------------------------------------------------------------------------------------------------------------
await fixture(DLG('size="lg"', LONG), 'light', 320, 400);
await openId();
const narrow = await page.evaluate(() => { const sr = document.getElementById('d').shadowRoot; const R = (s) => sr.querySelector(s).getBoundingClientRect(); const dlg = R('dialog'); return { w: Math.round(dlg.width), h: Math.round(dlg.height), left: Math.round(dlg.left), over: document.documentElement.scrollWidth - document.documentElement.clientWidth, headerVisible: R('.header').top >= dlg.top - 1, footerVisible: R('.footer').bottom <= dlg.bottom + 1, bodyScrolls: sr.querySelector('.body').scrollHeight > sr.querySelector('.body').clientHeight }; });
check('at 320 x 400 the large dialog is the viewport less a 16 px gutter each side, never taller than the viewport less the same, and the body scrolls under its header and footer', narrow.w === 288 && narrow.left === 16 && narrow.h <= 368 && narrow.over <= 0 && narrow.headerVisible && narrow.footerVisible && narrow.bodyScrolls, JSON.stringify(narrow));
{
  await page.setViewportSize({ width: 320, height: 700 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(80);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id} +${over}px`);
    await page.evaluate(() => { const d = document.querySelectorAll('ds-dialog')[0]; d.open = true; });
    await page.waitForTimeout(250);
    const over2 = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over2 > 0) bad.push(`${id} open +${over2}px`);
  }
  check(`every Dialog story (${STORIES.length}) fits a 320 px viewport, closed and open, with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

// Storybook's a11y addon runs its own axe pass in the story iframe; axe-core refuses to start while another run is in flight, so wait and retry.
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

// ---- 10. axe with real contrast on every Dialog story, closed and open, both themes ----------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    let res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
    await page.evaluate(() => { document.querySelectorAll('ds-dialog')[0].open = true; });
    await page.waitForTimeout(300);
    res = await analyze('ds-dialog');
    for (const v of res.violations) bad.push(`${id} open: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Dialog story (${STORIES.length}), closed and open · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

// ---- 11. what a screen reader is told (toast-a11y-9): a toast is said by the toaster that can be heard, once ------------------------------------------------
await open(`${PREFIX}playground`);
const told = await page.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const d = document.querySelector('ds-dialog');
  const Toast = customElements.get('ds-toaster');
  const pageToaster = document.body.appendChild(new Toast());
  const said = (t) => [...t.shadowRoot.querySelector('.announcer').children].map((e) => e.textContent).join('|');
  const own = () => d.shadowRoot.querySelector('ds-toaster');
  // a plain modal dialog is open beside it (toast-qa-35)
  const n = document.body.appendChild(document.createElement('dialog'));
  n.showModal(); d.open = true; await d.updateComplete; await wait(50);
  own().show({ title: 'Above', duration: 0 }); await wait(400);
  const above = said(own());
  own().toasts.forEach((t) => t.leave('close'));
  d.open = false; await d.updateComplete; n.close(); n.remove(); await wait(400);
  // the page's toast waits while the dialog covers it (toast-qa-30)
  pageToaster.show({ title: 'Under', duration: 0 }); d.open = true; await d.updateComplete; await wait(900);
  const during = said(pageToaster);
  d.open = false; await d.updateComplete; await wait(900);
  return { above, during, after: said(pageToaster) };
});
check('a toast in the dialog is said over another open modal; a page toast waits until the dialog closes', told.above === 'Above' && told.during === '' && told.after === 'Under', JSON.stringify(told));

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ndialog browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
