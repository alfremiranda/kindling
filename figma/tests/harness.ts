/**
 * A stand-in for the runtime Figma Dev Mode gives a Code Connect v2 template.
 *
 * This is OUR model of that runtime, built from `@figma/code-connect/figma-types`. It is not Figma's
 * evaluator (there is no local one: the CLI only checks that a template is structurally valid), so
 * passing here proves the template asks for the right properties with the right values, not that Dev
 * Mode renders it. What it does do, which `figma connect parse` cannot: run the template against
 * recorded Figma property definitions and fail on anything the real file would not accept.
 */
import ts from 'typescript';

export type PropType = 'TEXT' | 'BOOLEAN' | 'VARIANT' | 'INSTANCE_SWAP';
export interface PropDef {
  name: string;
  type: PropType;
  options?: string[];
}
export interface ComponentSnapshot {
  node: string;
  properties: PropDef[];
}
/** What a fake instance holds for one property. A swap holds another component's instance. */
export type PropValue = string | boolean | { component: string; values: Record<string, PropValue> };

export interface Access {
  owner: string;
  kind: 'string' | 'boolean' | 'enum' | 'swap';
  name: string;
  /** The `{ FigmaValue: codeValue }` map a getEnum call passed, verbatim. */
  options?: Record<string, unknown>;
}
export interface Evaluation {
  example: string;
  metadata: { nestable?: boolean; props?: Record<string, unknown> } | undefined;
  accesses: Access[];
}
export interface Registry {
  snapshot: Record<string, ComponentSnapshot>;
  /** Template source by component name, so a swap can evaluate the swapped-in component's template. */
  sources: Record<string, string>;
}

export function transpile(source: string): string {
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
}

const codeOf = (value: unknown): string => {
  if (value && typeof value === 'object' && 'sections' in value) {
    return (value as { sections: { code: string }[] }).sections.map((s) => s.code).join('');
  }
  return String(value);
};

function tag(language: string) {
  return (strings: TemplateStringsArray, ...values: unknown[]) => ({
    type: 'SECTIONS',
    language,
    sections: [{ type: 'CODE', code: strings.reduce((out, s, i) => out + s + (i < values.length ? codeOf(values[i]) : ''), '') }],
  });
}

export function evaluate(
  component: string,
  registry: Registry,
  values: Record<string, PropValue>,
  accesses: Access[] = [],
): Evaluation {
  const source = registry.sources[component];
  const snapshot = registry.snapshot[component];
  if (!source || !snapshot) throw new Error(`no template or recorded properties for "${component}"`);

  const def = (name: string, type: PropType): PropDef => {
    const found = snapshot.properties.find((p) => p.name === name);
    if (!found) {
      throw new Error(
        `${component}: template reads property "${name}", which Figma does not have (has: ${snapshot.properties.map((p) => p.name).join(', ')})`,
      );
    }
    if (found.type !== type) throw new Error(`${component}: "${name}" is a ${found.type} property in Figma, the template read it as ${type}`);
    return found;
  };
  const value = (name: string): PropValue => {
    if (!(name in values)) throw new Error(`${component}: test instance has no value for "${name}"`);
    return values[name]!;
  };

  const instance = {
    getString(name: string) {
      def(name, 'TEXT');
      accesses.push({ owner: component, kind: 'string', name });
      return value(name) as string;
    },
    getBoolean(name: string) {
      def(name, 'BOOLEAN');
      accesses.push({ owner: component, kind: 'boolean', name });
      return value(name) as boolean;
    },
    getEnum(name: string, options: Record<string, unknown>) {
      def(name, 'VARIANT');
      accesses.push({ owner: component, kind: 'enum', name, options });
      // Figma returns undefined for a value the map does not list; that is how a wrong key fails.
      return options[value(name) as string];
    },
    getInstanceSwap(name: string) {
      def(name, 'INSTANCE_SWAP');
      accesses.push({ owner: component, kind: 'swap', name });
      const held = value(name) as { component: string; values: Record<string, PropValue> };
      return {
        type: 'INSTANCE',
        executeTemplate: () => {
          const child = evaluate(held.component, registry, held.values, accesses);
          return { example: child.example, metadata: child.metadata };
        },
      };
    },
  };

  const figma = { selectedInstance: instance, code: tag('plaintext'), tsx: tag('tsx'), html: tag('html') };
  const module = { exports: {} as Record<string, unknown> };
  const load = (id: string) => {
    if (id === 'figma') return { __esModule: true, default: figma, ...figma };
    throw new Error(`template required "${id}"; a template may only import 'figma'`);
  };
  new Function('require', 'exports', 'module', transpile(source))(load, module.exports, module);

  const exported = module.exports.default as { example: unknown; metadata?: Evaluation['metadata'] };
  if (!exported || typeof exported !== 'object' || !('example' in exported)) throw new Error(`${component}: template has no default export with an \`example\``);
  return { example: codeOf(exported.example), metadata: exported.metadata, accesses };
}
