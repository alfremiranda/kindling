/* Collapsible panel sections: each `.sec > .sec-h` becomes a disclosure button, the rest of the section its body. */
export function initCollapsibles(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.sec').forEach((sec, i) => {
    const head = sec.querySelector<HTMLElement>(':scope > .sec-h');
    if (!head || head.dataset.ready) return;
    head.dataset.ready = '1';
    const body = document.createElement('div');
    body.className = 'sec-b';
    body.id = `secb${i}`;
    while (head.nextSibling) body.appendChild(head.nextSibling);
    sec.appendChild(body);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sec-t';
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', body.id);
    btn.innerHTML = `<span>${head.innerHTML}</span><svg class="chev" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    head.replaceChildren(btn);
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      sec.classList.toggle('closed', !open);
      body.hidden = !open;
    });
  });
}
