// The accessibility tree as a browser exposes it, read from the page root down, and the two rules every component's
// battery shares (component-qa layer 2):
//   1. exactly one focusable named node per control, and
//   2. no ancestor repeats the name or the description of a node below it.
// Both exist because a battery that reads only the native element cannot see a second node. The Field's duplicate "group"
// (a named host announced again, and "invalid data" with it) was invisible to checks on the inner select.
//
// `cdp` is a Chromium DevTools session on the page (context.newCDPSession(page)).

const TEXT_ROLES = new Set(['StaticText', 'InlineTextBox', 'LineBreak', 'LabelText', 'RootWebArea']);

/** Every node, with its parent and what a screen reader would land on. Nodes inside a native option popup are marked. */
export async function readTree(cdp) {
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const prop = (n, name) => (n.properties ?? []).find((p) => p.name === name)?.value?.value;
  const inPopup = (n) => { for (let p = byId.get(n.parentId); p; p = byId.get(p.parentId)) if (p.role?.value === 'MenuListPopup') return true; return false; };
  return nodes.map((n) => ({
    id: n.nodeId,
    parentId: n.parentId,
    ignored: !!n.ignored,
    role: n.role?.value ?? '',
    name: n.name?.value ?? '',
    desc: n.description?.value ?? '',
    focusable: prop(n, 'focusable') === true,
    invalid: prop(n, 'invalid'),
    inPopup: inPopup(n),
  }));
}

/** The nodes a screen reader can land on or announce: not ignored, not text, not inside a native option popup. */
export const exposed = (tree) => tree.filter((n) => !n.ignored && !TEXT_ROLES.has(n.role) && n.role !== 'option' && n.role !== 'MenuListPopup' && !n.inPopup);
export const named = (tree) => exposed(tree).filter((n) => n.name !== '');
export const focusableNamed = (tree) => named(tree).filter((n) => n.focusable);

/**
 * Rule 2: for every exposed node with a name (or a description), no exposed ancestor carries the same one.
 * Returns plain sentences, empty when the tree is clean.
 */
export function repeatedByAncestor(tree) {
  const byId = new Map(tree.map((n) => [n.id, n]));
  const problems = [];
  for (const n of exposed(tree)) {
    for (let a = byId.get(n.parentId); a; a = byId.get(a.parentId)) {
      if (a.ignored || TEXT_ROLES.has(a.role)) continue;
      // A heading that wraps a button is named from its content: the required Accordion (APG) structure, announced once as "heading level N, button".
      if (a.role === 'heading' && n.role === 'button') continue;
      if (n.name && a.name === n.name) problems.push(`${a.role} "${a.name}" repeats the name of its descendant ${n.role}`);
      if (n.desc && a.desc === n.desc) problems.push(`${a.role} repeats the description "${n.desc}" of its descendant ${n.role}`);
    }
  }
  return [...new Set(problems)];
}

/**
 * Both rules at once. `expectedFocusable` is how many controls the page holds (selects, buttons, inputs), counted by the
 * caller from the DOM. Also fails any exposed node (a heading or a region is exempt: the Accordion's heading wraps its button and its region is named by it, as the APG pattern requires) that is not focusable but is named like a control's own name, which is
 * the second named node a host makes.
 */
export function singleAnnouncementProblems(tree, expectedFocusable) {
  const problems = repeatedByAncestor(tree);
  const focusable = focusableNamed(tree);
  if (focusable.length !== expectedFocusable) problems.push(`${focusable.length} focusable named nodes, expected ${expectedFocusable} (${focusable.map((n) => `${n.role}:${n.name}`).join(' | ')})`);
  const names = new Set(focusable.map((n) => n.name));
  for (const n of named(tree)) if (!n.focusable && !['heading', 'region'].includes(n.role) && names.has(n.name) && !problems.some((p) => p.includes(n.name))) problems.push(`a non-focusable ${n.role} is also named "${n.name}", a second node for the same control`);
  return problems;
}

/** `role|name|description|invalid=…` for the nodes worth reading in a failure message. */
export const summarise = (tree) => JSON.stringify(exposed(tree).filter((n) => n.name || n.desc || n.invalid === 'true').map((n) => `${n.role}|${n.name}|${n.desc}|invalid=${n.invalid}`));
