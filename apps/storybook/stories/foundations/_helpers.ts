import { html, type TemplateResult } from 'lit';
import { tokens, prefix, springs } from '@ds/tokens';

export { tokens, prefix, springs };
export const P = prefix;
type Leaf = { css: string; value: string | number };
export const isLeaf = (v: unknown): v is Leaf => !!v && typeof v === 'object' && 'css' in (v as object);

/** Flatten a subtree of the token map into [path, leaf] pairs, in source order. */
export function leaves(tree: unknown, path: string[] = []): Array<[string[], Leaf]> {
  if (isLeaf(tree)) return [[path, tree]];
  if (!tree || typeof tree !== 'object') return [];
  return Object.entries(tree as Record<string, unknown>).flatMap(([k, v]) => leaves(v, [...path, k]));
}

/** Live value of a token as currently applied (follows the Mode / Device / Motion toolbar). */
export const cssValue = (css: string) => getComputedStyle(document.documentElement).getPropertyValue(css).trim();
/** Token path from a CSS custom property name: --ds-color-action-primary-default → color/action/primary/default */
export const pathOf = (css: string) => css.replace(`--${P}-`, '').replace(/-/g, '/');

/** Shared stylesheet for the Foundations pages — every value is a token; the classes are Storybook-only chrome. */
export const styles = html`<style>
  .k-page { display: grid; gap: calc(var(--${P}-spacing-stack-xl) * 1px); padding: calc(var(--${P}-spacing-inset-lg) * 1px) calc(var(--${P}-layout-gutter) * 1px) calc(var(--${P}-spacing-stack-xl) * 2px); max-width: 1280px; color: var(--${P}-color-foreground-default); }
  .k-hero { display: grid; gap: calc(var(--${P}-spacing-stack-xs) * 1px); padding-bottom: calc(var(--${P}-spacing-stack-lg) * 1px); border-bottom: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-subtle); }
  .k-eyebrow { color: var(--${P}-color-action-primary-default); letter-spacing: 0.04em; text-transform: uppercase; }
  .k-hero h1 { margin: 0; color: var(--${P}-color-foreground-strong); }
  .k-lead { margin: 0; max-width: 72ch; color: var(--${P}-color-foreground-muted); }
  .k-meta { display: flex; flex-wrap: wrap; gap: calc(var(--${P}-spacing-inline-sm) * 1px); margin-top: calc(var(--${P}-spacing-stack-xs) * 1px); }
  .k-chip { display: inline-flex; align-items: center; height: calc(var(--${P}-size-component-xs) * 1px); padding: 0 calc(var(--${P}-spacing-inline-md) * 1px); border-radius: calc(var(--${P}-radius-full) * 1px); background: var(--${P}-color-background-muted); color: var(--${P}-color-foreground-muted); }
  .k-section { display: grid; gap: calc(var(--${P}-spacing-stack-md) * 1px); }
  .k-section > header { display: grid; gap: 4px; }
  .k-section h2 { margin: 0; color: var(--${P}-color-foreground-strong); }
  .k-section h2 + p { margin: 0; max-width: 80ch; color: var(--${P}-color-foreground-muted); }
  .k-grid { display: grid; gap: calc(var(--${P}-spacing-inline-md) * 1px); grid-template-columns: repeat(auto-fill, minmax(var(--k-col, 160px), 1fr)); align-items: start; }
  .k-row { display: flex; flex-wrap: wrap; gap: calc(var(--${P}-spacing-inline-md) * 1px); align-items: flex-end; }
  .k-card { display: grid; gap: calc(var(--${P}-spacing-stack-xs) * 1px); padding: calc(var(--${P}-spacing-inset-sm) * 1px); border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-default); border: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-subtle); }
  .k-card.k-well { background: var(--${P}-color-background-subtle); border-color: transparent; }
  .k-swatch { height: 64px; border-radius: calc(var(--${P}-radius-control) * 1px); border: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-overlay-divider); display: grid; place-content: center; }
  .k-name { color: var(--${P}-color-foreground-default); }
  .k-val { color: var(--${P}-color-foreground-subtle); font-size: 12px; }
  .k-code { font-family: var(--${P}-typography-family-mono), ui-monospace, monospace; font-size: 12px; color: var(--${P}-color-foreground-muted); overflow-wrap: anywhere; }
  .k-table { width: 100%; border-collapse: collapse; }
  .k-table th, .k-table td { text-align: left; padding: 10px 12px; border-bottom: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-subtle); vertical-align: middle; }
  .k-table th { color: var(--${P}-color-foreground-subtle); font-weight: 500; }
  .k-ramp { display: grid; grid-template-columns: 148px 1fr; gap: calc(var(--${P}-spacing-inline-md) * 1px); align-items: center; }
  .k-ramp-steps { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; }
  .k-step { display: grid; gap: 4px; justify-items: center; }
  .k-step > div { width: 100%; height: 40px; border-radius: calc(var(--${P}-radius-control) * 1px); box-shadow: inset 0 0 0 calc(var(--${P}-size-border-default) * 1px) var(--${P}-color-overlay-divider); }
  .k-step > span { font-size: 11px; color: var(--${P}-color-foreground-subtle); }
</style>`;

export const page = (title: string, lead: string, meta: string[], body: TemplateResult) => html`
  ${styles}
  <div class="k-page">
    <header class="k-hero">
      <span class="k-eyebrow ${P}-type-label-sm">Foundations</span>
      <h1 class="${P}-type-display-md">${title}</h1>
      <p class="k-lead ${P}-type-body-lg">${lead}</p>
      <div class="k-meta">${meta.map((m) => html`<span class="k-chip ${P}-type-label-sm">${m}</span>`)}</div>
    </header>
    ${body}
  </div>`;

export const section = (title: string, note: string, body: TemplateResult) => html`
  <section class="k-section">
    <header><h2 class="${P}-type-heading-md">${title}</h2><p class="${P}-type-body-sm">${note}</p></header>
    ${body}
  </section>`;

export const code = (text: string) => html`<code class="k-code">${text}</code>`;
export const label = code;

/** Colour card: swatch + token path + live value + CSS name. Pass `text` to preview foreground colours on a surface. */
export const colorCard = (css: string, opts: { bg?: string; text?: string; border?: string; sample?: string } = {}) => html`
  <div class="k-card">
    <div class="k-swatch" style="background: var(${opts.bg ?? css}); ${opts.border ? `border-color: var(${opts.border}); border-width: 2px;` : ''} ${opts.text ? `color: var(${opts.text});` : ''}">${opts.sample ? html`<span class="${P}-type-label-md">${opts.sample}</span>` : ''}</div>
    <span class="k-name ${P}-type-label-md">${pathOf(css)}</span>
    <span class="k-val">${cssValue(css)}</span>
    ${code(css)}
  </div>`;
