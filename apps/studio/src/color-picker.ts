/** Studio/Colour Picker: one floating picker laid out like Figma's (colour area, eyedropper, hue slider, hex, live contrast with an AA mark).
 *  Native <input type=color> is gone: its OS window cannot be styled and differs per browser. */
import { contrast } from './contrast';

type HSV = [number, number, number]; // h 0-360, s 0-1, v 0-1
export const hexToHsv = (hex: string): HSV => {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, mx ? d / mx : 0, mx];
};
export const hsvToHex = ([h, s, v]: HSV): string => {
  const f = (n: number) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  return '#' + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
};

const hexToHsl = (hex: string): [number, number, number] => {
  const [h, sv, v] = hexToHsv(hex);
  const l = v * (1 - sv / 2);
  return [Math.round(h), Math.round((l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l)) * 100), Math.round(l * 100)];
};
const hslToHex = (h: number, s: number, l: number): string => {
  s /= 100; l /= 100;
  const v = l + s * Math.min(l, 1 - l);
  return hsvToHex([h, v ? 2 * (1 - l / v) : 0, v]);
};

let el: HTMLElement | null = null;
let cleanup: (() => void) | null = null;

export function closePicker() { cleanup?.(); }

/** Opens the picker next to `anchor`. `onInput` fires on every change with a lowercase #rrggbb. `against` is the surface the ratio is read on. */
export function openPicker(anchor: HTMLElement, value: string, against: string, label: string, onInput: (hex: string) => void) {
  closePicker();
  let hsv = hexToHsv(value);
  const p = document.createElement('div');
  p.className = 'cpick';
  p.setAttribute('role', 'dialog');
  p.setAttribute('aria-label', label + ' colour picker');
  p.innerHTML = `
    <div class="cp-head"><span>Custom</span><button type="button" class="cp-x" aria-label="Close colour picker">&times;</button></div>
    <div class="cp-ratio"><span class="cp-chip"></span><span class="cp-r"></span><span class="cp-aa"></span></div>
    <div class="cp-area" tabindex="0" role="application" aria-label="Saturation and brightness. Arrow keys move, Shift for larger steps."><div class="cp-fail" aria-hidden="true"></div><svg class="cp-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" vector-effect="non-scaling-stroke"/></svg><div class="cp-knob"></div></div>
    <div class="cp-row">
      <button type="button" class="cp-eye" aria-label="Pick colour from screen"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 2.5l3 3-2 2-3-3zM8.5 4.5l-5.5 5.5v3h3l5.5-5.5"/></svg></button>
      <input class="cp-hue" type="range" min="0" max="360" step="1" aria-label="Hue">
    </div>
    <div class="cp-row cp-fmtrow">
      <select class="cp-fmt" aria-label="Colour format"><option value="hex">Hex</option><option value="hsl">HSL</option></select>
      <div class="cp-fields cp-hexf"><input class="cp-hex" type="text" maxlength="7" spellcheck="false" aria-label="Hex"></div>
      <div class="cp-fields cp-hslf" hidden><input class="cp-n" data-i="0" type="number" min="0" max="360" aria-label="Hue degrees"><input class="cp-n" data-i="1" type="number" min="0" max="100" aria-label="Saturation percent"><input class="cp-n" data-i="2" type="number" min="0" max="100" aria-label="Lightness percent"></div>
    </div>`;
  document.body.append(p);
  el = p;
  const q = <T extends HTMLElement>(s: string) => p.querySelector(s) as T;
  const area = q('.cp-area'), knob = q('.cp-knob'), hue = q<HTMLInputElement>('.cp-hue'), hex = q<HTMLInputElement>('.cp-hex');
  const eye = q<HTMLButtonElement>('.cp-eye');
  if (!('EyeDropper' in window)) eye.hidden = true;
  const fmt = q<HTMLSelectElement>('.cp-fmt'), hexf = q('.cp-hexf'), hslf = q('.cp-hslf');
  const nums = [...p.querySelectorAll<HTMLInputElement>('.cp-n')];
  fmt.addEventListener('change', () => { hexf.hidden = fmt.value !== 'hex'; hslf.hidden = fmt.value !== 'hsl'; });
  const line = q('.cp-line polyline'), fail = q('.cp-fail');
  // the contrast boundary: for each saturation column, the brightness where the ratio falls to 4.5. Brighter than that fails (dotted).
  let lineHue = -1;
  const drawBoundary = () => {
    if (Math.round(hsv[0]) === lineHue) return;
    lineHue = Math.round(hsv[0]);
    const N = 60, M = 128, pts: [number, number][] = [];
    for (let i = 0; i <= N; i++) {
      const sat = i / N;
      let vb = 1;
      for (let j = 0; j <= M; j++) { const v = j / M; if (contrast(hsvToHex([hsv[0], sat, v]), against) < 4.5) { vb = j === 0 ? 0 : (j - 1) / M; break; } }
      pts.push([sat * 100, (1 - vb) * 100]);
    }
    const some = pts.some(([, y]) => y > 0.01);
    line.setAttribute('points', pts.filter(([, y]) => y > 0.01).map(([x, y]) => x + ',' + y).join(' '));
    fail.style.clipPath = some ? `polygon(0% 0%,100% 0%,${[...pts].reverse().map(([x, y]) => x + '% ' + y + '%').join(',')})` : 'polygon(0 0,0 0,0 0)';
  };

  const draw = (fromHex = false) => {
    const cur = hsvToHex(hsv);
    area.style.background = `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${hsv[0]} 100% 50%))`;
    knob.style.left = hsv[1] * 100 + '%';
    knob.style.top = (1 - hsv[2]) * 100 + '%';
    knob.style.background = cur;
    hue.value = String(Math.round(hsv[0]));
    hue.style.setProperty('--cp-h', `hsl(${hsv[0]} 100% 50%)`);
    if (!fromHex && document.activeElement !== hex) hex.value = cur.slice(1).toUpperCase();
    const hs = hexToHsl(cur);
    nums.forEach((n, i) => { if (document.activeElement !== n) n.value = String(hs[i]); });
    drawBoundary();
    const r = contrast(cur, against);
    q('.cp-chip').style.background = cur;
    q('.cp-r').textContent = r.toFixed(2) + ' : 1';
    q('.cp-aa').textContent = r >= 4.5 ? '\u2713 AA' : 'Below AA';
    q('.cp-aa').className = 'cp-aa' + (r >= 4.5 ? '' : ' bad');
  };
  const emit = () => { draw(); onInput(hsvToHex(hsv)); };

  const fromPoint = (e: PointerEvent) => {
    const b = area.getBoundingClientRect();
    hsv = [hsv[0], Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), 1 - Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))];
    emit();
  };
  area.addEventListener('pointerdown', (e) => { area.setPointerCapture(e.pointerId); area.focus(); fromPoint(e); });
  area.addEventListener('pointermove', (e) => { if (area.hasPointerCapture(e.pointerId)) fromPoint(e); });
  area.addEventListener('keydown', (e) => {
    const st = e.shiftKey ? 0.1 : 0.01;
    const d: Record<string, [number, number]> = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, st], ArrowDown: [0, -st] };
    const m = d[e.key];
    if (!m) return;
    e.preventDefault();
    hsv = [hsv[0], Math.min(1, Math.max(0, hsv[1] + m[0])), Math.min(1, Math.max(0, hsv[2] + m[1]))];
    emit();
  });
  hue.addEventListener('input', () => { hsv = [+hue.value, hsv[1], hsv[2]]; emit(); });
  hex.addEventListener('input', () => {
    const v = '#' + hex.value.replace('#', '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(v)) { hsv = hexToHsv(v); draw(true); onInput(v.toLowerCase()); }
  });
  hex.addEventListener('blur', () => draw());
  nums.forEach((n) => n.addEventListener('input', () => {
    const [h, sa, l] = nums.map((x) => Math.min(+x.max, Math.max(0, +x.value || 0)));
    const v = hslToHex(h!, sa!, l!);
    hsv = hexToHsv(v); draw(); onInput(v);
  }));
  nums.forEach((n) => n.addEventListener('blur', () => draw()));
  eye.addEventListener('click', async () => {
    try { const r = await new (window as any).EyeDropper().open(); hsv = hexToHsv(r.sRGBHex); emit(); } catch { /* cancelled */ }
  });

  // placed beside the panel when there is room, else under the anchor; kept on screen
  const a = anchor.getBoundingClientRect();
  const w = 240, h = p.offsetHeight || 340;
  const panel = anchor.closest('.float')?.getBoundingClientRect();
  let x = panel ? panel.right + 8 : a.left;
  if (x + w > innerWidth - 8) x = Math.max(8, (panel ? panel.left : a.left) - w - 8);
  p.style.left = x + 'px';
  p.style.top = Math.max(8, Math.min(a.top - 8, innerHeight - h - 8)) + 'px';

  const down = (e: PointerEvent) => { if (!p.contains(e.target as Node) && !anchor.contains(e.target as Node)) closePicker(); };
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { closePicker(); anchor.focus(); } };
  q('.cp-x').addEventListener('click', () => { closePicker(); anchor.focus(); });
  document.addEventListener('pointerdown', down, true);
  document.addEventListener('keydown', key);
  cleanup = () => { document.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key); p.remove(); el = null; cleanup = null; };
  draw();
  area.focus();
}
export const pickerOpen = () => !!el;
