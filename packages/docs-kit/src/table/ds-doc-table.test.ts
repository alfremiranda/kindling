import { describe, it, expect, afterEach } from 'vitest';
import { DsDocTable } from './ds-doc-table.js';

async function mount(): Promise<{ el: DsDocTable; table: HTMLTableElement }> {
  const el = document.createElement('ds-doc-table') as DsDocTable;
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Prop</th></tr></thead><tbody><tr><td>name</td></tr></tbody>';
  el.append(table);
  document.body.appendChild(el);
  await el.updateComplete;
  return { el, table };
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ds-doc-table', () => {
  it('projects the slotted table unchanged, semantics intact', async () => {
    const { el, table } = await mount();
    const slot = el.shadowRoot!.querySelector('slot') as HTMLSlotElement;
    const assigned = slot.assignedElements();
    expect(assigned).toHaveLength(1);
    expect(assigned[0]).toBe(table);
    expect(table.querySelector('th')!.textContent).toBe('Prop');
  });

  it('styles the outer table from tokens, never a literal value', () => {
    const cssText = DsDocTable.styles.toString();
    expect(cssText).toContain('var(--ds-color-foreground-default)');
    expect(cssText).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});
