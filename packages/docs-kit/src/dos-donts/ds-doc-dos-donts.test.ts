import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DsDocDosDonts } from './ds-doc-dos-donts.js';

function list(items: string[]): HTMLUListElement {
  const ul = document.createElement('ul');
  ul.innerHTML = items.map((i) => `<li>${i}</li>`).join('');
  return ul;
}

async function mount(opts: { dos?: string[]; donts?: string[] } = {}): Promise<DsDocDosDonts> {
  const el = document.createElement('ds-doc-dos-donts') as DsDocDosDonts;
  const dos = list(opts.dos ?? ['bind every instance to size/icon/<size>']);
  dos.slot = 'do';
  const donts = list(opts.donts ?? ['resize an instance to 18 or 22']);
  donts.slot = 'dont';
  el.append(dos, donts);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ds-doc-dos-donts', () => {
  it('projects the do and dont lists into their named slots', async () => {
    const el = await mount({ dos: ['do this'], donts: ['not that'] });
    const doSlot = el.shadowRoot!.querySelector('slot[name="do"]') as HTMLSlotElement;
    const dontSlot = el.shadowRoot!.querySelector('slot[name="dont"]') as HTMLSlotElement;
    expect(doSlot.assignedElements()[0].textContent).toContain('do this');
    expect(dontSlot.assignedElements()[0].textContent).toContain('not that');
  });

  it('marks Do and Dont with different glyphs and different text labels (SC 1.4.1 -- colour is never the only signal)', async () => {
    const el = await mount();
    const headings = el.shadowRoot!.querySelectorAll('.heading');
    expect(headings).toHaveLength(2);
    expect(headings[0].textContent).toContain('✓');
    expect(headings[0].textContent).toContain('Do');
    expect(headings[1].textContent).toContain('✕');
    expect(headings[1].textContent?.trim()).toContain("Don't");
    // Removing colour removes nothing distinguishing: the glyphs and labels above already differ.
  });

  it('list text stays neutral -- only the marker glyph carries colour', () => {
    const cssText = DsDocDosDonts.styles.toString();
    const listRule = cssText.slice(cssText.indexOf("::slotted([slot='do'])"));
    expect(listRule).toContain('var(--ds-color-foreground-default)');
    expect(listRule).not.toMatch(/status-(success|danger)/);
  });

  it('styles read tokens, never a literal value', () => {
    const cssText = DsDocDosDonts.styles.toString();
    expect(cssText).toContain('var(--ds-color-status-success-foreground)');
    expect(cssText).toContain('var(--ds-color-status-danger-foreground)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});

// ds-doc-dos-donts-a11y-1 -- marker glyph contrast, both modes (SC 1.4.11: non-text, meaning-carrying).
// Same method as icon.test.ts's icon-a11y-3: read the real generated tokens.css rather than pinning
// literals, so a token change that quietly drops this below 3:1 fails here instead of shipping.
describe('ds-doc-dos-donts-a11y-1', () => {
  function hexToRgb(hex: string): [number, number, number] {
    const n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function relLuminance([r, g, b]: [number, number, number]): number {
    const f = (c: number) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const [R, G, B] = [r, g, b].map(f);
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }
  function contrast(hex1: string, hex2: string): number {
    const L1 = relLuminance(hexToRgb(hex1));
    const L2 = relLuminance(hexToRgb(hex2));
    const [a, b] = L1 > L2 ? [L1, L2] : [L2, L1];
    return (a + 0.05) / (b + 0.05);
  }

  const tokensCssPath = resolve(process.cwd(), '../tokens/dist/tokens.css');
  const tokensCss = readFileSync(tokensCssPath, 'utf8');
  function readVar(name: string, block: 'root' | 'dark'): string {
    const scope = block === 'root' ? tokensCss.slice(0, tokensCss.indexOf('[data-theme="dark"]')) : tokensCss.slice(tokensCss.indexOf('[data-theme="dark"]'));
    const m = scope.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'));
    if (!m) throw new Error(`token --${name} not found in ${block} block of tokens.css`);
    return m[1];
  }

  const MODES = {
    'light · success (Do)': { marker: readVar('ds-color-status-success-foreground', 'root'), background: readVar('ds-color-background-default', 'root') },
    'dark · success (Do)': { marker: readVar('ds-color-status-success-foreground', 'dark'), background: readVar('ds-color-background-default', 'dark') },
    'light · danger (Dont)': { marker: readVar('ds-color-status-danger-foreground', 'root'), background: readVar('ds-color-background-default', 'root') },
    'dark · danger (Dont)': { marker: readVar('ds-color-status-danger-foreground', 'dark'), background: readVar('ds-color-background-default', 'dark') },
  } as const;

  it.each(Object.entries(MODES))('%s marker meets >= 3:1 non-text contrast against the page background', (_label, { marker, background }) => {
    expect(contrast(marker, background)).toBeGreaterThanOrEqual(3);
  });
});
