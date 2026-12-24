#!/usr/bin/env python3
"""Tabs spec from the Figma 08 block (blocks/tabs.yaml, checksum 3804 / 1459256) plus the canvas read of sets 387:7586 (Tabs) and 387:7526 (Tab)."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'),{uniqueKeys:false})))", S + '/blocks/tabs.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
ids = {('line', 'md'): '387:7528', ('line', 'sm'): '387:7557', ('pill', 'md'): '389:7675', ('pill', 'sm'): '389:7710', ('segmented', 'md'): '389:7745', ('segmented', 'sm'): '389:7778'}
matrix = [{'variant': v, 'size': s, 'state': 'default', 'figmaNode': n} for (v, s), n in ids.items()]


def tok(part, prop, path, alias=None, tier='component', variant=None):
    t = {'part': part, 'property': prop}
    if variant:
        t['variant'] = variant
    t['path'] = path
    t['tier'] = tier
    if alias:
        t['aliasOf'] = alias
    t['modeInvariant'] = False
    return t


tokens = [
    tok('tab', 'foreground', 'tabs/tab/foreground/default', 'color/foreground/muted'),
    tok('tab', 'foreground', 'tabs/tab/foreground/hover', 'color/foreground/default'),
    tok('tab', 'foreground', 'tabs/tab/foreground/selected', 'color/foreground/strong'),
    tok('tab', 'foreground', 'tabs/tab/foreground/disabled', 'color/foreground/disabled'),
    tok('indicator', 'background', 'tabs/indicator/selected', 'color/action/primary/default', variant='line'),
    tok('indicator', 'background', 'tabs/indicator/hover', 'color/border/muted', variant='line'),
    tok('indicator', 'background', 'tabs/indicator/disabled', 'color/action/primary/disabled', variant='line'),
    tok('indicator', 'height', 'tabs/indicator/thickness', 'size/border/strong', variant='line'),
    tok('list', 'border', 'tabs/list/border', 'color/border/subtle', variant='line'),
    tok('tab', 'background', 'tabs/pill/background/selected', 'color/action/primary/default', variant='pill'),
    tok('tab', 'background', 'tabs/pill/background/hover', 'color/overlay/hover', variant='pill'),
    tok('tab', 'background', 'tabs/pill/background/disabled', 'color/action/primary/disabled', variant='pill'),
    tok('tab', 'foreground', 'tabs/pill/foreground/selected', 'color/foreground/inverse', variant='pill'),
    tok('list', 'background', 'tabs/segmented/track', 'color/background/subtle', variant='segmented'),
    tok('tab', 'background', 'tabs/segmented/background/selected', 'color/background/default', variant='segmented'),
    tok('tab', 'background', 'tabs/segmented/background/hover', 'color/overlay/hover', variant='segmented'),
    tok('tab', 'border', 'tabs/segmented/border/selected', 'color/border/default', variant='segmented'),
    tok('tab', 'border', 'color/border/muted', None, tier='semantic', variant='segmented'),
    tok('tab', 'shadow', 'elevation/1', None, tier='semantic', variant='segmented'),
    tok('tab', 'padding', 'spacing/inline/md', 'spacing/12', tier='semantic'),
    tok('tab', 'padding', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('tab', 'gap', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('tab', 'gap', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('list', 'gap', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('tab', 'height', 'size/component/md', 'size/40', tier='semantic'),
    tok('tab', 'height', 'size/component/sm', 'size/32', tier='semantic'),
    tok('tab', 'height', 'size/component/xs', 'size/24', tier='semantic'),
    tok('tab', 'icon', 'size/icon/md', 'size/20', tier='semantic'),
    tok('tab', 'icon', 'size/icon/sm', 'size/16', tier='semantic'),
    tok('tab', 'radius', 'radius/full', 'radius/9999', tier='semantic', variant='pill'),
    tok('tab', 'radius', 'radius/control', 'radius/6', tier='semantic', variant='segmented'),
    tok('list', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('tab', 'border', 'size/border/focus', 'size/3', tier='semantic'),
    tok('tab', 'border', 'color/action/primary/focus', None, tier='semantic'),
    tok('tab', 'font', 'typography/label/md', None, tier='semantic'),
    tok('tab', 'font', 'typography/label/sm', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '387:7586', 'frame': '391:7848', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default', 'hover', 'focus', 'disabled']},
              'booleans': [{'name': 'selected', 'note': 'Figma Selected on the Tab set. ' + block['stateModel']['selection']}, {'name': 'icon'}, {'name': 'tab-4'}, {'name': 'tab-5'}],
              'precedence': block['stateModel']['precedence']}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'list', 'role': 'tablist'},
           {'part': 'tab', 'role': 'tab', 'slot': 'default'},
           {'part': 'indicator', 'role': 'decoration', 'optional': True},
           {'part': 'panel', 'role': 'tabpanel', 'slot': 'default'}]
a11y = dict(block['a11y'])
a11y['role'] = a11y.pop('roles')
f = a11y['focus']
a11y['focus'] = {'model': 'roving-tabindex', 'ring': f['ring'], 'note': 'Contrast: ' + block['a11y']['contrast']}
a11y['accessibleName'] = 'the tab label; the tablist by `label` when no visible heading names it; a panel by its tab'
a11y.pop('contrast', None)
events = [{'name': e['name'].replace('<prefix>', 'ds'), 'detail': e['detail'], 'when': e['when']} for e in block['events']]
props = [dict(p, values=[str(v).lower() if isinstance(v, bool) else v for v in p['values']]) if 'values' in p else p for p in block['props'] if p.get('type') != 'note']
# icon, glyph, selected, state live on the Tab set (387:7526), which Code Connect does not map; the recording holds the Tabs set only
props = [{k: v for k, v in p.items() if not (k == 'figmaProperty' and p['name'] in ('icon', 'glyph', 'selected', 'state'))} for p in props]
props += [{'name': 'full-width', 'type': 'boolean', 'default': False, 'note': 'code-only; Segmented only: the segments share the container\'s width equally (behavior[2] calls it full-width)'}]
flags = block['flags'] + [
    {'code': 'react-controlled', 'severity': 'info', 'detail': 'The React Tabs is controlled like Alert, Toast and Dialog (R6 behaviour exception, ruled 2026-11-10): it always cancels ds-change and calls onDsChange; the selected tab is the value prop.'},
    {'code': 'segmented-border-always', 'severity': 'info', 'detail': 'Figma draws the selected Segmented tab with a 1 px border (90 px against 88); code gives every Segmented tab a transparent 1 px border so the segments do not shift when the selection moves.'},
    {'code': 'tab-atom-not-connected', 'severity': 'info', 'detail': 'Code Connect maps the Tabs set (387:7586). The Tab set (387:7526) is the atom ds-tab; its Selected and State variants are set by ds-tabs, not by props.'}]
needsHumanReview = [
    {'code': 'part-visibility', 'where': 'the sliding indicator',
     'question': 'The Figma Tab draws its own hidden indicator rectangle. Built: one indicator in the list that slides to the selected tab (the block says it slides), and a hovered tab draws a hairline of its own in tabs/indicator/hover. Right?',
     'options': ['as built', 'an indicator per tab, no slide']},
    {'code': 'part-visibility', 'where': 'the tab stop of a panel',
     'question': 'APG: a panel with no focusable content is a tab stop so keyboard users reach it. Built: ds-tabs sets tabindex=0 on the shown panel only when nothing inside it can take focus. Right?',
     'options': ['as built', 'never']},
]
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Line', 'kind': 'variant', 'args': {'variant': 'line'}},
    {'name': 'Pill', 'kind': 'variant', 'args': {'variant': 'pill'}},
    {'name': 'Segmented', 'kind': 'variant', 'args': {'variant': 'segmented'}},
    {'name': 'Sizes', 'kind': 'variant'},
    {'name': 'With Icons', 'kind': 'variant'},
    {'name': 'Disabled Tab', 'kind': 'variant'},
    {'name': 'Manual Activation', 'kind': 'composition'},
    {'name': 'Overflow', 'kind': 'responsive'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Tabs', 'tag': 'ds-tabs', 'className': 'DsTabs', 'folder': 'tabs', 'layer': 'molecule',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Tabs: a set of tabs that show one panel at a time, in three looks (line, pill, segmented) and two sizes. ds-tabs holds ds-tab and ds-tab-panel; it follows the WAI-ARIA tabs pattern with a roving tabindex, arrow, Home and End keys, automatic or manual activation, and a sliding underline for Line.',
        'props': props, 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': events,
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', sys.argv[1], len(matrix), 'matrix', len(tokens), 'tokens')
