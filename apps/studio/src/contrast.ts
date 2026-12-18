/** WCAG 2.2 contrast between two CSS colours as the engine writes them (#rrggbb, rgb(a)(), transparent). Translucent
 *  colours are composited on the real surface first, so a ratio is never read off raw RGB (rulings 2026-12-11 · Studio). */
export type RGBA = [number, number, number, number];

export function parseColour(value: string): RGBA {
  const v = value.trim().toLowerCase();
  if (v === 'transparent') return [0, 0, 0, 0];
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(v);
  if (hex) {
    const h = hex[1]!.length === 3 ? [...hex[1]!].map((c) => c + c).join('') : hex[1]!;
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/.exec(v);
  if (rgb) {
    const a = rgb[4] === undefined ? 1 : rgb[4].endsWith('%') ? parseFloat(rgb[4]) / 100 : parseFloat(rgb[4]);
    return [+rgb[1]!, +rgb[2]!, +rgb[3]!, a];
  }
  throw new Error(`cannot read colour "${value}"`);
}

const over = (fg: RGBA, bg: RGBA): [number, number, number] => [0, 1, 2].map((i) => fg[i]! * fg[3] + bg[i]! * (1 - fg[3])) as [number, number, number];

const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]: [number, number, number]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);

/** Contrast of `fg` on `bg`. `page` is what a translucent `bg` sits on. */
export function contrast(fg: string, bg: string, page = '#ffffff'): number {
  const pageC = parseColour(page);
  const bgC = parseColour(bg);
  const bgOpaque = over(bgC, [pageC[0], pageC[1], pageC[2], 1]);
  const fgOpaque = over(parseColour(fg), [...bgOpaque, 1] as RGBA);
  const a = luminance(fgOpaque);
  const b = luminance(bgOpaque);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
