import { html, type TemplateResult } from 'lit';
import { tokens, prefix } from '@ds/tokens';

export { tokens, prefix };
export const P = prefix;
type Leaf = { css: string; value: string | number };
export const isLeaf = (v: unknown): v is Leaf => !!v && typeof v === 'object' && 'css' in (v as object);

/** Flatten a subtree of the token map into [path, leaf] pairs, in source order. */
export function leaves(tree: unknown, path: string[] = []): Array<[string[], Leaf]> {
  if (isLeaf(tree)) return [[path, tree]];
  if (!tree || typeof tree !== 'object') return [];
  return Object.entries(tree as Record<string, unknown>).flatMap(([k, v]) => leaves(v, [...path, k]));
}

export const section = (title: string, note: string, body: TemplateResult) => html`
  <section style="padding: calc(var(--${P}-spacing-inset-lg) * 1px); display: grid; gap: calc(var(--${P}-spacing-stack-md) * 1px)">
    <header style="display:grid; gap: calc(var(--${P}-spacing-stack-xs) * 1px)">
      <h2 class="${P}-type-heading-md" style="margin:0; color: var(--${P}-color-foreground-strong)">${title}</h2>
      <p class="${P}-type-body-sm" style="margin:0; color: var(--${P}-color-foreground-muted)">${note}</p>
    </header>
    ${body}
  </section>`;

/** Live value of a token as currently applied (follows Mode/Device/Motion toolbar). */
export const cssValue = (css: string) => getComputedStyle(document.documentElement).getPropertyValue(css).trim();

export const label = (text: string) => html`<code class="${P}-type-code-md" style="color: var(--${P}-color-foreground-muted); font-size: 12px">${text}</code>`;

export const row = (items: TemplateResult[]) => html`<div style="display:flex; flex-wrap:wrap; gap: calc(var(--${P}-spacing-inline-md) * 1px); align-items:flex-end">${items}</div>`;

export const swatch = (cssVar: string, name: string, opts: { text?: string; border?: boolean; w?: number; h?: number } = {}) => html`
  <div style="display:grid; gap:6px; width:${opts.w ?? 120}px">
    <div style="height:${opts.h ?? 56}px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(${cssVar}); ${opts.border ? `border: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-muted);` : ''} display:flex; align-items:center; justify-content:center; color:${opts.text ?? 'transparent'}; font: 500 13px var(--${P}-typography-family-sans)">${opts.text ? 'Aa' : ''}</div>
    ${label(name)}
  </div>`;
