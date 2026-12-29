/** Studio/Swatch Select: Neutral, Headings and Body pickers, the Kindling `ds-combobox` (select-only combobox, rulings 2026-12-11 and 2026-12-22).
 *  The component owns the popup, the keyboard, the roles and the preview area (`preview`, ruled 2026-12-22): Studio only supplies the content.
 *  A preview goes in each option as `slot="preview"`; the combobox mirrors the selected one into the trigger. Fonts show their name in their own face. */
export type Item = [value: string, name: string, fontFamily?: string];
interface Options { label: string; items: () => Item[]; value: string; preview: (item: Item, inTrigger: boolean) => string; onPick: (value: string) => void }

type Combobox = HTMLElement & { value: string; label: string; preview: boolean };

export function swatchSelect(host: HTMLElement, { label, items, value, preview, onPick }: Options) {
  const box = document.createElement('ds-combobox') as Combobox;
  box.className = 'pick';
  box.setAttribute('size', 'sm'); // matches the other Studio controls (--ds-size-component-sm)
  box.label = document.getElementById(label)?.textContent?.trim() ?? '';
  host.replaceChildren(box);
  let cur = value;

  const options = () => {
    // A picker whose items have no preview (the font pickers) does not reserve the area.
    box.preview = items().some((it) => preview(it, false) !== '');
    box.replaceChildren(
      ...items().map((it) => {
        const o = document.createElement('ds-listbox-option');
        o.setAttribute('value', it[0]);
        if (it[2]) o.style.fontFamily = it[2];
        const pv = preview(it, false);
        o.innerHTML = pv ? `<span slot="preview" class="pv" style="display:block;width:100%;height:100%">${pv}</span>${it[1]}` : it[1];
        return o;
      }),
    );
  };
  // The trigger shows the chosen option's text in the chosen face.
  const paint = () => {
    const it = items().find((i) => i[0] === cur) ?? items()[0]!;
    box.style.fontFamily = it[2] ?? '';
    box.value = it[0];
  };
  box.addEventListener('ds-change', (e) => {
    cur = (e as CustomEvent<{ value: string }>).detail.value;
    paint();
    onPick(cur);
  });
  options();
  paint();
  return {
    set: (v: string) => { cur = v; paint(); },
    redraw: () => { options(); paint(); },
  };
}
