#!/usr/bin/env python3
"""gen_menu_spec.py — builds menu.spec.json and menu-item.spec.json from the 08 · Spec blocks (blocks/menu.yaml, blocks/menu-item.yaml,
copied verbatim from Figma 605:1335 and 602:12160) and the canvas facts below. Run through regen_menu.sh, right after a real Figma read."""
import json, sys, os

ROOT = os.environ.get('ROOT') or os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
READ_AT = os.environ.get('READ_AT', '2026-12-22T00:10:54Z')
FIGMA = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'version': '0.1.0', 'readAt': READ_AT}

ITEM_IDS = {
 'Action': {'md': ['597:632','597:635','597:641','597:638','597:644'], 'sm': ['597:712','597:715','597:721','597:718','597:724']},
 'Danger': {'md': ['597:647','597:650','597:656','597:653','597:659'], 'sm': ['597:727','597:730','597:736','597:733','597:739']},
 'Checkbox': {'md': ['597:662','597:667','597:677','597:672','597:682'], 'sm': ['597:742','597:747','597:757','597:752','597:762']},
 'Radio': {'md': ['597:687','597:692','597:702','597:697','597:707'], 'sm': ['597:767','597:772','597:782','597:777','597:787']},
}
STATES = ['default', 'hover', 'focus', 'active', 'disabled']


def tok(part, prop, variant, path, alias, inv=False):
    t = {'part': part, 'property': prop, 'variant': variant, 'path': path, 'tier': 'component', 'aliasOf': alias, 'modeInvariant': inv}
    if inv:
        t['justification'] = 'a size or spacing value, the same in light and dark'
    return t


def acoutline(comp, mod):
    import importlib.util
    sp = importlib.util.spec_from_file_location('a', os.path.join(os.path.dirname(__file__), f'ac_{mod}.py'))
    m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    return [{'section': x[0], 'id': f'{comp}-{x[1]}', 'source': x[6], 'hint': x[5]} for x in m.AC]


# ----------------------------------------------------------------------------------------------------------------------- Menu Item
item_matrix = [
    {'variant': f'{t.lower()}/{s}', 'state': st, 'figmaNode': ITEM_IDS[t][s][i]}
    for t in ITEM_IDS for s in ('md', 'sm') for i, st in enumerate(STATES)
]
item = {
 '$schema': 'https://kindling.dev/schemas/component-spec.schema.json',
 'name': 'MenuItem', 'tag': 'ds-menu-item', 'className': 'DsMenuItem', 'folder': 'menu-item', 'layer': 'molecule',
 'figma': {**FIGMA, 'node': '597:792', 'frame': '602:12160'},
 'specVersion': '0.1.0', 'status': 'ready-for-dev',
 'description': 'Menu Item: one row of a Menu. Action, danger, checkbox or radio; md or sm; default, hover, focus, active, disabled. Role menuitem, menuitemcheckbox or menuitemradio through ElementInternals; roving tabindex is kept by the menu; fires ds-activate.',
 'props': [
  {'name': 'type', 'figmaProperty': 'Type', 'type': 'enum', 'values': ['action', 'danger', 'checkbox', 'radio'], 'default': 'action', 'note': 'sets the role: menuitem, menuitem, menuitemcheckbox, menuitemradio'},
  {'name': 'size', 'figmaProperty': 'Size', 'type': 'enum', 'values': ['md', 'sm'], 'default': 'md', 'note': 'the menu sets it on every row'},
  {'name': 'value', 'type': 'string', 'default': '', 'note': 'code-only: what ds-activate reports; the label text when empty'},
  {'name': 'shortcut', 'figmaProperty': 'Shortcut', 'type': 'string', 'default': '', 'note': 'a visual hint only'},
  {'name': 'show-shortcut', 'figmaProperty': 'Show shortcut', 'type': 'boolean', 'default': False, 'note': 'shows the shortcut hint; both this and shortcut are needed'},
  {'name': 'checked', 'figmaProperty': 'Checked', 'type': 'boolean', 'default': False, 'note': 'checkbox and radio only; the Figma default is true so the indicator shows on the canvas, the code default is false'},
  {'name': 'disabled', 'type': 'boolean', 'default': False, 'note': 'code-only: aria-disabled, focusable, blocks activation (R8); Figma draws it as State=Disabled'},
  {'name': 'reserve-indicator-space', 'figmaProperty': 'Reserve indicator space', 'type': 'boolean', 'default': False, 'note': 'action and danger rows keep the indicator gutter; the menu sets it when any row is checkable'},
 ],
 'parts': [
  {'name': 'root', 'public': True, 'reason': 'the host: carries the role, tabindex, fill and focus stroke'},
  {'name': 'indicator', 'public': True, 'reason': 'the 16 px check or dot slot, aria-hidden'},
  {'name': 'label', 'public': True, 'reason': 'the row text, one line with an ellipsis'},
  {'name': 'shortcut', 'public': True, 'reason': 'the optional hint at the end edge, aria-hidden'},
 ],
 'stateModel': {
  'variant': {'name': 'state', 'values': STATES},
  'booleans': [{'name': 'checked', 'note': 'co-occurs with every state'}],
  'precedence': [{'when': 'disabled AND any', 'renders': 'disabled', 'note': 'disabled wins; hover and pressed are not shown on a disabled row'}],
 },
 'matrix': item_matrix,
 'anatomy': [
  {'part': 'root', 'role': 'root'}, {'part': 'indicator', 'role': 'icon'}, {'part': 'label', 'role': 'label'}, {'part': 'shortcut', 'role': 'label'},
 ],
 'tokens': [
  tok('root', 'foreground', 'action', 'menu/item/foreground/default', 'color/foreground/default'),
  tok('root', 'foreground', 'danger', 'menu/item/foreground/danger', 'color/status/danger/foreground'),
  tok('root', 'foreground', 'disabled', 'menu/item/foreground/disabled', 'color/foreground/disabled'),
  tok('root', 'background', 'hover', 'menu/item/background/hover', 'color/overlay/hover'),
  tok('root', 'background', 'active', 'menu/item/background/active', 'color/overlay/pressed'),
  tok('root', 'height', 'md', 'menu/item/height/md', 'size/component/sm'),
  tok('root', 'height', 'sm', 'menu/item/height/sm', 'size/component/xs'),
  tok('root', 'padding', 'all', 'menu/item/padding-x', 'spacing/inline/md'),
  tok('root', 'gap', 'all', 'menu/item/gap', 'spacing/inline/sm'),
  tok('root', 'radius', 'all', 'menu/item/radius', 'radius/control'),
  tok('indicator', 'foreground', 'checkbox', 'menu/item/indicator/foreground', 'color/foreground/default'),
  tok('shortcut', 'foreground', 'all', 'menu/item/shortcut/foreground', 'color/foreground/muted'),
 ],
 'typography': {'strategy': 'text-style', 'bindings': {'md': 'typography/label/md', 'sm': 'typography/label/sm'}},
 'a11y': {
  'pattern': 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
  'role': 'menuitem | menuitemcheckbox | menuitemradio',
  'accessibleName': 'the label text; no icon-only rows in v1',
  'requiredAttrs': ['aria-checked on checkbox and radio rows', 'aria-disabled on disabled rows'],
  'keyboard': [{'keys': 'Enter / Space', 'action': 'activate the row (toggle a checkbox, select a radio)'}],
  'focus': {'model': 'roving-tabindex', 'initial': 'first enabled row (last when the menu is opened with Arrow Up)', 'ring': 'hover fill plus an inset size/border/focus stroke in color/action/primary/focus; no outer ring and no layout shift'},
  'states': 'default, hover, focus, active, disabled',
  'targetSize': {'min': 24, 'note': '24 (sm) and 32 (md) tall, the full menu width'},
  'reducedMotion': 'no motion',
 },
 'events': [{'name': 'ds-activate', 'detail': '{ value: string, checked?: boolean }', 'when': 'the row is activated by click, Enter or Space'}],
 'behavior': [
  'hover and focus share one fill; the inset stroke tells them apart',
  'focus changes no layout: the stroke is an inset box-shadow',
  'a disabled row is reachable by arrow keys, skipped by typeahead, and blocks activation (R8)',
  'the shortcut text is a visual hint only (aria-hidden); it never registers a key; the consumer binds the key and sets aria-keyshortcuts on the row',
  "size is a Menu property: inside a menu the menu sets it on every row and overrides the row's own size; the row's own size only applies outside a menu",
  'the shortcut shows only when both show-shortcut and shortcut are set',
 ],
 'content': {'note': 'Labels stay on one line and end in an ellipsis; the full label is the accessible name.', 'rtl': 'the indicator moves to the right edge and the shortcut to the left'},
 'links': {'storybook': 'pending', 'docs': 'pending'},
 'flags': [
  {'code': 'primitive-justified', 'severity': 'info', 'detail': 'menu/min-width aliases primitive size/240 (no semantic size names a menu width; same as tooltip/max-width)'},
  {'code': 'gap', 'severity': 'info', 'detail': 'no leading icon slot (INSTANCE_SWAP) and no submenus in v1'},
  {'code': 'redundant-prop', 'severity': 'info', 'detail': 'the sheet lists both shortcut and show-shortcut; the hint shows only when both are set'},
 ],
 'needsToken': [],
 'needsHumanReview': [],
 'storyPlan': [
  {'name': 'Playground', 'kind': 'playground'},
  {'name': 'Types', 'kind': 'variant'}, {'name': 'Sizes', 'kind': 'variant'},
  {'name': 'States', 'kind': 'state'}, {'name': 'With Checkable Rows', 'kind': 'composition'}, {'name': 'Long Label', 'kind': 'composition'},
  {'name': 'Overview', 'kind': 'overview'},
 ],
 'acOutline': acoutline('menu-item', 'menu_item'),
}

# ----------------------------------------------------------------------------------------------------------------------- Menu
menu = {
 '$schema': 'https://kindling.dev/schemas/component-spec.schema.json',
 'name': 'Menu', 'tag': 'ds-menu', 'className': 'DsMenu', 'folder': 'menu', 'layer': 'molecule',
 'figma': {**FIGMA, 'node': '597:11980', 'frame': '605:1335'},
 'specVersion': '0.1.0', 'status': 'ready-for-dev',
 'description': 'Menu: a popover list of actions opened from a trigger button (APG Menu Button). The popup is role=menu in the top layer, placed with CSS anchor positioning (script fallback), with a roving tabindex over its Menu Item rows, typeahead, and exact close reasons.',
 'props': [
  {'name': 'size', 'figmaProperty': 'Size', 'type': 'enum', 'values': ['md', 'sm'], 'default': 'md', 'note': 'sets the height of every row'},
  {'name': 'open', 'type': 'boolean', 'default': False, 'note': 'runtime state of the popover; not drawn in Figma'},
 ],
 'parts': [
  {'name': 'menu', 'public': True, 'reason': 'the popup surface (role=menu)'},
  {'name': 'Menu Item', 'public': True, 'figmaNode': '597:792', 'reason': 'every row is an instance, each with its own state and one tab stop at a time (roving)'},
  {'name': 'Divider', 'public': True, 'figmaNode': '600:11133', 'reason': 'separates groups; shared with other components'},
  {'name': 'Menu Group', 'public': True, 'reason': 'the ds-menu-group element: carries role=group and the group label (props: label); the label is a text row inside it'},
 ],
 'stateModel': {
  'variant': {'name': 'state', 'values': ['default']},
  'booleans': [{'name': 'open', 'note': 'popover visible; a closed menu is out of the tab order and the accessibility tree'}],
  'precedence': [],
 },
 'matrix': [
  {'variant': 'md', 'state': 'open', 'figmaNode': '597:11926'},
  {'variant': 'sm', 'state': 'open', 'figmaNode': '597:11953'},
 ],
 'anatomy': [{'part': 'menu', 'role': 'root'}, {'part': 'Menu Item', 'role': 'container'}],
 'tokens': [
  tok('menu', 'background', 'all', 'menu/background', 'color/background/raised'),
  tok('menu', 'border', 'all', 'menu/border', 'color/border/subtle'),
  tok('menu', 'width', 'all', 'menu/min-width', 'size/240', True),
  tok('menu', 'padding', 'all', 'menu/padding', 'spacing/inline/xs'),
  tok('menu', 'gap', 'all', 'menu/gap', 'spacing/stack/2xs'),
  tok('menu', 'radius', 'all', 'menu/radius', 'radius/container'),
  tok('Group label', 'foreground', 'all', 'menu/group-label/foreground', 'color/foreground/subtle'),
 ],
 'typography': {'strategy': 'text-style', 'bindings': {'groupLabel': 'typography/label/sm', 'rows': 'see Menu Item'}},
 'a11y': {
  'pattern': 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
  'role': 'menu (trigger: button with aria-haspopup="menu" and aria-expanded)',
  'accessibleName': 'aria-labelledby the trigger button',
  'requiredAttrs': ['role="menu" on the popup; menuitem, menuitemcheckbox or menuitemradio on rows', 'role="group" with aria-labelledby on a ds-menu-group that has a label', 'aria-haspopup="menu" and aria-expanded are owned by the menu: it sets them on the slotted trigger (and on the inner button of a ds-* trigger) and removes them when unwired; ds-button gets no expanded prop', 'the trigger slot takes a native button or ds-button only', 'role="separator" on dividers', 'aria-checked on checkbox and radio rows'],
  'keyboard': [
   {'keys': 'Enter / Space / Arrow Down on the trigger', 'action': 'open the menu and focus the first item'},
   {'keys': 'Arrow Up on the trigger', 'action': 'open the menu and focus the last item'},
   {'keys': 'Arrow Down / Arrow Up', 'action': 'next or previous item, wrapping'},
   {'keys': 'Home / End', 'action': 'first or last item'},
   {'keys': 'Printable characters', 'action': 'typeahead to the next item starting with the typed text'},
   {'keys': 'Escape', 'action': 'close the menu and return focus to the trigger'},
   {'keys': 'Tab', 'action': 'close the menu and move focus on from the trigger'},
   {'keys': 'Enter / Space on an item', 'action': 'activate it'},
  ],
  'focus': {'model': 'roving-tabindex', 'initial': 'first item (last when opened with Arrow Up)', 'ring': 'DOM focus sits on the row; the row draws an inset stroke; focus returns to the trigger on close except after a click outside; when every row is disabled focus goes to the menu itself (tabindex -1); opening from code does not move focus'},
  'states': 'closed, open',
  'targetSize': {'min': 24, 'note': '24 (sm) and 32 (md) per row'},
  'reducedMotion': 'the open fade is 0 ms under prefers-reduced-motion',
 },
 'events': [
  {'name': 'ds-open', 'detail': '{}', 'when': 'the menu opens'},
  {'name': 'ds-close', 'detail': "{ reason: 'escape' | 'outside' | 'select' | 'tab' | 'trigger' }", 'when': 'the menu closes (select = an action row)'},
 ],
 'behavior': [
  'action rows close the menu; checkbox and radio rows keep it open (APG allows either)',
  'dismissal is script-managed (popover=manual), because popover=auto would reopen on the trigger click; close reasons: escape, outside, select, tab, trigger; focus returns to the trigger on all but outside',
  'top-layer popover with CSS anchor positioning and flip; a script fallback places it where the browser has none',
  'the host is display: inline-block and never stretches (block-size and inline-size: fit-content); do not stretch it, or the popup anchors to the wrong box',
  "size is a Menu property: the menu sets it on every row; a row's own size only applies outside a menu",
  'disabled rows take focus (arrow keys) but not activation; typeahead skips them; on open, focus goes to the first enabled row, or the last with Arrow Up',
  'shortcut text is a visual hint only (aria-hidden); the consumer binds the key and sets aria-keyshortcuts on the row',
  'clips its content (shadow and rounded corners), so row focus is an inset stroke, not an outer ring',
  'when any row is a checkbox or radio, the menu sets reserve-indicator-space on action and danger rows',
 ],
 'content': {'note': 'Row labels are short and one line; group labels are optional.', 'rtl': "the menu aligns to the trigger's start edge; indicators and shortcuts mirror"},
 'links': {'storybook': 'pending', 'docs': 'pending'},
 'flags': [
  {'code': 'primitive-justified', 'severity': 'info', 'detail': 'menu/min-width aliases primitive size/240 (same as tooltip/max-width)'},
  {'code': 'gap', 'severity': 'info', 'detail': 'no submenus, no leading icons, no scrolling affordance beyond the native one in v1'},
  {'code': 'manual-popover', 'severity': 'info', 'detail': 'dismissal is script-managed (popover=manual): popover=auto would reopen on the trigger click; ruled by design-reviewer 2026-12-21'},
  {'code': 'close-reason-trigger', 'severity': 'info', 'detail': "the sheet lists four close reasons; clicking the trigger while open closes it, reported as 'trigger'"},
 ],
 'needsToken': [],
 'needsHumanReview': [],
 'storyPlan': [
  {'name': 'Playground', 'kind': 'playground'}, {'name': 'Small', 'kind': 'variant', 'args': {'size': 'sm'}},
  {'name': 'Groups', 'kind': 'composition'}, {'name': 'With Checkable Rows', 'kind': 'composition'},
  {'name': 'Open', 'kind': 'state', 'args': {'open': True}}, {'name': 'Near The Edge', 'kind': 'composition'},
  {'name': 'Right To Left', 'kind': 'composition'}, {'name': 'In Context', 'kind': 'composition'},
  {'name': 'Overview', 'kind': 'overview'},
 ],
 'acOutline': acoutline('menu', 'menu'),
}

for name, d in (('menu', menu), ('menu-item', item)):
    out = os.path.join(ROOT, 'packages/core/src', name)
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, f'{name}.spec.json'), 'w', encoding='utf-8').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
    print('wrote', name)
