/* Collapsible panel sections: each `.sec` of the Design and Export tabs becomes a <ds-accordion-item> (title = its `.sec-h`,
   panel = the rest of the section) inside one <ds-accordion multiple>. */
export function initCollapsibles(root: ParentNode = document) {
  for (const tab of root.querySelectorAll<HTMLElement>('#design, #export')) {
    const secs = [...tab.querySelectorAll<HTMLElement>(':scope > .sec')];
    if (!secs.length || tab.querySelector(':scope > ds-accordion')) continue;
    const acc = document.createElement('ds-accordion');
    acc.setAttribute('multiple', '');
    acc.setAttribute('size', 'sm');
    acc.className = 'sec-acc';
    for (const sec of secs) {
      const head = sec.querySelector<HTMLElement>(':scope > .sec-h');
      if (!head) continue;
      const item = document.createElement('ds-accordion-item');
      item.setAttribute('open', '');
      const title = document.createElement('span');
      title.slot = 'heading';
      title.textContent = head.textContent;
      const body = document.createElement('div');
      body.className = 'sec-b';
      head.remove();
      while (sec.firstChild) body.appendChild(sec.firstChild);
      item.append(title, body);
      acc.appendChild(item);
      sec.remove();
    }
    tab.appendChild(acc);
  }
}
