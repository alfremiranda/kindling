export declare const hexToRgb: (hex: string) => [number, number, number];
export declare const lum: (hex: string) => number;
export declare const contrast: (a: string, b: string) => number;
export declare function contrastFindings(input: {
  colorIn: (path: string, mode: string) => string | null;
  modes: string[];
}): { failures: string[]; warnings: string[] };
