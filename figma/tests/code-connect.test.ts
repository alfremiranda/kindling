/**
 * Code Connect drift test (04 W13–W15, 12 C13).
 *
 * Tier 1 of the two-tier check: needs no Figma token and no seat, so it runs for everyone,
 * including forks. It compares each template with values the template does not own (see drift.ts),
 * then proves the comparison can fail by running it against deliberately broken copies of the
 * templates. Tier 2 (`figma connect publish --dry-run`, which needs a token and a Dev/Full seat) is
 * documented in code-connect/README.md and deliberately not wired up here.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { GLYPHS } from '../../packages/core/src/icon/glyphs.ts';
import { assertParsedCount, checkComponent, checkPackageScope, checkRecordingFresh, packageScope, type Expectation, type Spec } from './drift.ts';
import { evaluate, type ComponentSnapshot, type Registry } from './harness.ts';

const figmaDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const coreDir = join(figmaDir, '..', 'packages', 'core', 'src');
const read = (path: string) => readFileSync(path, 'utf8');

const repoRoot = join(figmaDir, '..');
const config = JSON.parse(read(join(repoRoot, 'kindling.config.json'))) as { prefix: string; scope?: string };
const recording = JSON.parse(read(join(figmaDir, 'code-connect', 'figma-properties.json'))) as {
  recordedAt: string;
  fileKey: string;
  components: Record<string, ComponentSnapshot>;
};
const specs = Object.fromEntries(
  readdirSync(coreDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(coreDir, entry.name, `${entry.name}.spec.json`))
    .filter((path) => existsSync(path))
    .map((path) => JSON.parse(read(path)) as Spec)
    .map((spec) => [spec.name, spec]),
);
const templateSources = (): Record<string, string> =>
  Object.fromEntries(Object.keys(specs).map((name) => [name, read(join(figmaDir, 'code-connect', `${name.toLowerCase()}.figma.ts`))]));
const registry = (sources = templateSources()): Registry => ({ snapshot: recording.components, sources });

// Naming rules the templates must satisfy. They come from 03 N8a and from glyphs.ts, not from a template.
const N8A_SIZE: Record<string, string> = { 'Extra small': 'xs', Small: 'sm', Medium: 'md', Large: 'lg', 'Extra large': 'xl' };
const kebab = (value: string) => value.toLowerCase().replaceAll(' ', '-');
const icon = (name: string) => ({ component: 'Icon', values: { Name: name } });
const expectations: Record<string, Expectation> = {
  Button: {
    variantValue: { Variant: (v) => v.toLowerCase(), Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus/active are CSS states, disabled/loading are booleans (button.spec.json behavior[])',
    },
    swaps: { Leading: icon('Chevron down'), Trailing: icon('X') },
  },
  Icon: { variantValue: { Name: kebab }, deliberatelyUnmapped: {}, swaps: {} },
  Select: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled/invalid are booleans (select.spec.json behavior[])',
      'Has value': 'Figma-only documentation axis: code derives it from `value` (select chooses an option, the value text and border follow)',
    },
    swaps: {},
  },
  Input: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled/read-only/invalid are booleans (input.spec.json stateModel)',
      'Has value': 'Figma-only documentation axis: code derives it from `value` (input.spec.json stateModel.booleans[has-value])',
    },
    swaps: {},
  },
  Textarea: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled/read-only/invalid are booleans (textarea.spec.json stateModel)',
      'Has value': 'Figma-only documentation axis: code derives it from `value` (textarea.spec.json stateModel.booleans[has-value])',
    },
    swaps: {},
  },
  Field: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      Count: 'the sample text of the Counter drawing: code computes the count from the control\'s value length (field.spec.json props[count])',
    },
    swaps: {},
    // State is a variant in Figma and the `invalid` boolean in code (field.spec.json props[invalid]); Group is a variant
    // in Figma and the `group` boolean in code (props[group]).
    booleanVariants: { State: 'Error', Group: 'true' },
  },
  Badge: {
    variantValue: { Tone: (v) => v.toLowerCase(), Emphasis: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Alert: {
    variantValue: { Tone: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Toast: {
    variantValue: { Tone: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Card: {
    variantValue: { Variant: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Link: {
    variantValue: { Variant: (v) => v.toLowerCase(), Size: (v) => ({ Medium: 'md', Small: 'sm' })[v] ?? `<no entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover and focus are CSS states (link.spec.json stateModel)',
    },
    swaps: { Glyph: icon('Arrow right') },
  },
  Tooltip: {
    variantValue: { Placement: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Avatar: {
    variantValue: { Size: (v) => ({ XS: 'xs', Small: 'sm', Medium: 'md', Large: 'lg' })[v] ?? `<no entry for ${v}>`, Shape: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {
      Type: 'derived in code, not a prop: the image once src loads, else the initials, else the icon (avatar.spec.json stateModel)',
    },
    swaps: {},
  },
  Tabs: {
    variantValue: { Style: (v) => v.toLowerCase(), Size: (v) => ({ Medium: 'md', Small: 'sm' })[v] ?? `<no entry for ${v}>` },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Accordion: {
    variantValue: { Style: (v) => v.toLowerCase(), Size: (v) => ({ Medium: 'md', Small: 'sm' })[v] ?? `<no entry for ${v}>` },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Divider: {
    variantValue: { Orientation: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  Menu: {
    variantValue: { Size: (v) => v },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  MenuItem: {
    variantValue: { Type: (v) => v.toLowerCase(), Size: (v) => v },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover, active and focus are CSS states, disabled is a boolean in code (menu-item.spec.json stateModel)',
    },
    swaps: {},
  },
  Combobox: {
    variantValue: { Size: (v) => v },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover and focus are CSS states, open is runtime, disabled and invalid are booleans (combobox.spec.json stateModel)',
      'Has value': 'Figma-only documentation axis: code derives it from `value` (combobox.spec.json stateModel.booleans[has-value])',
    },
    swaps: {},
  },
  Listbox: {
    variantValue: { Size: (v) => v },
    deliberatelyUnmapped: {},
    swaps: {},
  },
  ListboxOption: {
    variantValue: { Size: (v) => v },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover and active are runtime, disabled is a boolean in code (listbox-option.spec.json stateModel)',
    },
    swaps: {},
  },
  Dialog: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>`, Intent: (v) => v.toLowerCase() },
    deliberatelyUnmapped: {
      Scrolling: 'documentation-only axis: the dividers show by themselves while the body is scrollable and not at its end (dialog.spec.json stateModel.documentationAxes)',
    },
    swaps: {},
  },
  Switch: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>`, 'Label position': (v) => v.toLowerCase() },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled is a boolean in code (switch.spec.json stateModel)',
    },
    swaps: {},
    // Checked is a variant in Figma and the `checked` boolean in code (switch.spec.json props[checked]).
    booleanVariants: { Checked: 'true' },
  },
  Radio: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled/invalid are booleans (radio.spec.json stateModel)',
    },
    swaps: {},
    // Checked is a variant in Figma and the `checked` boolean in code (radio.spec.json props[checked]).
    booleanVariants: { Checked: 'true' },
  },
  Checkbox: {
    variantValue: { Size: (v) => N8A_SIZE[v] ?? `<no N8a entry for ${v}>` },
    deliberatelyUnmapped: {
      State: 'documentation-only variant: hover/focus are CSS states, disabled/invalid are booleans (checkbox.spec.json stateModel)',
    },
    swaps: {},
    // Checked is three-valued in Figma and two booleans in code (checkbox.spec.json props[checked], props[indeterminate]).
    booleanSets: { Checked: { false: '', true: 'checked', mixed: 'indeterminate' } },
  },
};

const camel = (kebabName: string) => kebabName.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
const wrapperAttributes = (component: string) => new Set([...specs[component]!.props.map((p) => camel(p.name)), 'slot']);

/** Behaviour the generic comparison cannot see: what the snippet actually says. */
function behaviour(reg: Registry): string[] {
  const failures: string[] = [];
  const button = (values: Record<string, unknown>) =>
    evaluate('Button', reg, { Label: 'Save changes', 'Leading icon': false, 'Trailing icon': false, Leading: icon('Plus'), Trailing: icon('Arrow right'), Variant: 'Primary', Size: 'Medium', State: 'Default', ...values } as never);

  try {
    // W15: Label is the children, not a fixed string.
    const label = button({ Label: 'Send it now' }).example;
    if (!label.includes('>Send it now</Button>')) failures.push(`Label is not passed through as children:\n${label}`);

    // Variant and Size come out as the naming rule says.
    for (const variant of recording.components.Button!.properties.find((p) => p.name === 'Variant')!.options!) {
      for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md', Large: 'lg' })) {
        const out = button({ Variant: variant, Size: size }).example;
        if (!out.includes(`variant="${variant.toLowerCase()}"`) || !out.includes(`size="${code}"`)) failures.push(`Variant=${variant}, Size=${size} rendered:\n${out}`);
      }
    }

    // W15: the swap decides the icon; the boolean decides whether it is there at all.
    const both = button({ 'Leading icon': true, 'Trailing icon': true, Leading: icon('Chevron down'), Trailing: icon('X') }).example;
    for (const expected of ['<Icon slot="leading" name="chevron-down" />', '<Icon slot="trailing" name="x" />', ' leadingIcon', ' trailingIcon']) {
      if (!both.includes(expected)) failures.push(`with both icons on and swapped, the snippet lacks ${expected}:\n${both}`);
    }
    const off = button({ Leading: icon('Chevron down'), Trailing: icon('X') }).example;
    if (/Icon|leadingIcon|trailingIcon/.test(off)) failures.push(`with both icon booleans off, the snippet still mentions an icon:\n${off}`);
    const trailingOnly = button({ 'Trailing icon': true, Trailing: icon('Search') }).example;
    if (!trailingOnly.includes('<Icon slot="trailing" name="search" />') || trailingOnly.includes('leading')) failures.push(`trailing-only rendered:\n${trailingOnly}`);

    // Only props that exist on the wrapper.
    for (const out of [both, label, off, trailingOnly]) {
      for (const [, tag, attributes] of out.matchAll(/<(Button|Icon)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Select: Label is the placeholder (the `label` prop), not the children, which are the option slot; Size follows N8a.
    const select = (values: Record<string, unknown>) => evaluate('Select', reg, { Label: 'Choose a country', Size: 'Medium', State: 'Default', ...values } as never).example;
    if (!select({}).includes('label="Choose a country"')) failures.push(`Select's Label is not passed through as the label prop:\n${select({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md', Large: 'lg' })) {
      const out = select({ Size: size });
      if (!out.includes(`size="${code}"`)) failures.push(`Select Size=${size} rendered:\n${out}`);
      for (const [, tag, attributes] of out.matchAll(/<(Select)\s([^>]*?)\/?>/g)) {
        // Attribute values (the placeholder text) are not attributes.
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }
    if (/full-?width|fullWidth/i.test(select({}))) failures.push(`Select must not carry a width prop (the control fills its container):\n${select({})}`);

    // Input: Text is the placeholder, Size follows N8a, Leading icon is the bare `leadingIcon`, Clear button is written
    // only when it is off, and no state or has-value is passed through.
    const input = (values: Record<string, unknown>) =>
      evaluate('Input', reg, { Text: 'ana@company.com', 'Leading icon': false, 'Clear button': true, Size: 'Medium', State: 'Default', 'Has value': 'false', ...values } as never).example;
    if (!input({}).includes('placeholder="ana@company.com"')) failures.push(`Input's Text is not passed through as the placeholder prop:\n${input({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md', Large: 'lg' })) {
      if (!input({ Size: size }).includes(`size="${code}"`)) failures.push(`Input Size=${size} rendered:\n${input({ Size: size })}`);
    }
    if (!/\sleadingIcon[\s>]/.test(input({ 'Leading icon': true })) || /leadingIcon/.test(input({}))) failures.push(`Input's leadingIcon does not follow Leading icon:\n${input({ 'Leading icon': true })}\n${input({})}`);
    if (!input({ 'Clear button': false }).includes('clearable={false}') || /clearable/.test(input({}))) failures.push(`Input's clearable must be written only when Clear button is off:\n${input({})}\n${input({ 'Clear button': false })}`);
    if (/\b(readonly|disabled|invalid|value)\b/.test(input({ State: 'Error', 'Has value': 'true' }))) failures.push(`Input must not carry State or Has value into the snippet:\n${input({ State: 'Error', 'Has value': 'true' })}`);
    for (const out of [input({}), input({ 'Leading icon': true, 'Clear button': false })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Input)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"|\{[^}]*\}/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }
    if (/full-?width|fullWidth/i.test(input({}))) failures.push(`Input must not carry a width prop (the control fills its container):\n${input({})}`);

    // Textarea: Text is the placeholder and Size follows N8a. State and Has value never reach the snippet, and no width
    // or rows prop is invented (the height comes from `rows`, a code-only prop).
    const textarea = (values: Record<string, unknown>) =>
      evaluate('Textarea', reg, { Text: 'Leave it at the front desk', Size: 'Medium', State: 'Default', 'Has value': 'false', ...values } as never).example;
    if (!textarea({}).includes('placeholder="Leave it at the front desk"')) failures.push(`Textarea's Text is not passed through as the placeholder prop:\n${textarea({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md', Large: 'lg' })) {
      if (!textarea({ Size: size }).includes(`size="${code}"`)) failures.push(`Textarea Size=${size} rendered:\n${textarea({ Size: size })}`);
    }
    if (/\b(readonly|disabled|invalid|value|rows)\b/.test(textarea({ State: 'Error', 'Has value': 'true' }))) failures.push(`Textarea must not carry State or Has value into the snippet:\n${textarea({ State: 'Error', 'Has value': 'true' })}`);
    for (const out of [textarea({}), textarea({ Size: 'Large' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Textarea)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Field: Label and Message are the label and message props, State=Error is the bare `invalid`, Show message is
    // written only when it is off, and no control is named (the slotted control is not a Figma property).
    const field = (values: Record<string, unknown>) =>
      evaluate('Field', reg, { Label: 'Country', Message: 'Choose where we ship', Required: false, 'Show message': true, Counter: false, Size: 'Medium', State: 'Default', Group: 'false', ...values } as never).example;
    if (!field({}).includes('label="Country"') || !field({}).includes('message="Choose where we ship"')) failures.push(`Field's Label and Message are not passed through as props:\n${field({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md', Large: 'lg' })) {
      if (!field({ Size: size }).includes(`size="${code}"`)) failures.push(`Field Size=${size} rendered:\n${field({ Size: size })}`);
    }
    if (!/\sinvalid[\s>]/.test(field({ State: 'Error' })) || /\sinvalid[\s>]/.test(field({}))) failures.push(`Field's invalid does not follow State:\n${field({ State: 'Error' })}\n${field({})}`);
    if (!/\srequired[\s>]/.test(field({ Required: true })) || /\srequired[\s>]/.test(field({}))) failures.push(`Field's required does not follow Required:\n${field({ Required: true })}`);
    if (field({}).includes('showMessage') || !field({ 'Show message': false }).includes('showMessage={false}') || field({ 'Show message': false }).includes('message=')) {
      failures.push(`Field's showMessage must be written only when Show message is off, and the message dropped with it:\n${field({})}\n${field({ 'Show message': false })}`);
    }
    if (!/\scounter[\s>]/.test(field({ Counter: true })) || /counter/.test(field({}))) failures.push(`Field's counter must be the bare attribute, written only when Counter is on:\n${field({})}\n${field({ Counter: true })}`);
    if (/count[=\s]/.test(field({ Counter: true }))) failures.push(`Field must not carry the Figma-only Count sample text:\n${field({ Counter: true })}`);
    if (!/\sgroup[\s>]/.test(field({ Group: 'true' })) || /group/.test(field({}))) failures.push(`Field's group must be the bare attribute, written only when Group is true:\n${field({})}\n${field({ Group: 'true' })}`);
    if (/<(Select|Input|Checkbox)\b/.test(field({}))) failures.push(`Field must not name its control:\n${field({})}`);
    for (const out of [field({}), field({ State: 'Error', Required: true }), field({ 'Show message': false })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Field)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Checkbox: Label is the `label` prop, Show label is the inverse `hideLabel` (and then the label names the control),
    // Description is written only when on, and Checked turns on exactly `checked` or `indeterminate`.
    const checkbox = (values: Record<string, unknown>) =>
      evaluate('Checkbox', reg, { Label: 'Email me', 'Show label': true, Description: false, 'Description text': 'Receipts only', Size: 'Medium', Checked: 'false', State: 'Default', ...values } as never).example;
    if (!checkbox({}).includes('label="Email me"') || /hideLabel|ariaLabel|description|checked|indeterminate/.test(checkbox({}))) failures.push(`Checkbox's default snippet is wrong:\n${checkbox({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md' })) {
      if (!checkbox({ Size: size }).includes(`size="${code}"`)) failures.push(`Checkbox Size=${size} rendered:\n${checkbox({ Size: size })}`);
    }
    if (!/\schecked(\s|\/)/.test(checkbox({ Checked: 'true' })) || /indeterminate/.test(checkbox({ Checked: 'true' }))) failures.push(`Checkbox Checked=true must be the bare checked:\n${checkbox({ Checked: 'true' })}`);
    if (!/\sindeterminate(\s|\/)/.test(checkbox({ Checked: 'mixed' })) || /\schecked(\s|\/)/.test(checkbox({ Checked: 'mixed' }))) failures.push(`Checkbox Checked=mixed must be the bare indeterminate:\n${checkbox({ Checked: 'mixed' })}`);
    if (!checkbox({ 'Show label': false }).includes('hideLabel ariaLabel="Email me"') || checkbox({ 'Show label': false }).includes(' label=')) failures.push(`Checkbox with Show label off must write hideLabel and name the control, not the visible label:\n${checkbox({ 'Show label': false })}`);
    if (!checkbox({ Description: true }).includes('description="Receipts only"') || /description/.test(checkbox({}))) failures.push(`Checkbox's description must be written only when Description is on:\n${checkbox({})}\n${checkbox({ Description: true })}`);
    if (/\b(disabled|invalid|required|value|name)\b/.test(checkbox({ State: 'Error' }))) failures.push(`Checkbox must not carry State into the snippet:\n${checkbox({ State: 'Error' })}`);
    for (const out of [checkbox({}), checkbox({ Checked: 'mixed', Description: true, 'Show label': false })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Checkbox)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (attribute !== 'ariaLabel' && !wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Badge: Label is the children, Icon is the bare `icon`, Tone and Emphasis are the lowercase props.
    const badge = (values: Record<string, unknown>) => evaluate('Badge', reg, { Label: 'In stock', Icon: false, Tone: 'Neutral', Emphasis: 'Subtle', ...values } as never).example;
    if (!badge({}).includes('>In stock</Badge>') || /\sicon[\s>]/.test(badge({}))) failures.push(`Badge's Label must be the children and icon off by default:\n${badge({})}`);
    for (const tone of ['Neutral', 'Info', 'Success', 'Warning', 'Danger']) {
      if (!badge({ Tone: tone }).includes(`tone="${tone.toLowerCase()}"`)) failures.push(`Badge Tone=${tone} rendered:\n${badge({ Tone: tone })}`);
    }
    for (const emphasis of ['Subtle', 'Solid']) {
      if (!badge({ Emphasis: emphasis }).includes(`emphasis="${emphasis.toLowerCase()}"`)) failures.push(`Badge Emphasis=${emphasis} rendered:\n${badge({ Emphasis: emphasis })}`);
    }
    if (!/\sicon[\s>]/.test(badge({ Icon: true }))) failures.push(`Badge Icon=true must be the bare icon:\n${badge({ Icon: true })}`);
    for (const out of [badge({}), badge({ Icon: true, Tone: 'Danger', Emphasis: 'Solid' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Badge)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Alert: Tone is the lowercase prop, Dismissible the bare `dismissible`, Title writes the title slot only when on, Body text is
    // the children, the first action only when Actions is on and the second only when Actions and Second action are on.
    const alert = (values: Record<string, unknown>) =>
      evaluate('Alert', reg, { Title: true, 'Title text': 'Payment failed', 'Body text': 'Your bank declined the card.', Actions: false, 'Second action': true, Dismissible: false, Tone: 'Neutral', ...values } as never).example;
    if (!alert({}).includes('<span slot="title">Payment failed</span>') || !alert({}).includes('Your bank declined the card.') || /dismissible|<Button/.test(alert({}))) failures.push(`Alert's default snippet is wrong:\n${alert({})}`);
    for (const tone of ['Neutral', 'Info', 'Success', 'Warning', 'Danger']) {
      if (!alert({ Tone: tone }).includes(`tone="${tone.toLowerCase()}"`)) failures.push(`Alert Tone=${tone} rendered:\n${alert({ Tone: tone })}`);
    }
    if (alert({ Title: false }).includes('slot="title"')) failures.push(`Alert Title=false must leave the title slot out:\n${alert({ Title: false })}`);
    if (!/\sdismissible[\s>]/.test(alert({ Dismissible: true }))) failures.push(`Alert Dismissible=true must be the bare dismissible:\n${alert({ Dismissible: true })}`);
    if ((alert({ Actions: true }).match(/<Button /g) ?? []).length !== 2 || (alert({ Actions: true, 'Second action': false }).match(/<Button /g) ?? []).length !== 1) failures.push(`Alert Actions and Second action must write two and one buttons:\n${alert({ Actions: true })}`);
    if (/<Button/.test(alert({ Actions: false, 'Second action': true }))) failures.push(`Alert Second action without Actions must write no button:\n${alert({ Actions: false, 'Second action': true })}`);
    for (const out of [alert({}), alert({ Actions: true, Dismissible: true, Tone: 'Danger' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Alert)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Toast: Tone is the lowercase prop, Icon and Close are written only when off (`icon={false}`, `closable={false}`), Title, Message and Action
    // each write their slot only when on, and Action is a small ghost Button.
    const toastSnippet = (values: Record<string, unknown>) =>
      evaluate('Toast', reg, { Title: true, 'Title text': 'Message sent', Message: true, 'Message text': 'We will reply.', Action: false, Close: true, Icon: true, Tone: 'Neutral', ...values } as never).example;
    if (!toastSnippet({}).includes('<span slot="title">Message sent</span>') || !toastSnippet({}).includes('We will reply.') || /icon=\{false\}|closable=\{false\}|<Button/.test(toastSnippet({}))) failures.push(`Toast's default snippet is wrong:\n${toastSnippet({})}`);
    for (const tone of ['Neutral', 'Info', 'Success', 'Warning', 'Danger']) {
      if (!toastSnippet({ Tone: tone }).includes(`tone="${tone.toLowerCase()}"`)) failures.push(`Toast Tone=${tone} rendered:\n${toastSnippet({ Tone: tone })}`);
    }
    if (!toastSnippet({ Icon: false }).includes('icon={false}')) failures.push(`Toast Icon=false must write icon={false}:\n${toastSnippet({ Icon: false })}`);
    if (!toastSnippet({ Close: false }).includes('closable={false}')) failures.push(`Toast Close=false must write closable={false}:\n${toastSnippet({ Close: false })}`);
    if (toastSnippet({ Title: false }).includes('slot="title"')) failures.push(`Toast Title=false must leave the title slot out:\n${toastSnippet({ Title: false })}`);
    if (toastSnippet({ Message: false }).includes('We will reply.')) failures.push(`Toast Message=false must leave the message out:\n${toastSnippet({ Message: false })}`);
    if (!/<Button slot="action" size="sm" variant="ghost">/.test(toastSnippet({ Action: true }))) failures.push(`Toast Action=true must write a small ghost Button in the action slot:\n${toastSnippet({ Action: true })}`);
    for (const out of [toastSnippet({}), toastSnippet({ Icon: false, Close: false, Action: true, Tone: 'Danger' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Toast)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Card: Variant is the lowercase prop; Media, Description, Body and Footer each write their slot only when on, Second action only with Footer.
    const cardSnippet = (values: Record<string, unknown>) =>
      evaluate('Card', reg, { Media: true, 'Title text': 'Kindling Pro', Description: true, 'Description text': 'Every component.', Body: true, Footer: true, 'Second action': true, Variant: 'Outlined', ...values } as never).example;
    if (!cardSnippet({}).includes('<h3 slot="title">Kindling Pro</h3>') || !cardSnippet({}).includes('Every component.') || !cardSnippet({}).includes('slot="media"')) failures.push(`Card's default snippet is wrong:\n${cardSnippet({})}`);
    for (const variant of ['Outlined', 'Elevated']) {
      if (!cardSnippet({ Variant: variant }).includes(`variant="${variant.toLowerCase()}"`)) failures.push(`Card Variant=${variant} rendered:\n${cardSnippet({ Variant: variant })}`);
    }
    if (cardSnippet({ Media: false }).includes('slot="media"')) failures.push(`Card Media=false must leave the media slot out:\n${cardSnippet({ Media: false })}`);
    if (cardSnippet({ Description: false }).includes('slot="description"')) failures.push(`Card Description=false must leave the description out:\n${cardSnippet({ Description: false })}`);
    if (cardSnippet({ Body: false }).includes('Body content')) failures.push(`Card Body=false must leave the body out:\n${cardSnippet({ Body: false })}`);
    if ((cardSnippet({}).match(/<Button /g) ?? []).length !== 2 || (cardSnippet({ 'Second action': false }).match(/<Button /g) ?? []).length !== 1) failures.push(`Card Footer and Second action must write two and one buttons:\n${cardSnippet({})}`);
    if (/<Button/.test(cardSnippet({ Footer: false, 'Second action': true }))) failures.push(`Card Second action without Footer must write no button:\n${cardSnippet({ Footer: false, 'Second action': true })}`);
    for (const out of [cardSnippet({}), cardSnippet({ Variant: 'Elevated', Footer: false })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Card)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Dialog: Size and Intent are the lowercase props, Close button is written only when off (`closable={false}`), Description and Body write their
    // block only when on, Footer writes the primary action (danger when Destructive) and Secondary action the cancel before it, only with Footer.
    const dialogSnippet = (values: Record<string, unknown>) =>
      evaluate('Dialog', reg, { 'Title text': 'Invite people', Description: true, 'Description text': 'People you invite can view this project.', Body: true, Footer: true, 'Secondary action': true, 'Close button': true, Scrolling: false, Size: 'Medium', Intent: 'Default', ...values } as never).example;
    if (!dialogSnippet({}).includes('<span slot="title">Invite people</span>') || !dialogSnippet({}).includes('People you invite can view this project.') || /closable=\{false\}/.test(dialogSnippet({}))) failures.push(`Dialog's default snippet is wrong:\n${dialogSnippet({})}`);
    for (const [figmaSize, size] of [['Small', 'sm'], ['Medium', 'md'], ['Large', 'lg']] as const) {
      if (!dialogSnippet({ Size: figmaSize }).includes(`size="${size}"`)) failures.push(`Dialog Size=${figmaSize} rendered:\n${dialogSnippet({ Size: figmaSize })}`);
    }
    if (!dialogSnippet({ Intent: 'Destructive' }).includes('intent="destructive"') || !dialogSnippet({ Intent: 'Destructive' }).includes('variant="danger"')) failures.push(`Dialog Intent=Destructive must write intent and a danger primary:\n${dialogSnippet({ Intent: 'Destructive' })}`);
    if (!dialogSnippet({ 'Close button': false }).includes('closable={false}')) failures.push(`Dialog Close button=false must write closable={false}:\n${dialogSnippet({ 'Close button': false })}`);
    if (dialogSnippet({ Description: false }).includes('People you invite')) failures.push(`Dialog Description=false must leave the description out:\n${dialogSnippet({ Description: false })}`);
    if (dialogSnippet({ Body: false }).includes('Body content')) failures.push(`Dialog Body=false must leave the body out:\n${dialogSnippet({ Body: false })}`);
    if ((dialogSnippet({}).match(/<Button /g) ?? []).length !== 2 || (dialogSnippet({ 'Secondary action': false }).match(/<Button /g) ?? []).length !== 1) failures.push(`Dialog Footer and Secondary action must write two and one buttons:\n${dialogSnippet({})}`);
    if (/<Button/.test(dialogSnippet({ Footer: false }))) failures.push(`Dialog Footer=false must write no button:\n${dialogSnippet({ Footer: false })}`);
    for (const out of [dialogSnippet({}), dialogSnippet({ Intent: 'Destructive', 'Close button': false, Size: 'Large' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Dialog)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Tabs: Style and Size are the lowercase props; Tab 4 and Tab 5 each write their Tab and TabPanel only when on.
    const tabsSnippet = (values: Record<string, unknown>) => evaluate('Tabs', reg, { 'Tab 4': true, 'Tab 5': false, Style: 'Line', Size: 'Medium', ...values } as never).example;
    if (!tabsSnippet({}).includes('<Tab value="overview">Overview</Tab>') || !tabsSnippet({}).includes('variant="line"') || !tabsSnippet({}).includes('size="md"')) failures.push(`Tabs' default snippet is wrong:\n${tabsSnippet({})}`);
    for (const [style, variant] of [['Line', 'line'], ['Pill', 'pill'], ['Segmented', 'segmented']] as const) {
      if (!tabsSnippet({ Style: style }).includes(`variant="${variant}"`)) failures.push(`Tabs Style=${style} rendered:\n${tabsSnippet({ Style: style })}`);
    }
    if (!tabsSnippet({ Size: 'Small' }).includes('size="sm"')) failures.push(`Tabs Size=Small rendered:\n${tabsSnippet({ Size: 'Small' })}`);
    if (!tabsSnippet({}).includes('value="members"') || tabsSnippet({}).includes('value="billing"')) failures.push(`Tabs Tab 4 on and Tab 5 off must write the fourth tab only:\n${tabsSnippet({})}`);
    if (tabsSnippet({ 'Tab 4': false }).includes('value="members"')) failures.push(`Tabs Tab 4=false must leave the fourth tab out:\n${tabsSnippet({ 'Tab 4': false })}`);
    if (!tabsSnippet({ 'Tab 5': true }).includes('<TabPanel value="billing">')) failures.push(`Tabs Tab 5=true must write the fifth tab and its panel:\n${tabsSnippet({ 'Tab 5': true })}`);
    for (const out of [tabsSnippet({}), tabsSnippet({ Style: 'Segmented', Size: 'Small', 'Tab 5': true })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Tabs)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Avatar: Type decides what the avatar is given (src and name, initials and name, or nothing); Size and Shape are the lowercase props; Status is written as "online" only when on.
    const avatarSnippet = (values: Record<string, unknown>) => evaluate('Avatar', reg, { Initials: 'QZ', Status: false, Type: 'Initials', Size: 'Medium', Shape: 'Circle', ...values } as never).example;
    if (!avatarSnippet({}).includes('initials="QZ"') || !avatarSnippet({}).includes('size="md"') || !avatarSnippet({}).includes('shape="circle"') || /status=/.test(avatarSnippet({}))) failures.push(`Avatar's default snippet is wrong:\n${avatarSnippet({})}`);
    for (const [figmaSize, size] of [['XS', 'xs'], ['Small', 'sm'], ['Medium', 'md'], ['Large', 'lg']] as const) {
      if (!avatarSnippet({ Size: figmaSize }).includes(`size="${size}"`)) failures.push(`Avatar Size=${figmaSize} rendered:\n${avatarSnippet({ Size: figmaSize })}`);
    }
    if (!avatarSnippet({ Shape: 'Square' }).includes('shape="square"')) failures.push(`Avatar Shape=Square rendered:\n${avatarSnippet({ Shape: 'Square' })}`);
    if (/src=/.test(avatarSnippet({ Type: 'Image' }))) failures.push(`Avatar writes no src: the type is derived in code:\n${avatarSnippet({ Type: 'Image' })}`);
    if (!avatarSnippet({ Status: true }).includes('status="online"')) failures.push(`Avatar Status=true must write status="online":\n${avatarSnippet({ Status: true })}`);
    for (const out of [avatarSnippet({}), avatarSnippet({ Type: 'Image', Status: true, Shape: 'Square' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Avatar)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Link: Label is the children, Variant and Size are the lowercase props, the icon is written only when Icon is on and the swapped glyph resolves.
    const linkSnippet = (values: Record<string, unknown>) => evaluate('Link', reg, { Label: 'View all invoices', Icon: false, Glyph: icon('Arrow right'), Variant: 'Inline', Size: 'Medium', State: 'Default', ...values } as never).example;
    if (!linkSnippet({}).includes('>View all invoices</Link>') || !linkSnippet({}).includes('variant="inline"') || !linkSnippet({}).includes('size="md"') || /<Icon/.test(linkSnippet({}))) failures.push(`Link's default snippet is wrong:\n${linkSnippet({})}`);
    if (!linkSnippet({ Variant: 'Standalone' }).includes('variant="standalone"')) failures.push(`Link Variant=Standalone rendered:\n${linkSnippet({ Variant: 'Standalone' })}`);
    if (!linkSnippet({ Size: 'Small' }).includes('size="sm"')) failures.push(`Link Size=Small rendered:\n${linkSnippet({ Size: 'Small' })}`);
    if (!/<Icon slot="icon" name="arrow-right" \/>/.test(linkSnippet({ Icon: true }))) failures.push(`Link Icon=true must write the swapped glyph in the icon slot:\n${linkSnippet({ Icon: true })}`);
    if (/<Icon/.test(linkSnippet({ Icon: false }))) failures.push(`Link Icon=false must write no icon:\n${linkSnippet({ Icon: false })}`);
    for (const out of [linkSnippet({}), linkSnippet({ Variant: 'Standalone', Size: 'Small', Icon: true })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Link)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Tooltip: Label is the children, Placement is the lowercase prop, Arrow is written only when it is off.
    const tooltipSnippet = (values: Record<string, unknown>) => evaluate('Tooltip', reg, { Label: 'Copy link', Arrow: true, Placement: 'Top', ...values } as never).example;
    if (!tooltipSnippet({}).includes('>Copy link</Tooltip>') || !tooltipSnippet({}).includes('placement="top"') || /arrow/.test(tooltipSnippet({}))) failures.push(`Tooltip's default snippet is wrong:\n${tooltipSnippet({})}`);
    for (const placement of ['Top', 'Bottom', 'Start', 'End']) {
      if (!tooltipSnippet({ Placement: placement }).includes(`placement="${placement.toLowerCase()}"`)) failures.push(`Tooltip Placement=${placement} rendered:\n${tooltipSnippet({ Placement: placement })}`);
    }
    if (!tooltipSnippet({ Arrow: false }).includes('arrow={false}')) failures.push(`Tooltip Arrow=false must write arrow={false}:\n${tooltipSnippet({ Arrow: false })}`);
    for (const out of [tooltipSnippet({}), tooltipSnippet({ Arrow: false, Placement: 'End' })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Tooltip)\s([^>]*?)>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Switch: Label is the `label` prop, Show label is the inverse `hideLabel`, Label position is written only for start,
    // Description only when on, Checked=true is the bare `checked`, and State never reaches the snippet.
    const sw = (values: Record<string, unknown>) =>
      evaluate('Switch', reg, { Label: 'Dark mode', 'Show label': true, Description: false, 'Description text': 'This device only', Size: 'Medium', Checked: 'false', State: 'Default', 'Label position': 'End', ...values } as never).example;
    if (!sw({}).includes('label="Dark mode"') || /hideLabel|ariaLabel|description|checked|labelPosition/.test(sw({}))) failures.push(`Switch's default snippet is wrong:\n${sw({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md' })) {
      if (!sw({ Size: size }).includes(`size="${code}"`)) failures.push(`Switch Size=${size} rendered:\n${sw({ Size: size })}`);
    }
    if (!/\schecked(\s|\/)/.test(sw({ Checked: 'true' }))) failures.push(`Switch Checked=true must be the bare checked:\n${sw({ Checked: 'true' })}`);
    if (!sw({ 'Label position': 'Start' }).includes('labelPosition="start"') || /labelPosition/.test(sw({}))) failures.push(`Switch's labelPosition must be written only for Start:\n${sw({})}\n${sw({ 'Label position': 'Start' })}`);
    if (!sw({ 'Show label': false }).includes('hideLabel ariaLabel="Dark mode"') || sw({ 'Show label': false }).includes(' label=')) failures.push(`Switch with Show label off must write hideLabel and name the control, not the visible label:\n${sw({ 'Show label': false })}`);
    if (!sw({ Description: true }).includes('description="This device only"') || /description/.test(sw({}))) failures.push(`Switch's description must be written only when Description is on:\n${sw({})}\n${sw({ Description: true })}`);
    if (/\b(disabled|name|value)\b/.test(sw({ State: 'Disabled' }))) failures.push(`Switch must not carry State into the snippet:\n${sw({ State: 'Disabled' })}`);
    for (const out of [sw({}), sw({ Checked: 'true', Description: true, 'Label position': 'Start', 'Show label': false })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Switch)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (attribute !== 'ariaLabel' && !wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Radio: Label is the `label` prop, Description is written only when on, Checked=true is the bare `checked`, and State
    // never reaches the snippet.
    const radio = (values: Record<string, unknown>) =>
      evaluate('Radio', reg, { Label: 'Standard', Description: false, 'Description text': 'Free over $50', Size: 'Medium', Checked: 'false', State: 'Default', ...values } as never).example;
    if (!radio({}).includes('label="Standard"') || /description|checked/.test(radio({}))) failures.push(`Radio's default snippet is wrong:\n${radio({})}`);
    for (const [size, code] of Object.entries({ Small: 'sm', Medium: 'md' })) {
      if (!radio({ Size: size }).includes(`size="${code}"`)) failures.push(`Radio Size=${size} rendered:\n${radio({ Size: size })}`);
    }
    if (!/\schecked(\s|\/)/.test(radio({ Checked: 'true' }))) failures.push(`Radio Checked=true must be the bare checked:\n${radio({ Checked: 'true' })}`);
    if (!radio({ Description: true }).includes('description="Free over $50"') || /description/.test(radio({}))) failures.push(`Radio's description must be written only when Description is on:\n${radio({})}\n${radio({ Description: true })}`);
    if (/\b(disabled|invalid|name|value)\b/.test(radio({ State: 'Error' }))) failures.push(`Radio must not carry State into the snippet:\n${radio({ State: 'Error' })}`);
    for (const out of [radio({}), radio({ Checked: 'true', Description: true })]) {
      for (const [, tag, attributes] of out.matchAll(/<(Radio)\s([^>]*?)\/?>/g)) {
        for (const [, attribute] of attributes!.replace(/"[^"]*"/g, '""').matchAll(/([A-Za-z]+)(?==|\s|$)/g)) {
          if (!wrapperAttributes(tag!).has(attribute!)) failures.push(`<${tag}> gets "${attribute}", which is not a prop of the ${tag} wrapper (spec props)`);
        }
      }
    }

    // Icon: every Figma value renders its own glyph id and hands the same id to a parent.
    for (const name of recording.components.Icon!.properties[0]!.options!) {
      const result = evaluate('Icon', reg, { Name: name });
      if (result.example !== `<Icon name="${kebab(name)}" />` || result.metadata?.props?.name !== kebab(name)) failures.push(`Icon ${name} rendered ${result.example}, metadata ${JSON.stringify(result.metadata)}`);
    }
  } catch (error) {
    failures.push((error as Error).message);
  }
  return failures;
}

const checkAll = (reg: Registry): string[] => [
  ...Object.keys(specs).flatMap((name) => checkComponent(name, reg, specs[name]!, expectations[name]!).map((f) => `${name}: ${f}`)),
  ...behaviour(reg),
];

describe('the recorded Figma properties', () => {
  it('cover every component that has a spec, at the node the spec names', () => {
    expect(Object.keys(specs).sort()).toEqual(Object.keys(recording.components).sort());
    for (const [name, spec] of Object.entries(specs)) {
      expect(recording.components[name]!.node, name).toBe(spec.figma.node);
      expect(spec.figma.fileKey, name).toBe(recording.fileKey);
    }
  });

  it("Icon's Figma values are exactly the shipped glyph ids, in Figma's sentence case", () => {
    const options = recording.components.Icon!.properties.find((p) => p.name === 'Name')!.options!;
    expect(options.map(kebab).sort()).toEqual(Object.keys(GLYPHS).sort());
    expect(specs.Icon!.props.find((p) => p.figmaProperty === 'Name')!.values!.sort()).toEqual(Object.keys(GLYPHS).sort());
    // The kebab-case ids are what v1's mapping used as keys; none of them is a Figma value except the one-word ids.
    expect(options.filter((o) => Object.keys(GLYPHS).includes(o))).toEqual([]);
  });
});

describe('the templates', () => {
  it('agree with the recorded Figma properties, the specs, glyphs.ts and 03 N8a', () => {
    expect(checkAll(registry())).toEqual([]);
  });
});

describe('the recording is not older than the specs it is compared with', () => {
  it('was made on or after the day every spec was read from Figma', () => {
    expect(checkRecordingFresh(recording.recordedAt, specs)).toEqual([]);
  });

  it('fails for a stale recording, a spec with no readAt, and an unreadable date', () => {
    // Two days after the recording, whatever day it was made: a spec read that late is newer than it.
    const later = new Date(Date.parse(recording.recordedAt) + 2 * 86_400_000).toISOString();
    const stale = { ...specs, Button: { ...specs.Button!, figma: { ...specs.Button!.figma, readAt: later } } };
    expect(checkRecordingFresh(recording.recordedAt, stale).join('\n')).toMatch(/before Button's spec was read from Figma/);
    const undated = { ...specs, Button: { ...specs.Button!, figma: { fileKey: specs.Button!.figma.fileKey, node: specs.Button!.figma.node } } };
    expect(checkRecordingFresh(recording.recordedAt, undated).join('\n')).toMatch(/Button: the spec has no figma\.readAt/);
    expect(checkRecordingFresh('yesterday', specs).join('\n')).toMatch(/no valid recordedAt/);
  });

  it('does not call a same-day pair stale', () => {
    const sameDay = { ...specs, Button: { ...specs.Button!, figma: { ...specs.Button!.figma, readAt: `${recording.recordedAt}T23:59:59Z` } } };
    expect(checkRecordingFresh(recording.recordedAt, sameDay)).toEqual([]);
  });
});

describe('the templates name the configured React package (R0, 13 K3)', () => {
  const reactPackage = JSON.parse(read(join(repoRoot, 'packages', 'react', 'package.json'))) as { name: string };

  it('the configured scope is the one the React package really has', () => {
    expect(reactPackage.name).toBe(`@${packageScope(config)}/react`);
  });

  it('the scope is the prefix unless kindling.config.json sets one, and a set scope wins', () => {
    expect(packageScope({ prefix: 'ds' })).toBe('ds');
    expect(packageScope({ prefix: 'ds', scope: 'kindling' })).toBe('kindling');
  });

  it('every workspace package carries the configured scope', () => {
    const dirs = ['packages', 'apps'].flatMap((group) => readdirSync(join(repoRoot, group), { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(repoRoot, group, d.name, 'package.json'))).map((d) => join(group, d.name)));
    for (const dir of [...dirs, 'figma']) {
      const name = (JSON.parse(read(join(repoRoot, dir, 'package.json'))) as { name: string }).name;
      expect(name.startsWith(`@${packageScope(config)}/`), `${dir} is named ${name}`).toBe(true);
    }
  });

  it('every template imports it and names no other scope', () => {
    for (const [name, source] of Object.entries(templateSources())) expect(checkPackageScope(source, packageScope(config)), name).toEqual([]);
  });

  it('fails for a template a rename step missed, and for one that names no package at all', () => {
    const source = templateSources().Button!;
    const here = packageScope(config);
    const named = `@${here}/react`;
    expect(checkPackageScope(source.replaceAll(named, '@acme/react'), here).join('\n')).toContain(`names @acme/react, but the configured package is ${named}`);
    expect(checkPackageScope(source.replace(`import { Button, Icon } from '${named}'`, '').replaceAll(named, 'the wrapper'), here).join('\n')).toMatch(/never names the React wrapper package/);
    // A scope that differs from the prefix is what the check follows once the organisation is confirmed.
    expect(checkPackageScope(source.replaceAll(named, '@acme/react'), 'acme')).toEqual([]);
    expect(checkPackageScope(source, 'acme').join('\n')).toContain(`names ${named}, but the configured package is @acme/react`);
  });
});

describe('the drift test itself: each broken template must be caught', () => {
  const mutations: { name: string; component: 'Button' | 'Icon' | 'Select' | 'Field' | 'Checkbox' | 'Radio' | 'Switch' | 'Badge' | 'Alert' | 'Toast' | 'Card' | 'Dialog' | 'Tabs' | 'Avatar' | 'Link' | 'Tooltip'; change: (source: string) => string; expect: RegExp }[] = [
    {
      name: "Icon keyed by v1's kebab-case ids instead of Figma's values",
      component: 'Icon',
      change: (s) => s.replace(/^ {2}'([^']+)': '([^']+)',$/gm, (_, _key: string, value: string) => `  '${value}': '${value}',`),
      expect: /not Figma values|no entry for Figma value/,
    },
    { name: 'Icon without one of its 26 entries', component: 'Icon', change: (s) => s.replace("  'More horizontal': 'more-horizontal',\n", ''), expect: /no entry for Figma value\(s\) "More horizontal"/ },
    { name: 'Icon mapping X to a glyph that does not exist', component: 'Icon', change: (s) => s.replace("'X': 'x'", "'X': 'close'"), expect: /"X" maps to "close"/ },
    { name: 'Button with its label hard-coded', component: 'Button', change: (s) => s.replace("instance.getString('Label')", "'Save changes'"), expect: /Label|children/ },
    { name: 'Button reading "Leading Icon" (wrong case)', component: 'Button', change: (s) => s.replaceAll("'Leading icon'", "'Leading Icon'"), expect: /Figma does not have/ },
    { name: 'Button that stopped mapping Size Large', component: 'Button', change: (s) => s.replace("  'Large': 'lg',\n", ''), expect: /no entry for Figma value\(s\) "Large"/ },
    { name: 'Button that ignores the Trailing swap and boolean', component: 'Button', change: (s) => s.replace("iconName('Trailing icon', 'Trailing')", 'undefined'), expect: /"Trailing icon" is neither mapped|"Trailing" is neither mapped/ },
    { name: "Button with its icon hard-coded, as v1's example was", component: 'Button', change: (s) => s.replace('swap.executeTemplate().metadata?.props?.name', "'plus'"), expect: /lacks <Icon slot="leading" name="chevron-down"/ },
    { name: 'Button that starts mapping State without updating the list', component: 'Button', change: (s) => s.replace("const label = instance.getString('Label')", "const label = instance.getString('Label')\ninstance.getEnum('State', { 'Default': 'default' })"), expect: /listed as deliberately unmapped/ },
    { name: 'Select with its label hard-coded', component: 'Select', change: (s) => s.replace("instance.getString('Label')", "'Choose an option'"), expect: /Label|label prop/ },
    { name: 'Select that stopped mapping Size Large', component: 'Select', change: (s) => s.replace("  'Large': 'lg',\n", ''), expect: /no entry for Figma value\(s\) "Large"/ },
    { name: 'Select that starts mapping State without updating the list', component: 'Select', change: (s) => s.replace("const label = instance.getString('Label')", "const label = instance.getString('Label')\ninstance.getEnum('State', { 'Default': 'default' })"), expect: /listed as deliberately unmapped/ },
    { name: 'Select emitting a width prop the spec dropped', component: 'Select', change: (s) => s.replace('label="${label}" />', 'label="${label}" fullWidth />'), expect: /"fullWidth", which is not a prop|must not carry a width prop/ },
    { name: 'Field with its label hard-coded', component: 'Field', change: (s) => s.replace("instance.getString('Label')", "'Label'"), expect: /Label|label/ },
    { name: 'Field that maps State=Error to false', component: 'Field', change: (s) => s.replace("'Error': true", "'Error': false"), expect: /only "Error" means true|invalid does not follow State/ },
    { name: 'Field that maps State=Default to true as well', component: 'Field', change: (s) => s.replace("'Default': false", "'Default': true"), expect: /only "Error" means true/ },
    { name: 'Field that stopped mapping Size Large', component: 'Field', change: (s) => s.replace("  'Large': 'lg',\n", ''), expect: /no entry for Figma value\(s\) "Large"/ },
    { name: 'Field that always writes the message, even with Show message off', component: 'Field', change: (s) => s.replace("showMessage ? `message=\"${message}\"` : 'showMessage={false}'", '`message="${message}"`'), expect: /showMessage must be written only when/ },
    { name: 'Field that hard-codes its control, as the Button icon once was', component: 'Field', change: (s) => s.replace('{/* the slotted control */}', '<Select />'), expect: /must not name its control/ },
    { name: 'Field that ignores Required', component: 'Field', change: (s) => s.replace("if (required) attributes.push('required')", ''), expect: /required does not follow Required|"Required" is neither mapped|neither mapped/ },
    { name: 'Field that never writes group', component: 'Field', change: (s) => s.replace("if (group) attributes.push('group')", ''), expect: /group must be the bare attribute|"Group" is neither mapped|neither mapped/ },
    { name: 'Field that maps Group=false to true as well', component: 'Field', change: (s) => s.replace("'false': false,", "'false': true,"), expect: /only "true" means true/ },
    { name: 'Badge that never writes icon', component: 'Badge', change: (s) => s.replace("if (icon) attributes.push('icon')", ''), expect: /Icon=true must be the bare icon|neither mapped/ },
    { name: 'Badge that stopped mapping Tone Danger', component: 'Badge', change: (s) => s.replace("  'Danger': 'danger',\n", ''), expect: /no entry for Figma value\(s\) "Danger"/ },
    { name: 'Badge with its emphasis hard-coded', component: 'Badge', change: (s) => s.replace('`emphasis="${emphasis}"`', '`emphasis="subtle"`'), expect: /Emphasis=Solid rendered|neither mapped/ },
    { name: 'Badge with its label hard-coded', component: 'Badge', change: (s) => s.replace('>${label}</Badge>', '>Label</Badge>'), expect: /Label must be the children|neither mapped/ },
    { name: 'Alert that never writes dismissible', component: 'Alert', change: (s) => s.replace("if (dismissible) attributes.push('dismissible')", ''), expect: /Dismissible=true must be the bare dismissible|neither mapped/ },
    { name: 'Alert that stopped mapping Tone Danger', component: 'Alert', change: (s) => s.replace("  'Danger': 'danger',\n", ''), expect: /no entry for Figma value\(s\) "Danger"/ },
    { name: 'Alert that writes the title when Title is off', component: 'Alert', change: (s) => s.replace('if (hasTitle) children.push', 'if (true) children.push'), expect: /Title=false must leave the title slot out|neither mapped/ },
    { name: 'Alert that writes the second action without Actions', component: 'Alert', change: (s) => s.replace("if (hasSecondAction) children.push", "if (true) children.push").replace("if (hasActions) {", "{"), expect: /Actions and Second action must write|Second action without Actions/ },
    { name: 'Alert with its body hard-coded', component: 'Alert', change: (s) => s.replace('children.push(`  ${bodyText}`)', "children.push('  Body')"), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Card that stopped mapping Variant Elevated', component: 'Card', change: (s) => s.replace("  'Elevated': 'elevated',\n", ''), expect: /no entry for Figma value\(s\) "Elevated"/ },
    { name: 'Card that writes the media when Media is off', component: 'Card', change: (s) => s.replace('if (hasMedia) children.push', 'if (true) children.push'), expect: /Media=false must leave the media slot out|neither mapped/ },
    { name: 'Card that writes the second action when Footer is off', component: 'Card', change: (s) => s.replace('if (hasFooter) {', 'if (true) {'), expect: /Second action without Footer must write no button|neither mapped/ },
    { name: 'Card with its title hard-coded', component: 'Card', change: (s) => s.replace('${titleText}</h3>', 'Title</h3>'), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Dialog that stopped mapping Size Large', component: 'Dialog', change: (s) => s.replace("  'Large': 'lg',\n", ''), expect: /no entry for Figma value\(s\) "Large"/ },
    { name: 'Dialog that never writes closable off', component: 'Dialog', change: (s) => s.replace("if (!closable) attributes.push('closable={false}')", ''), expect: /Close button=false must write closable=\{false\}|neither mapped/ },
    { name: 'Dialog that writes the description when Description is off', component: 'Dialog', change: (s) => s.replace('if (hasDescription) children.push', 'if (true) children.push'), expect: /Description=false must leave the description out|neither mapped/ },
    { name: 'Dialog whose primary is never danger', component: 'Dialog', change: (s) => s.replace("intent === 'destructive' ? 'danger' : 'primary'", "'primary'"), expect: /Intent=Destructive must write intent and a danger primary|neither mapped/ },
    { name: 'Dialog with its title hard-coded', component: 'Dialog', change: (s) => s.replace('${titleText}</span>', 'Title</span>'), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Tabs that stopped mapping Style Segmented', component: 'Tabs', change: (s) => s.replace("  'Segmented': 'segmented',\n", ''), expect: /no entry for Figma value\(s\) "Segmented"/ },
    { name: 'Tabs that writes the fourth tab when Tab 4 is off', component: 'Tabs', change: (s) => s.replace('if (hasTab4) tabs.push', 'if (true) tabs.push'), expect: /Tab 4=false must leave the fourth tab out|neither mapped/ },
    { name: 'Tabs that never writes the fifth tab', component: 'Tabs', change: (s) => s.replace('if (hasTab5) tabs.push', 'if (false) tabs.push'), expect: /Tab 5=true must write the fifth tab|neither mapped/ },
    { name: 'Tabs with its size hard-coded', component: 'Tabs', change: (s) => s.replace('size="${size}"', 'size="md"'), expect: /Size=Small rendered|neither mapped/ },
    { name: 'Avatar that stopped mapping Size Large', component: 'Avatar', change: (s) => s.replace("  'Large': 'lg',\n", ''), expect: /no entry for Figma value\(s\) "Large"/ },
    { name: 'Avatar that never writes status', component: 'Avatar', change: (s) => s.replace("if (hasStatus) attributes.push('status=\"online\"')", ''), expect: /Status=true must write status|neither mapped/ },
    { name: 'Avatar with its initials hard-coded', component: 'Avatar', change: (s) => s.replace('initials="${initials}"', 'initials="AM"'), expect: /default snippet is wrong|neither mapped|Initials/ },
    { name: 'Avatar with its shape hard-coded', component: 'Avatar', change: (s) => s.replace('shape="${shape}"', 'shape="circle"'), expect: /Shape=Square rendered|neither mapped/ },
    { name: 'Link that stopped mapping Variant Standalone', component: 'Link', change: (s) => s.replace("  'Standalone': 'standalone',\n", ''), expect: /no entry for Figma value\(s\) "Standalone"/ },
    { name: 'Link that always writes the icon', component: 'Link', change: (s) => s.replace("if (!hasIcon) return undefined", ''), expect: /Icon=false must write no icon|neither mapped/ },
    { name: 'Link with its size hard-coded', component: 'Link', change: (s) => s.replace('size="${size}"', 'size="md"'), expect: /Size=Small rendered|neither mapped/ },
    { name: 'Link with its label hard-coded', component: 'Link', change: (s) => s.replace('>${label}</Link>', '>Link</Link>'), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Tooltip that stopped mapping Placement End', component: 'Tooltip', change: (s) => s.replace("  'End': 'end',\n", ''), expect: /no entry for Figma value\(s\) "End"/ },
    { name: 'Tooltip that never writes arrow off', component: 'Tooltip', change: (s) => s.replace("if (!arrow) attributes.push('arrow={false}')", ''), expect: /Arrow=false must write arrow=\{false\}|neither mapped/ },
    { name: 'Tooltip with its placement hard-coded', component: 'Tooltip', change: (s) => s.replace('placement="${placement}"', 'placement="top"'), expect: /Placement=End rendered|neither mapped/ },
    { name: 'Tooltip with its label hard-coded', component: 'Tooltip', change: (s) => s.replace('>${label}</Tooltip>', '>Tooltip</Tooltip>'), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Toast that never writes icon off', component: 'Toast', change: (s) => s.replace("if (!icon) attributes.push('icon={false}')", ''), expect: /Icon=false must write icon=\{false\}|neither mapped/ },
    { name: 'Toast that never writes closable off', component: 'Toast', change: (s) => s.replace("if (!closable) attributes.push('closable={false}')", ''), expect: /Close=false must write closable=\{false\}|neither mapped/ },
    { name: 'Toast that stopped mapping Tone Danger', component: 'Toast', change: (s) => s.replace("  'Danger': 'danger',\n", ''), expect: /no entry for Figma value\(s\) "Danger"/ },
    { name: 'Toast that writes the title when Title is off', component: 'Toast', change: (s) => s.replace('if (hasTitle) children.push', 'if (true) children.push'), expect: /Title=false must leave the title slot out|neither mapped/ },
    { name: 'Toast that writes the action when Action is off', component: 'Toast', change: (s) => s.replace('if (hasAction) children.push', 'if (true) children.push'), expect: /default snippet is wrong|neither mapped/ },
    { name: 'Toast with its message hard-coded', component: 'Toast', change: (s) => s.replace('children.push(`  ${messageText}`)', "children.push('  Message')"), expect: /default snippet is wrong|Message=false must leave the message out|neither mapped/ },
    { name: 'Switch that writes labelPosition even for End', component: 'Switch', change: (s) => s.replace("if (labelPosition === 'start') attributes.push('labelPosition=\"start\"')", "attributes.push(`labelPosition=\"${labelPosition}\"`)"), expect: /labelPosition must be written only for Start/ },
    { name: 'Switch that maps Checked=false to true as well', component: 'Switch', change: (s) => s.replace("'false': false,", "'false': true,"), expect: /only "true" means true/ },
    { name: 'Switch that never writes checked', component: 'Switch', change: (s) => s.replace("if (checked) attributes.push('checked')", ''), expect: /Checked=true must be the bare checked/ },
    { name: 'Switch that stopped mapping Label position Start', component: 'Switch', change: (s) => s.replace("  'Start': 'start',\n", ''), expect: /no entry for Figma value\(s\) "Start"/ },
    { name: 'Switch that writes the label even when Show label is off', component: 'Switch', change: (s) => s.replace("if (showLabel) attributes.push(`label=\"${label}\"`)\nelse attributes.push(`hideLabel ariaLabel=\"${label}\"`)", 'attributes.push(`label="${label}"`)'), expect: /Show label off must write hideLabel|neither mapped/ },
    { name: 'Radio that maps Checked=false to true as well', component: 'Radio', change: (s) => s.replace("'false': false,", "'false': true,"), expect: /only "true" means true/ },
    { name: 'Radio that never writes checked', component: 'Radio', change: (s) => s.replace("if (checked) attributes.push('checked')", ''), expect: /Checked=true must be the bare checked/ },
    { name: 'Radio that always writes the description', component: 'Radio', change: (s) => s.replace('if (hasDescription) attributes.push(`description="${description}"`)', 'attributes.push(`description="${description}"`)'), expect: /description must be written only when Description is on/ },
    { name: 'Radio with its size hard-coded', component: 'Radio', change: (s) => s.replace('const attributes = [`size="${size}"`, `label="${label}"`]', 'const attributes = [`size="md"`, `label="${label}"`]'), expect: /Size=Small rendered|neither mapped/ },
    { name: 'Checkbox that maps Checked=mixed to checked', component: 'Checkbox', change: (s) => s.replace("'mixed': 'indeterminate'", "'mixed': 'checked'"), expect: /"mixed" maps to "checked", the test says "indeterminate"/ },
    { name: 'Checkbox that stopped mapping Checked=true', component: 'Checkbox', change: (s) => s.replace("  'true': 'checked',\n", ''), expect: /no entry for Figma value\(s\) "true"/ },
    { name: 'Checkbox that writes the label even when Show label is off', component: 'Checkbox', change: (s) => s.replace("if (showLabel) attributes.push(`label=\"${label}\"`)\nelse attributes.push(`hideLabel ariaLabel=\"${label}\"`)", 'attributes.push(`label="${label}"`)'), expect: /Show label off must write hideLabel|"Show label" is neither mapped/ },
    { name: 'Checkbox that always writes the description', component: 'Checkbox', change: (s) => s.replace('if (hasDescription) attributes.push(`description="${description}"`)', 'attributes.push(`description="${description}"`)'), expect: /description must be written only when Description is on/ },
    { name: 'Checkbox with its size hard-coded', component: 'Checkbox', change: (s) => s.replace('const attributes = [`size="${size}"`]', 'const attributes = [`size="md"`]'), expect: /Size=Small rendered|"Size" is neither mapped|neither mapped/ },
    { name: 'Field that starts emitting a prop the wrapper does not have', component: 'Field', change: (s) => s.replace("const attributes = [`label=\"${label}\"`, `size=\"${size}\"`]", "const attributes = [`label=\"${label}\"`, `size=\"${size}\"`, 'busy']"), expect: /"busy", which is not a prop/ },
    { name: 'Button emitting a prop the wrapper does not have', component: 'Button', change: (s) => s.replace("`size=\"${size}\"`]", "`size=\"${size}\"`, 'busy']"), expect: /"busy", which is not a prop/ },
  ];

  for (const mutation of mutations) {
    it(mutation.name, () => {
      const sources = templateSources();
      const before = sources[mutation.component]!;
      sources[mutation.component] = mutation.change(before);
      expect(sources[mutation.component], 'the mutation did not change the source, so this case proves nothing').not.toBe(before);
      const failures = checkAll(registry(sources));
      expect(failures.length, 'the drift test passed a broken template').toBeGreaterThan(0);
      expect(failures.join('\n')).toMatch(mutation.expect);
    });
  }
});

describe('figma connect parse (tokenless)', () => {
  const bin = join(figmaDir, 'node_modules', '.bin', 'figma');
  const parse = (args: string[] = []) =>
    spawnSync(bin, ['connect', 'parse', '--skip-update-check', '--exit-on-unreadable-files', ...args], { cwd: figmaDir, encoding: 'utf8', env: { ...process.env, FIGMA_ACCESS_TOKEN: '' } });

  it('parses one connection per component that has a spec, each pointing at the spec’s Figma node', () => {
    const run = parse();
    expect(run.status, run.stderr).toBe(0);
    const parsed = JSON.parse(run.stdout) as { figmaNode: string; component: string; templateData: { isParserless: boolean } }[];
    assertParsedCount(parsed, Object.keys(specs).length);
    for (const [name, spec] of Object.entries(specs)) {
      const connection = parsed.find((p) => p.component === name);
      expect(connection, `no parsed connection for ${name}`).toBeDefined();
      expect(connection!.figmaNode).toContain(`/design/${spec.figma.fileKey}/`);
      expect(new URL(connection!.figmaNode).searchParams.get('node-id')).toBe(spec.figma.node.replace(':', '-'));
      expect(connection!.templateData.isParserless, `${name} is not a v2 template`).toBe(true);
    }
  });

  it('is not satisfied by a parse that found nothing', () => {
    expect(() => assertParsedCount([], 2)).toThrow(/found 0 connection/);
    expect(() => assertParsedCount([{}], 2)).toThrow(/found 1 connection/);
    expect(() => assertParsedCount([], 0)).toThrow(/nothing to compare/);
    expect(() => assertParsedCount('not json', 2)).toThrow(/JSON array/);
  });

  it('exits non-zero when the include globs match no file (the CLI itself, v2)', () => {
    const empty = parse(['--dir', join(figmaDir, 'tests')]);
    expect(empty.status).not.toBe(0);
  });
});
