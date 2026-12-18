/** Reads the custom properties out of the engine's CSS (`toCSS`): the light values (`:root`) and the dark overrides. */
export type Props = Record<string, string>;

function block(css: string, selector: string): Props {
  const start = css.indexOf(`\n${selector} {`) >= 0 ? css.indexOf(`\n${selector} {`) + 1 : css.startsWith(`${selector} {`) ? 0 : -1;
  if (start < 0) return {};
  const end = css.indexOf('\n}', start);
  const out: Props = {};
  for (const m of css.slice(start, end).matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)) out[m[1]!] = m[2]!.trim();
  return out;
}

export function themeProps(css: string): { light: Props; dark: Props } {
  return { light: block(css, ':root'), dark: block(css, '[data-theme="dark"]') };
}
