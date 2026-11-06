/**
 * The drift check: run a component's template against Figma's recorded property definitions and
 * compare what it does with values that do NOT come from the template: the recorded Figma
 * properties, the component spec (`figmaProperty`, prop values), glyphs.ts, and the naming rule
 * 03 N8a. Comparing a template with itself would pass whatever it said.
 */
import { evaluate, type Access, type ComponentSnapshot, type PropValue, type Registry } from './harness.ts';

export interface SpecProp {
  name: string;
  type: string;
  values?: string[];
  figmaProperty?: string;
}
export interface Spec {
  name: string;
  figma: { fileKey: string; node: string; readAt?: string };
  props: SpecProp[];
}
export interface Expectation {
  /** For a VARIANT property: the code value a Figma value must map to, from a naming rule, not the template. */
  variantValue: Record<string, (figmaValue: string) => string>;
  /** Figma properties that are left unmapped on purpose, with the reason. Must really be unmapped. */
  deliberatelyUnmapped: Record<string, string>;
  /** What a swap property holds in the test instances (an Icon variant), per Figma property name. */
  swaps: Record<string, PropValue>;
  /**
   * A VARIANT property that is a boolean prop in code (Field's State=Error is `invalid`): the one Figma value that
   * means true. Every other value must map to false, and the spec prop for it must be a boolean.
   */
  booleanVariants?: Record<string, string>;
  /**
   * A VARIANT that turns on one of several boolean props in code (Checkbox's Checked: false is none, true is `checked`,
   * mixed is `indeterminate`): the prop each Figma value turns on, '' for none. Every named prop must be a boolean spec
   * prop that comes from this Figma property.
   */
  booleanSets?: Record<string, Record<string, string>>;
}

const sorted = (values: Iterable<string>) => [...values].sort();
const same = (a: string[], b: string[]) => a.length === b.length && sorted(a).every((v, i) => v === sorted(b)[i]);
const diff = (a: string[], b: string[]) => a.filter((v) => !b.includes(v));

/** Every combination of the VARIANT/BOOLEAN values the template can read, one value of each unmapped property. */
function matrix(snapshot: ComponentSnapshot, expectation: Expectation): Record<string, PropValue>[] {
  let rows: Record<string, PropValue>[] = [{}];
  for (const prop of snapshot.properties) {
    let choices: PropValue[];
    if (prop.type === 'VARIANT') choices = prop.name in expectation.deliberatelyUnmapped ? [prop.options![0]!] : prop.options!;
    else if (prop.type === 'BOOLEAN') choices = [false, true];
    else if (prop.type === 'TEXT') choices = ['Label text'];
    else {
      const swap = expectation.swaps[prop.name];
      if (!swap) throw new Error(`the test has no swap target for Figma property "${prop.name}"`);
      choices = [swap];
    }
    rows = rows.flatMap((row) => choices.map((choice) => ({ ...row, [prop.name]: choice })));
  }
  return rows;
}

export function checkComponent(component: string, registry: Registry, spec: Spec, expectation: Expectation): string[] {
  const failures: string[] = [];
  const snapshot = registry.snapshot[component]!;
  const figmaNames = snapshot.properties.map((p) => p.name);

  // The spec and the recording must agree on which Figma property each prop comes from.
  for (const prop of spec.props) {
    if (prop.figmaProperty && !figmaNames.includes(prop.figmaProperty)) {
      failures.push(`spec prop "${prop.name}" names Figma property "${prop.figmaProperty}", which the recorded Figma properties do not have (${figmaNames.join(', ')})`);
    }
  }

  const accesses: Access[] = [];
  const renders: string[] = [];
  for (const values of matrix(snapshot, expectation)) {
    try {
      const result = evaluate(component, registry, values, accesses);
      renders.push(result.example);
    } catch (error) {
      failures.push(`evaluating ${JSON.stringify(values)}: ${(error as Error).message}`);
      return failures;
    }
  }

  // Property coverage: mapped, or deliberately unmapped and really unmapped.
  const read = new Set(accesses.filter((a) => a.owner === component).map((a) => a.name));
  for (const name of figmaNames) {
    const listed = name in expectation.deliberatelyUnmapped;
    if (!read.has(name) && !listed) failures.push(`Figma property "${name}" is neither mapped nor listed as deliberately unmapped (W13)`);
    if (read.has(name) && listed) failures.push(`"${name}" is listed as deliberately unmapped (${expectation.deliberatelyUnmapped[name]}) but the template reads it; update the list`);
  }

  // Enum maps: exactly Figma's values on the left, the naming rule and the spec on the right.
  const enums = new Map<string, Record<string, unknown>>();
  for (const access of accesses.filter((a) => a.owner === component && a.kind === 'enum')) enums.set(access.name, access.options!);
  for (const [name, options] of enums) {
    const figmaOptions = snapshot.properties.find((p) => p.name === name)!.options!;
    const keys = Object.keys(options);
    const missing = diff(figmaOptions, keys);
    const extra = diff(keys, figmaOptions);
    if (missing.length) failures.push(`${name}: the map has no entry for Figma value(s) ${missing.map((v) => `"${v}"`).join(', ')}`);
    if (extra.length) failures.push(`${name}: the map keys ${extra.map((v) => `"${v}"`).join(', ')} are not Figma values (Figma has ${figmaOptions.join(' | ')})`);

    const booleanSet = expectation.booleanSets?.[name];
    if (booleanSet) {
      for (const key of figmaOptions) {
        if (!(key in booleanSet)) failures.push(`${name}: the test has no entry for Figma value "${key}"`);
        else if (options[key] !== booleanSet[key]) failures.push(`${name}: "${key}" maps to ${JSON.stringify(options[key])}, the test says ${JSON.stringify(booleanSet[key])}`);
      }
      for (const prop of new Set(Object.values(booleanSet).filter(Boolean))) {
        const specProp = spec.props.find((p) => p.name === prop && p.figmaProperty === name);
        if (specProp?.type !== 'boolean') failures.push(`${name}: no boolean spec prop "${prop}" has figmaProperty "${name}" (got ${specProp ? specProp.type : 'none'})`);
      }
      continue;
    }

    const trueValue = expectation.booleanVariants?.[name];
    if (trueValue !== undefined) {
      if (!figmaOptions.includes(trueValue)) failures.push(`${name}: the test says "${trueValue}" means true, but Figma has no such value (${figmaOptions.join(' | ')})`);
      for (const key of figmaOptions) {
        if (options[key] !== (key === trueValue)) failures.push(`${name}: "${key}" maps to ${JSON.stringify(options[key])}, but only "${trueValue}" means true`);
      }
      const booleanProp = spec.props.find((p) => p.figmaProperty === name);
      if (booleanProp?.type !== 'boolean') failures.push(`${name}: no boolean spec prop has figmaProperty "${name}" (got ${booleanProp ? booleanProp.type : 'none'})`);
      continue;
    }

    const rule = expectation.variantValue[name];
    if (!rule) failures.push(`${name}: the test has no naming rule to compare the code values against`);
    else {
      for (const key of figmaOptions) {
        if (options[key] !== rule(key)) failures.push(`${name}: "${key}" maps to ${JSON.stringify(options[key])}, the naming rule gives "${rule(key)}"`);
      }
    }

    const specProp = spec.props.find((p) => p.figmaProperty === name);
    if (!specProp?.values) failures.push(`${name}: no spec prop lists its values (figmaProperty "${name}")`);
    else {
      const codeValues = Object.values(options).map(String);
      const outside = diff(codeValues, specProp.values);
      const unreachable = diff(specProp.values, codeValues);
      if (outside.length) failures.push(`${name}: maps to ${outside.join(', ')}, which spec prop "${specProp.name}" does not allow`);
      if (unreachable.length) failures.push(`${name}: spec prop "${specProp.name}" allows ${unreachable.join(', ')}, which no Figma value maps to`);
      if (new Set(codeValues).size !== codeValues.length) failures.push(`${name}: two Figma values map to the same code value`);
    }
  }

  // A value the template could not resolve prints as the word "undefined".
  const bad = renders.find((r) => /undefined|null|\[object/.test(r));
  if (bad) failures.push(`a render contains an unresolved value:\n${bad}`);

  return failures;
}

/** The count check, as its own function so it can be shown to fail on an empty parse. */
export function assertParsedCount(parsed: unknown, expected: number): void {
  if (!Array.isArray(parsed)) throw new Error('figma connect parse did not print a JSON array');
  if (expected < 1) throw new Error('no components with a spec were found, so there is nothing to compare the parse against');
  if (parsed.length !== expected) {
    throw new Error(`figma connect parse found ${parsed.length} connection(s); ${expected} component(s) have a spec and must each have one`);
  }
}

/**
 * The recording is only as fresh as its last re-record (README, "figma-properties.json is a
 * recording"). Nothing in CI can read Figma, so freshness is judged against the one thing that
 * moves when Figma is read: each spec's `figma.readAt`. A spec read from Figma after the recording
 * was made means the recording may be older than the spec it is compared with. Whole days on
 * purpose: `recordedAt` is a date, and a same-day pair is not called stale.
 */
export function checkRecordingFresh(recordedAt: string, specs: Record<string, Spec>): string[] {
  const failures: string[] = [];
  const day = (value: string) => new Date(value).toISOString().slice(0, 10);
  if (Number.isNaN(Date.parse(recordedAt))) return [`figma-properties.json has no valid recordedAt (got ${JSON.stringify(recordedAt)})`];
  for (const [name, spec] of Object.entries(specs)) {
    if (!spec.figma.readAt || Number.isNaN(Date.parse(spec.figma.readAt))) {
      failures.push(`${name}: the spec has no figma.readAt, so the recording cannot be shown to be at least as new as the spec (read-figma-component writes it)`);
    } else if (day(recordedAt) < day(spec.figma.readAt)) {
      failures.push(
        `figma-properties.json was recorded ${day(recordedAt)}, before ${name}'s spec was read from Figma (${spec.figma.readAt}): re-record the property definitions (figma/code-connect/README.md) and update recordedAt`,
      );
    }
  }
  return failures;
}

/** R0: the npm scope the packages live under: `scope` in kindling.config.json, or the prefix when there is none. */
export function packageScope(config: { prefix: string; scope?: string }): string {
  return config.scope ?? config.prefix;
}

/** R0: a template's import names the configured package scope, never a literal one that survived a rename (13 K3). */
export function checkPackageScope(source: string, scope: string): string[] {
  const expected = `@${scope}/react`;
  const named = [...source.matchAll(/@[a-z0-9][a-z0-9-]*\/react\b/g)].map((m) => m[0]);
  if (!named.length) return [`the template never names the React wrapper package (${expected})`];
  return [...new Set(named)].filter((other) => other !== expected).map((other) => `the template names ${other}, but the configured package is ${expected} (kindling.config.json scope "${scope}", or its prefix when there is no scope; R0, 13 K3)`);
}
