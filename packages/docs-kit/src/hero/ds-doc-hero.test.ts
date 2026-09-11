import { describe, it, expect, afterEach } from 'vitest';
import { DsDocHero } from './ds-doc-hero.js';

async function mount(opts: { eyebrow?: string; heading?: string; lead?: string; chips?: string[] } = {}): Promise<DsDocHero> {
  const el = document.createElement('ds-doc-hero') as DsDocHero;
  if (opts.eyebrow) el.setAttribute('eyebrow', opts.eyebrow);
  if (opts.heading) el.setAttribute('heading', opts.heading);
  if (opts.lead) el.append(document.createTextNode(opts.lead));
  for (const chip of opts.chips ?? []) {
    const span = document.createElement('span');
    span.slot = 'meta';
    span.textContent = chip;
    el.append(span);
  }
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ds-doc-hero', () => {
  it('renders the heading', async () => {
    const el = await mount({ heading: 'Icon' });
    expect(el.shadowRoot!.querySelector('h1')!.textContent).toBe('Icon');
  });

  it('renders the eyebrow only when set', async () => {
    const withEyebrow = await mount({ eyebrow: 'Atoms', heading: 'Icon' });
    expect(withEyebrow.shadowRoot!.querySelector('.eyebrow')!.textContent).toBe('Atoms');
    withEyebrow.remove();

    const withoutEyebrow = await mount({ heading: 'Icon' });
    expect(withoutEyebrow.shadowRoot!.querySelector('.eyebrow')).toBeNull();
  });

  it('projects the default slot for the lead paragraph, including bare text', async () => {
    const el = await mount({ heading: 'Icon', lead: 'A single Lucide glyph.' });
    const slot = el.shadowRoot!.querySelector('slot:not([name])') as HTMLSlotElement;
    const assigned = slot.assignedNodes({ flatten: true });
    expect(assigned.map((n) => n.textContent).join('')).toContain('A single Lucide glyph.');
  });

  it('projects meta chips into the named slot, in order', async () => {
    const el = await mount({ heading: 'Icon', chips: ['Spec 0.1.0', '22 glyphs'] });
    const slot = el.shadowRoot!.querySelector('slot[name="meta"]') as HTMLSlotElement;
    const assigned = slot.assignedElements();
    expect(assigned.map((n) => n.textContent)).toEqual(['Spec 0.1.0', '22 glyphs']);
  });

  it('styles read tokens, never a literal value', () => {
    const cssText = DsDocHero.styles.toString();
    expect(cssText).toContain('var(--ds-color-foreground-strong)');
    expect(cssText).toContain('var(--ds-typography-family-display)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});
