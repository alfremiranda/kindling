import { initViewport } from './viewport';
import { initCollapsibles } from './collapse';
// Free variable fonts (kickoff decision: Inter Variable + Geist Mono), registered under the names the tokens use.
import interUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import geistMonoUrl from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url';
import '@kindling-ds/tokens/tokens.css';
import '@kindling-ds/tokens/typography.css';
import '@kindling-ds/tokens/effects.css';
import '@kindling-ds/tokens/motion.css';
import './studio.css';
import '@kindling-ds/core';
import { generateTheme, toCSS, toThemeCode, PRESETS, PRESET_IDS, RADII, RADIUS_IDS, SHADOW_IDS, NEUTRAL_IDS, FONTS, STATUS_IDS } from '@kindling-ds/theme';
import type { PartialThemeConfig, Theme, StatusId } from '@kindling-ds/theme';
import { BOARDS } from './artboards';
import { initMotionDemo } from './motion-demo';
import { contrast } from './contrast';
import { openPicker } from './color-picker';
import { themeProps } from './css-blocks';
import type { Props } from './css-blocks';
import { swatchSelect } from './swatch-select';
import type { Item } from './swatch-select';
import { CodeError, DEFAULT_NAME, configOf, defaultState, fromCode, fromHash, toHash, toShortCode } from './theme-state';
import type { State } from './theme-state';

const fontFace = (family: string, url: string) => `@font-face { font-family: ${JSON.stringify(family)}; font-style: normal; font-weight: 100 900; font-display: swap; src: url(${url}) format("woff2-variations"); }`;
const fonts = document.createElement('style');
fonts.textContent = [fontFace('Inter', interUrl), fontFace('Geist Mono', geistMonoUrl)].join('\n');
document.head.append(fonts);

const $ = (id: string): any => document.getElementById(id);
const STORE = 'kindling-studio-v3';
const PREVIEW_STORE = 'kindling-studio-preview';
const NEUTRAL_NAMES: Record<string, string> = { kindling: 'Kindling', slate: 'Slate', stone: 'Stone', pure: 'Pure', tint: 'Tint' };
const PRESET_NAMES: Record<string, string> = { default: 'Default', minimal: 'Minimal', playful: 'Playful', enterprise: 'Enterprise' };
const SHADOW_NAMES: Record<string, string> = { flat: 'Flat', soft: 'Soft', strong: 'Strong' };
const STATUS_NAMES: Record<StatusId, [string, 'red' | 'green' | 'amber' | 'blue']> = { danger: ['Danger', 'red'], success: ['Success', 'green'], warning: ['Warning', 'amber'], info: ['Info', 'blue'] };
const RADIUS_LABEL = (r: string) => (r === 'full' ? 'Full' : String(RADII[r as keyof typeof RADII].values[0]));

/* ===== state: link, then this browser, then Kindling's default ===== */
function load(): State {
  const fromLink = fromHash(location.hash);
  if (fromLink) return fromLink;
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) {
      const j = JSON.parse(raw);
      return fromCode(j, typeof j.name === 'string' ? j.name : DEFAULT_NAME);
    }
  } catch { /* an unreadable save is ignored */ }
  return defaultState();
}
let S: State = load();
let pvMode: 'light' | 'dark' = 'light';
try { const v = localStorage.getItem(PREVIEW_STORE); if (v === 'dark' || v === 'light') pvMode = v; } catch { /* storage blocked */ }

/* ===== theme (memoised: a picker drag renders many times) ===== */
const themes = new Map<string, Theme>();
const themeOf = (config: PartialThemeConfig): Theme => {
  const key = JSON.stringify(config);
  let t = themes.get(key);
  if (!t) { if (themes.size > 60) themes.clear(); t = generateTheme(config); themes.set(key, t); }
  return t;
};
const cssCache = new Map<Theme, { light: Props; dark: Props }>();
const propsOf = (theme: Theme) => {
  let p = cssCache.get(theme);
  if (!p) { cssCache.clear(); p = themeProps(toCSS(theme)); cssCache.set(theme, p); }
  return p;
};
const sameConfig = (a: any, b: any) => ['accent', 'neutral', 'radius', 'scale', 'shadow'].every((k) => String(a[k]).toLowerCase() === String(b[k]).toLowerCase()) && JSON.stringify(a.fonts) === JSON.stringify(b.fonts) && JSON.stringify(a.status) === JSON.stringify(b.status);
const presetOf = () => PRESET_IDS.find((id) => sameConfig(S.config, PRESETS[id])) ?? 'custom';

/* ===== artboards ===== */
$('world').innerHTML = BOARDS.map(([n, id, x, y, f]) => `<section class="board" style="left:${x}px;top:${y}px" aria-label="${n} artboard"><div class="board-name">${n} <span class="bm">light</span></div><div class="frame" id="${id}">${f()}</div></section>`).join('');
initCollapsibles();
const motionDemo = initMotionDemo($('fMot'));
document.querySelectorAll<HTMLElement>('#motionScheme button').forEach((b) => b.addEventListener('click', () => motionDemo.setScheme(b.dataset.scheme as 'steady' | 'lively')));
initViewport($('canvas'), $('world'), $('zoomHud'));
document.querySelectorAll<HTMLElement>('[data-al]').forEach((e) => { (e as any).ariaLabel = e.dataset.al; });

// A dialog in an artboard is a picture of the open state, not a modal over the Studio: its native <dialog> is opened in place
// (the open attribute, not showModal), centred in its artboard, and the artboard behind it is inert.
async function placeDialogs() {
  for (const d of document.querySelectorAll<any>('ds-dialog.inline-dlg')) {
    await d.updateComplete;
    const n = d.shadowRoot?.querySelector('dialog');
    if (!n) continue;
    n.setAttribute('open', '');
    // In a component cell the caption sits on top: keep the dialog below it instead of centring over it.
    const inCell = !!d.closest('.cell');
    Object.assign(n.style, { position: 'absolute', inset: inCell ? '40px 0 0 0' : '0', margin: 'auto', height: 'fit-content', zIndex: '1' });
  }
  $('fSet').setAttribute('inert', '');
}

function applyTo(el: HTMLElement, p: { light: Props; dark: Props }, mode: 'light' | 'dark') {
  const s = el.style;
  for (const k in p.light) s.setProperty(k, p.light[k]!);
  if (mode === 'dark') for (const k in p.dark) s.setProperty(k, p.dark[k]!);
  s.colorScheme = mode;
}

/* ===== checks: the engine's colours, composited on their real surface ===== */
const PAIRS: [string, string, string, number][] = [
  ['Body text', '--ds-color-foreground-default', '--ds-color-background-default', 4.5],
  ['Helper text', '--ds-color-foreground-muted', '--ds-color-background-subtle', 4.5],
  ['Button label', '--ds-color-foreground-inverse', '--ds-color-action-primary-default', 4.5],
  ['Label, hover', '--ds-color-foreground-inverse', '--ds-color-action-primary-hover', 4.5],
  ['Link', '--ds-color-action-primary-default', '--ds-color-background-default', 4.5],
  ['Focus ring', '--ds-color-action-primary-focus', '--ds-color-background-default', 3],
  ['Field border', '--ds-select-border-default', '--ds-color-background-default', 3],
  ['Error text', '--ds-field-error-foreground', '--ds-color-background-default', 4.5],
  ['Danger button', '--ds-color-foreground-inverse', '--ds-color-action-danger-default', 4.5],
  ['Success text', '--ds-color-status-success-foreground', '--ds-color-status-success-background', 4.5],
  ['Warning text', '--ds-color-status-warning-foreground', '--ds-color-status-warning-background', 4.5],
];
export function checks(p: { light: Props; dark: Props }) {
  return PAIRS.map(([l, f, b, min]) => ({
    l, min,
    v: (['light', 'dark'] as const).map((m) => {
      const all = m === 'dark' ? { ...p.light, ...p.dark } : p.light;
      return contrast(all[f]!, all[b]!, all['--ds-color-background-default']!);
    }),
  }));
}

/* ===== inspector ===== */
function group(el: HTMLElement, items: [string, string][], cur: string, pick: (k: string) => void, draw: (b: HTMLButtonElement, k: string, v: string) => void) {
  el.innerHTML = '';
  for (const [k, v] of items) {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', String(k === cur));
    draw(b, k, v);
    b.onclick = () => pick(k);
    el.appendChild(b);
  }
}
const say = (() => { let t: number; return (m: string) => { clearTimeout(t); t = window.setTimeout(() => { $('live').textContent = m; }, 1000); }; })();
let lastFlag = '';
let lastSum = '';

const neutralBars = (k: string) => {
  const r = themeOf({ ...S.config, neutral: k as any }).ramps.gray;
  return `<span class="bars" aria-hidden="true" style="display:flex;width:100%;height:100%;border-radius:2px;overflow:hidden">${[1, 4, 7, 10].map((i) => `<i style="flex:1;background:${r[i]}"></i>`).join('')}</span>`;
};
const NS = swatchSelect($('neutral'), { label: 'lNeut', value: S.config.neutral, items: () => NEUTRAL_IDS.map((k): Item => [k, NEUTRAL_NAMES[k]!]), preview: (it) => neutralBars(it[0]), onPick: (k) => update({ neutral: k as any }) });
const fontItems = (): Item[] => FONTS.map((f) => [f, f, `'${f}'`]);
const FH = swatchSelect($('fHead'), { label: 'lHead', value: S.config.fonts.heading, items: fontItems, preview: () => '', onPick: (v) => update({ fonts: { ...S.config.fonts, heading: v } }) });
const FB = swatchSelect($('fBody'), { label: 'lBody', value: S.config.fonts.body, items: fontItems, preview: () => '', onPick: (v) => update({ fonts: { ...S.config.fonts, body: v } }) });

function render() {
  const theme = themeOf(S.config);
  const props = propsOf(theme);
  const c = S.config;
  for (const [, id] of BOARDS) applyTo($(id), props, pvMode);
  document.querySelectorAll('.board .bm').forEach((e) => { e.textContent = pvMode; });
  if (document.activeElement !== $('tname')) $('tname').value = S.name || '';

  const sb = $('status');
  sb.innerHTML = STATUS_IDS.map((k) => `<div class="grp"><span class="lab">${STATUS_NAMES[k][0]}</span><label class="cf"><span class="sw"><i style="background:${c.status[k]}"></i><button type="button" class="swbtn" data-st="${k}" aria-haspopup="dialog" aria-label="${STATUS_NAMES[k][0]} colour"></button></span><input type="text" data-sth="${k}" value="${c.status[k].slice(1).toUpperCase()}" maxlength="7" spellcheck="false" aria-label="${STATUS_NAMES[k][0]} hex"></label></div>`).join('');
  sb.querySelectorAll('[data-st]').forEach((i: HTMLElement) => i.addEventListener('click', () => {
    const k = i.dataset.st as StatusId;
    openPicker(i, S.config.status[k], themeOf(S.config).ramps.gray[0]!, STATUS_NAMES[k][0], (v) => setStatus(k, v));
  }));
  sb.querySelectorAll('[data-sth]').forEach((i: HTMLInputElement) => i.addEventListener('change', (e: Event) => {
    const v = '#' + (e.target as HTMLInputElement).value.replace('#', '');
    if (/^#[0-9a-fA-F]{6}$/.test(v)) setStatus(i.dataset.sth as StatusId, v);
  }));
  const moved = STATUS_IDS.filter((k) => theme.ramps[STATUS_NAMES[k][1]][6]!.toLowerCase() !== c.status[k].toLowerCase()).map((k) => STATUS_NAMES[k][0]);
  $('statusFlag').className = 'flag';
  $('statusFlag').innerHTML = moved.length ? `<ds-icon name="info" size="sm"></ds-icon><span>${moved.join(', ')}: buttons and text use a deeper shade of the same hue that reaches 4.5:1.</span>` : '';

  group($('shadows'), SHADOW_IDS.map((k) => [k, SHADOW_NAMES[k]!]), c.shadow, (k) => update({ shadow: k as any }), (b, _k, v) => { b.textContent = v; });
  const cur = presetOf();
  group($('presets'), PRESET_IDS.map((k) => [k, PRESET_NAMES[k]!]), cur, (k) => { S = { name: S.name, config: configOf({ preset: k as any }) }; render(); }, (b, k, name) => {
    b.className = 'pre';
    const pt = themeOf({ preset: k as any });
    const n = pt.ramps.gray, a = pt.ramps.brand;
    b.innerHTML = `<span class="chipline" aria-hidden="true">${[n[1], n[7], a[3], a[6], a[8]].map((x) => `<i style="background:${x}"></i>`).join('')}</span><span class="nm"><span>${name}</span><span class="aa" style="font-family:'${PRESETS[k as keyof typeof PRESETS].fonts.heading}'" aria-hidden="true">Aa</span></span>`;
  });

  $('swFill').style.background = c.accent;
  if (document.activeElement !== $('hex')) $('hex').value = c.accent.replace('#', '');
  const used = theme.ramps.brand[6]!;
  const fixed = used.toLowerCase() !== c.accent.toLowerCase();
  const ratio = contrast(c.accent, theme.ramps.gray[0]!);
  $('flag').className = 'flag' + (fixed ? '' : ' ok');
  $('flag').innerHTML = fixed
    ? `<ds-icon name="info" size="sm"></ds-icon><span>${ratio.toFixed(2)}:1 on the light page. Buttons and text use <span class="chip" style="background:${used}"></span><b>${used.slice(1).toUpperCase()}</b>, a deeper shade that reaches 4.5:1.</span>`
    : `<ds-icon name="check-circle" size="sm"></ds-icon><span>Used as is: ${ratio.toFixed(2)}:1 on the light page and with button text.</span>`;
  if (fixed !== (lastFlag === 'fixed')) { lastFlag = fixed ? 'fixed' : 'ok'; say($('flag').textContent); }

  NS.set(c.neutral); NS.redraw(); FH.set(c.fonts.heading); FB.set(c.fonts.body);
  group($('radii'), RADIUS_IDS.map((k) => [k, RADIUS_LABEL(k)]), c.radius, (k) => update({ radius: k as any }), (b, k, v) => { b.textContent = v; b.setAttribute('aria-label', (k === 'full' ? 'Full' : v + ' px') + ' corners'); });
  $('sVal').textContent = c.scale + '%';
  $('sDown').setAttribute('aria-disabled', String(c.scale <= 90));
  $('sUp').setAttribute('aria-disabled', String(c.scale >= 110));

  const cs = checks(props);
  const bad = cs.reduce((n, x) => n + x.v.filter((r) => r < x.min).length, 0);
  const tot = cs.length * 2;
  const sum = bad ? `${bad} of ${tot} fail${bad === 1 ? 's' : ''}` : `${tot} of ${tot} pass`;
  $('ckSum').textContent = sum;
  $('ckSum').className = 'cksum' + (bad ? ' bad' : '');
  if (sum !== lastSum) { if (lastSum) say('Checks: ' + sum); lastSum = sum; }
  $('ckRows').innerHTML = cs.map((x) => {
    const ok = x.v.every((r) => r >= x.min);
    return `<div class="ck">${ok ? '<span class="d" aria-hidden="true"></span>' : '<ds-icon name="alert-circle" size="sm" label="Fails"></ds-icon>'}<span>${x.l} <span class="thr">${x.min}:1</span></span>${x.v.map((r) => `<span class="v${r < x.min ? ' bad' : ''}">${r < x.min ? '<ds-icon name="alert-circle" size="sm"></ds-icon>' : ''}${r.toFixed(2)}</span>`).join('')}</div>`;
  }).join('');
  renderExport(theme);
  save();
}

function update(patch: PartialThemeConfig) {
  try { S = { name: S.name, config: configOf({ ...S.config, ...patch }) }; } catch { return; }
  render();
}
const setStatus = (k: StatusId, v: string) => update({ status: { ...S.config.status, [k]: v.toLowerCase() } });

function save() {
  const code = { ...JSON.parse(toShortCode(S.config)), name: S.name };
  try { localStorage.setItem(STORE, JSON.stringify(code)); } catch { /* storage blocked: the link still carries the theme */ }
  try { history.replaceState(null, '', toHash(S)); } catch { /* sandboxed frames */ }
}

/* ===== export ===== */
let ex: 'react' | 'web' = 'react';
function renderExport(theme: Theme) {
  group($('exT'), [['react', 'React'], ['web', 'Web Components']], ex, (k) => { ex = k as any; renderExport(theme); }, (b, _k, v) => { b.textContent = v; });
  $('tcode').textContent = toShortCode(S.config).replace(/,"/g, ',\n "');
  $('cInstall').textContent = ex === 'react' ? 'npm i @kindling-ds/react @kindling-ds/tokens' : 'npm i @kindling-ds/core @kindling-ds/tokens';
  $('cImport').textContent = ex === 'react' ? 'import "./kindling-theme.css";\nimport { Button } from "@kindling-ds/react";' : 'import "@kindling-ds/core";\nimport "./kindling-theme.css";';
}
const download = (name: string, text: string, type: string) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
const perr = (m: string) => { $('pasteErr').innerHTML = m ? `<ds-icon name="alert-circle" size="sm"></ds-icon><span>${m}</span>` : ''; };

/* ===== wiring ===== */
$('pick').addEventListener('click', () => openPicker($('pick'), S.config.accent, themeOf(S.config).ramps.gray[0]!, 'Accent', (v) => update({ accent: v })));
$('hex').addEventListener('input', (e: any) => {
  const v = '#' + e.target.value.replace('#', '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(v)) update({ accent: v.toLowerCase() });
});
$('sDown').onclick = () => update({ scale: Math.max(90, S.config.scale - 5) });
$('sUp').onclick = () => update({ scale: Math.min(110, S.config.scale + 5) });
$('tname').addEventListener('input', (e: any) => { S = { ...S, name: e.target.value }; save(); });
$('copyCode').addEventListener('click', async () => {
  perr('');
  try { await navigator.clipboard.writeText(toShortCode(S.config)); say('Theme code copied'); }
  catch {
    const r = document.createRange();
    r.selectNodeContents($('tcode'));
    const s = getSelection()!;
    s.removeAllRanges();
    s.addRange(r);
    say('Theme code selected. Press Command C (Ctrl C on Windows) to copy.');
  }
});
$('pasteCode').addEventListener('click', async () => {
  let txt: string;
  try { txt = await navigator.clipboard.readText(); }
  catch { perr('The browser did not allow reading the clipboard. Allow it for this page, then press Paste theme code again.'); return; }
  try { S = fromCode(txt, S.name); perr(''); render(); say('Theme loaded'); }
  catch (e) { if (!(e instanceof CodeError)) throw e; perr('That isn’t Kindling theme code. Your theme hasn’t changed.'); }
});
$('dlCss').addEventListener('click', () => download('kindling-theme.css', toCSS(themeOf(S.config), { name: S.name || 'Untitled' }), 'text/css'));
$('dlJson').addEventListener('click', () => download('tokens.json', JSON.stringify(toThemeCode(themeOf(S.config), S.name || DEFAULT_NAME), null, 2), 'application/json'));
const tab = (t: string) => { $('itabs').value = t; $('design').hidden = t !== 'design'; $('export').hidden = t !== 'export'; };
$('itabs').addEventListener('ds-change', (e: any) => tab((e.detail && e.detail.value) || $('itabs').value));
$('exportBtn').addEventListener('click', () => tab('export'));

// the chrome follows the viewer's theme with Kindling's own dark mode; the switch changes only the artboards
const mq = matchMedia('(prefers-color-scheme: dark)');
const syncTheme = () => {
  const t = mq.matches ? 'dark' : 'light';
  $('shell').setAttribute('data-theme', t);
  document.body.setAttribute('data-theme', t);
  document.documentElement.setAttribute('data-theme', t);
};
const syncSw = () => document.querySelectorAll<HTMLElement>('.modesw button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === pvMode)));
document.querySelectorAll<HTMLElement>('.modesw button').forEach((b) => b.addEventListener('click', () => {
  pvMode = b.dataset.mode as 'light' | 'dark';
  try { localStorage.setItem(PREVIEW_STORE, pvMode); } catch { /* storage blocked */ }
  syncSw(); render(); say((pvMode === 'dark' ? 'Dark' : 'Light') + ' artboards');
}));
mq.addEventListener('change', syncTheme);
syncTheme(); syncSw();

/* ===== small screens: the page that asks for a larger screen ===== */
$('copyLink').addEventListener('click', async () => {
  const status = (m: string, bad = false) => { $('gateMsgStatus').innerHTML = m ? (bad ? `<ds-icon name="alert-circle" size="sm"></ds-icon><span>${m}</span>` : `<span class="ok-msg">${m}</span>`) : ''; $('gateMsgStatus').style.color = bad ? '' : 'var(--t-fg2)'; };
  try { await navigator.clipboard.writeText(location.href); status('Link copied'); }
  catch { status('Couldn’t copy. Select the address bar and copy it.', true); }
});
$('openAnyway').addEventListener('click', (e: Event) => { e.preventDefault(); document.body.setAttribute('data-editor', ''); });

await Promise.all(['ds-select', 'ds-dialog', 'ds-tooltip', 'ds-tabs'].map((t) => customElements.whenDefined(t)));
render();
await placeDialogs();
// tooltips live in the top layer; the floating panels are opened after them so they stay on top
$('shareTip').open = true;
await $('shareTip').updateComplete;
await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
// Below 1600 px the open panel would sit over the Dashboard artboard, so it starts collapsed there.
if (innerWidth < 1600) $('ckToggle').setAttribute('aria-expanded', 'false');
$('ckToggle').addEventListener('click', (e: Event) => { const b = e.currentTarget as HTMLElement; b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true')); });
for (const id of ['insp', 'checks', 'modesw']) $(id).showPopover();
