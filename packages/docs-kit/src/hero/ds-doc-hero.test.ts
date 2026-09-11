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

  // icon-mdx-regression-1 -- caught live on Icon's Docs page: chips rendered as plain inline text,
  // not pills. Root cause, confirmed against real Chrome via CDP (no unit test caught it originally):
  // MDX auto-wraps flowing text into a <p>, and the chip spans were siblings of that bare text at
  // the JSX level -- remark swept them into the SAME <p> as the lead, so they were no longer direct
  // children of <ds-doc-hero>. Per the Shadow DOM spec, only direct children of the host are
  // slottable; a slot="meta" attribute on a nested descendant is inert. The fix (icon.mdx,
  // Foundations.mdx) wraps the lead in its own explicit <p> and keeps the chips as siblings after
  // it, not inside it. These two tests model both shapes explicitly so this class of bug fails loud
  // here instead of only in a real browser.
  it('chips as top-level siblings of a wrapped lead <p> (the fixed MDX shape) ARE assigned', async () => {
    const el = document.createElement('ds-doc-hero') as DsDocHero;
    const p = document.createElement('p');
    p.textContent = 'A single Lucide glyph.';
    const chip = document.createElement('span');
    chip.slot = 'meta';
    chip.textContent = 'Spec 0.1.0';
    el.append(p, chip);
    document.body.appendChild(el);
    await el.updateComplete;

    const slot = el.shadowRoot!.querySelector('slot[name="meta"]') as HTMLSlotElement;
    expect(slot.assignedElements().map((n) => n.textContent)).toEqual(['Spec 0.1.0']);
  });

  it('chips nested INSIDE the lead <p> (the broken pre-fix MDX shape) are NOT assigned -- documents the regression', async () => {
    const el = document.createElement('ds-doc-hero') as DsDocHero;
    const p = document.createElement('p');
    p.append('A single Lucide glyph. ');
    const chip = document.createElement('span');
    chip.slot = 'meta';
    chip.textContent = 'Spec 0.1.0';
    p.append(chip); // chip is a child of <p>, not of <ds-doc-hero> -- not slottable.
    el.append(p);
    document.body.appendChild(el);
    await el.updateComplete;

    const slot = el.shadowRoot!.querySelector('slot[name="meta"]') as HTMLSlotElement;
    expect(slot.assignedElements()).toHaveLength(0);
  });

  it('styles read tokens, never a literal value', () => {
    const cssText = DsDocHero.styles.toString();
    expect(cssText).toContain('var(--ds-color-foreground-strong)');
    expect(cssText).toContain('var(--ds-typography-family-display)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});
