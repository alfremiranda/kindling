import type { LitElement } from 'lit';

/**
 * The forwarding contract of every `ds-*` control (tooltip.spec.json behavior, tier 2).
 *
 * A control's native element (`<button>`, `<input>`, …) lives in a shadow root, so an `aria-describedby` on the host cannot name it,
 * and an id from the light DOM cannot be found from inside. ARIA element reflection can cross that boundary: a host takes
 * `ariaDescribedByElements` / `ariaLabelledByElements` (the elements, not ids), and this mixin hands both on to the native element,
 * next to whatever description or label the control already gives itself (a checkbox's own helper text, say). A `<ds-tooltip>` uses
 * it; so can any other author code that has to describe or name a `ds-*` control from outside.
 *
 *     export class DsButton extends AriaRefs(LitElement, 'button') { … }
 *
 * Where the browser has no element reflection, the same elements are mirrored as text: `aria-description` for a description and
 * `aria-label` for a name (fallback only, and never over a value the control or its author already set).
 */
export interface AriaRefsHost {
  /** Elements that describe the control; forwarded to its native element. Set by `<ds-tooltip>`. */
  ariaDescribedByElements: ReadonlyArray<Element> | null;
  /** Elements that name the control; forwarded to its native element. Set by `<ds-tooltip purpose="label">`. */
  ariaLabelledByElements: ReadonlyArray<Element> | null;
}

type Constructor<T> = new (...args: any[]) => T; // eslint-disable-line @typescript-eslint/no-explicit-any
type Kind = 'ariaDescribedByElements' | 'ariaLabelledByElements';
const KINDS: readonly Kind[] = ['ariaDescribedByElements', 'ariaLabelledByElements'];

/** Whether the browser reflects ARIA relationships as elements at all (`ariaDescribedByElements` on every element). */
export const supportsElementRefs = (): boolean => typeof Element !== 'undefined' && 'ariaDescribedByElements' in Element.prototype;

const textOf = (els: ReadonlyArray<Element>): string =>
  els
    .map((el) => (el.textContent ?? '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join(' ');

type Native = HTMLElement & { ariaDescribedByElements?: ReadonlyArray<Element> | null; ariaLabelledByElements?: ReadonlyArray<Element> | null };

/**
 * Brings the native element's references in line with the host's: the control's own references (elements inside its shadow root,
 * resolved from the attributes its template writes) first, then the external ones. Called after every render.
 */
const sync = (host: LitElement, selector: string, store: Map<Kind, ReadonlyArray<Element>>, mirrored: Set<string>): void => {
  const root = host.renderRoot as ParentNode | null;
  const native = root?.querySelector<Native>(selector);
  if (!native) return;
  for (const kind of KINDS) {
    const external = (store.get(kind) ?? []).filter((el) => el.isConnected);
    if (supportsElementRefs()) {
      // The getter answers with the explicit elements if some were set, or with what the attribute resolves to inside the shadow
      // root. Either way the control's own are the ones that live in this shadow root; the external ones live outside it.
      const own = (native[kind] ?? []).filter((el) => el.getRootNode() === host.renderRoot);
      const next = [...own, ...external.filter((el) => !own.includes(el))];
      const current = native[kind] ?? [];
      if (next.length === current.length && next.every((el, i) => el === current[i])) continue;
      native[kind] = next.length ? next : null;
    } else {
      // No element reflection: mirror the text, unless the control or its author has put a value there already.
      const attr = kind === 'ariaDescribedByElements' ? 'aria-description' : 'aria-label';
      if (external.length && (!native.hasAttribute(attr) || mirrored.has(attr))) {
        native.setAttribute(attr, textOf(external));
        mirrored.add(attr);
      } else if (!external.length && mirrored.has(attr)) {
        native.removeAttribute(attr);
        mirrored.delete(attr);
      }
    }
  }
};

/**
 * Adds `ariaDescribedByElements` and `ariaLabelledByElements` to a Lit control and forwards them to the element `selector` finds in
 * its shadow root. The control's own `updated()` is untouched: the forwarding runs in `update()`, right after the render commits.
 */
export function AriaRefs<T extends Constructor<LitElement>>(Base: T, selector: string): T & Constructor<AriaRefsHost> {
  const stores = new WeakMap<object, Map<Kind, ReadonlyArray<Element>>>();
  const mirrors = new WeakMap<object, Set<string>>();
  const storeOf = (host: object): Map<Kind, ReadonlyArray<Element>> => {
    let s = stores.get(host);
    if (!s) stores.set(host, (s = new Map()));
    return s;
  };

  class WithAriaRefs extends Base {
    protected override update(changed: Parameters<LitElement['update']>[0]): void {
      super.update(changed);
      let m = mirrors.get(this);
      if (!m) mirrors.set(this, (m = new Set()));
      sync(this, selector, storeOf(this), m);
    }
  }

  for (const kind of KINDS) {
    Object.defineProperty(WithAriaRefs.prototype, kind, {
      configurable: true,
      enumerable: true,
      get(this: LitElement): ReadonlyArray<Element> | null {
        const list = storeOf(this).get(kind);
        return list && list.length ? list : null;
      },
      set(this: LitElement, value: ReadonlyArray<Element> | null) {
        if (value && value.length) storeOf(this).set(kind, [...value]);
        else storeOf(this).delete(kind);
        this.requestUpdate();
      },
    });
  }
  return WithAriaRefs as unknown as T & Constructor<AriaRefsHost>;
}
