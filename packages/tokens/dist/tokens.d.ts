export declare const prefix: "ds";
/** The npm scope the packages live under, without the @ (kindling.config.json scope, or the prefix). */
export declare const scope: "kindling-ds";
export type Mode = "light" | "dark";
export type Device = "desktop" | "tablet" | "mobile";
/** Token map: every semantic, component, layout and motion token → its CSS custom property name and its light/desktop/steady value. */
export declare const tokens: {
    readonly color: {
        readonly background: {
            readonly default: {
                readonly css: "--ds-color-background-default";
                readonly value: "#f9fafb";
            };
            readonly subtle: {
                readonly css: "--ds-color-background-subtle";
                readonly value: "#f0f2f3";
            };
            readonly muted: {
                readonly css: "--ds-color-background-muted";
                readonly value: "#e2e5e8";
            };
            readonly strong: {
                readonly css: "--ds-color-background-strong";
                readonly value: "#c9ccd1";
            };
            readonly inverse: {
                readonly css: "--ds-color-background-inverse";
                readonly value: "#1e1f22";
            };
            readonly raised: {
                readonly css: "--ds-color-background-raised";
                readonly value: "#f9fafb";
            };
        };
        readonly foreground: {
            readonly default: {
                readonly css: "--ds-color-foreground-default";
                readonly value: "#2e3134";
            };
            readonly subtle: {
                readonly css: "--ds-color-foreground-subtle";
                readonly value: "#6a6f76";
            };
            readonly muted: {
                readonly css: "--ds-color-foreground-muted";
                readonly value: "#575b61";
            };
            readonly strong: {
                readonly css: "--ds-color-foreground-strong";
                readonly value: "#0e0f11";
            };
            readonly inverse: {
                readonly css: "--ds-color-foreground-inverse";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-color-foreground-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly subtle: {
                readonly css: "--ds-color-border-subtle";
                readonly value: "#e2e5e8";
            };
            readonly muted: {
                readonly css: "--ds-color-border-muted";
                readonly value: "#c9ccd1";
            };
            readonly default: {
                readonly css: "--ds-color-border-default";
                readonly value: "#6d7279";
            };
            readonly strong: {
                readonly css: "--ds-color-border-strong";
                readonly value: "#575b61";
            };
            readonly inverse: {
                readonly css: "--ds-color-border-inverse";
                readonly value: "#adb1b8";
            };
            readonly emphasis: {
                readonly css: "--ds-color-border-emphasis";
                readonly value: "#42454a";
            };
        };
        readonly action: {
            readonly primary: {
                readonly default: {
                    readonly css: "--ds-color-action-primary-default";
                    readonly value: "#2171cc";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-primary-hover";
                    readonly value: "#115aa9";
                };
                readonly active: {
                    readonly css: "--ds-color-action-primary-active";
                    readonly value: "#0a4483";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-primary-focus";
                    readonly value: "#115aa9";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-primary-disabled";
                    readonly value: "#d4e6fe";
                };
            };
            readonly secondary: {
                readonly default: {
                    readonly css: "--ds-color-action-secondary-default";
                    readonly value: "#e2e5e8";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-secondary-hover";
                    readonly value: "#c9ccd1";
                };
                readonly active: {
                    readonly css: "--ds-color-action-secondary-active";
                    readonly value: "#adb1b8";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-secondary-focus";
                    readonly value: "#115aa9";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-secondary-disabled";
                    readonly value: "#f0f2f3";
                };
            };
            readonly danger: {
                readonly default: {
                    readonly css: "--ds-color-action-danger-default";
                    readonly value: "#cc272e";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-danger-hover";
                    readonly value: "#a9131f";
                };
                readonly active: {
                    readonly css: "--ds-color-action-danger-active";
                    readonly value: "#830c16";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-danger-focus";
                    readonly value: "#a9131f";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-danger-disabled";
                    readonly value: "#fedbd7";
                };
            };
            readonly success: {
                readonly default: {
                    readonly css: "--ds-color-action-success-default";
                    readonly value: "#016e30";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-success-hover";
                    readonly value: "#005423";
                };
                readonly active: {
                    readonly css: "--ds-color-action-success-active";
                    readonly value: "#003c16";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-success-focus";
                    readonly value: "#005423";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-success-disabled";
                    readonly value: "#c9f1d0";
                };
            };
            readonly warning: {
                readonly default: {
                    readonly css: "--ds-color-action-warning-default";
                    readonly value: "#986600";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-warning-hover";
                    readonly value: "#7b5100";
                };
                readonly active: {
                    readonly css: "--ds-color-action-warning-active";
                    readonly value: "#5f3d00";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-warning-focus";
                    readonly value: "#7b5100";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-warning-disabled";
                    readonly value: "#fedfb6";
                };
            };
            readonly info: {
                readonly default: {
                    readonly css: "--ds-color-action-info-default";
                    readonly value: "#037bab";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-info-hover";
                    readonly value: "#02628a";
                };
                readonly active: {
                    readonly css: "--ds-color-action-info-active";
                    readonly value: "#004b6b";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-info-focus";
                    readonly value: "#02628a";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-info-disabled";
                    readonly value: "#c9eafe";
                };
            };
            readonly neutral: {
                readonly default: {
                    readonly css: "--ds-color-action-neutral-default";
                    readonly value: "#e2e5e8";
                };
                readonly hover: {
                    readonly css: "--ds-color-action-neutral-hover";
                    readonly value: "#c9ccd1";
                };
                readonly active: {
                    readonly css: "--ds-color-action-neutral-active";
                    readonly value: "#adb1b8";
                };
                readonly focus: {
                    readonly css: "--ds-color-action-neutral-focus";
                    readonly value: "#115aa9";
                };
                readonly disabled: {
                    readonly css: "--ds-color-action-neutral-disabled";
                    readonly value: "#f0f2f3";
                };
            };
        };
        readonly status: {
            readonly danger: {
                readonly background: {
                    readonly css: "--ds-color-status-danger-background";
                    readonly value: "#feedec";
                };
                readonly foreground: {
                    readonly css: "--ds-color-status-danger-foreground";
                    readonly value: "#a9131f";
                };
                readonly border: {
                    readonly css: "--ds-color-status-danger-border";
                    readonly value: "#febfb9";
                };
                readonly borderStrong: {
                    readonly css: "--ds-color-status-danger-border-strong";
                    readonly value: "#a9131f";
                };
                readonly surface: {
                    readonly css: "--ds-color-status-danger-surface";
                    readonly value: "#feedec";
                };
            };
            readonly success: {
                readonly background: {
                    readonly css: "--ds-color-status-success-background";
                    readonly value: "#e3f9e6";
                };
                readonly foreground: {
                    readonly css: "--ds-color-status-success-foreground";
                    readonly value: "#016e30";
                };
                readonly border: {
                    readonly css: "--ds-color-status-success-border";
                    readonly value: "#a7e2b2";
                };
                readonly borderStrong: {
                    readonly css: "--ds-color-status-success-border-strong";
                    readonly value: "#016e30";
                };
                readonly surface: {
                    readonly css: "--ds-color-status-success-surface";
                    readonly value: "#e3f9e6";
                };
            };
            readonly warning: {
                readonly background: {
                    readonly css: "--ds-color-status-warning-background";
                    readonly value: "#ffefdb";
                };
                readonly foreground: {
                    readonly css: "--ds-color-status-warning-foreground";
                    readonly value: "#7b5100";
                };
                readonly border: {
                    readonly css: "--ds-color-status-warning-border";
                    readonly value: "#f6c889";
                };
                readonly borderStrong: {
                    readonly css: "--ds-color-status-warning-border-strong";
                    readonly value: "#7b5100";
                };
                readonly surface: {
                    readonly css: "--ds-color-status-warning-surface";
                    readonly value: "#ffefdb";
                };
            };
            readonly info: {
                readonly background: {
                    readonly css: "--ds-color-status-info-background";
                    readonly value: "#e5f5fe";
                };
                readonly foreground: {
                    readonly css: "--ds-color-status-info-foreground";
                    readonly value: "#02628a";
                };
                readonly border: {
                    readonly css: "--ds-color-status-info-border";
                    readonly value: "#9ddafe";
                };
                readonly borderStrong: {
                    readonly css: "--ds-color-status-info-border-strong";
                    readonly value: "#02628a";
                };
                readonly surface: {
                    readonly css: "--ds-color-status-info-surface";
                    readonly value: "#e5f5fe";
                };
            };
            readonly neutral: {
                readonly background: {
                    readonly css: "--ds-color-status-neutral-background";
                    readonly value: "#f0f2f3";
                };
                readonly foreground: {
                    readonly css: "--ds-color-status-neutral-foreground";
                    readonly value: "#575b61";
                };
                readonly border: {
                    readonly css: "--ds-color-status-neutral-border";
                    readonly value: "#c9ccd1";
                };
                readonly borderStrong: {
                    readonly css: "--ds-color-status-neutral-border-strong";
                    readonly value: "#575b61";
                };
                readonly surface: {
                    readonly css: "--ds-color-status-neutral-surface";
                    readonly value: "#f0f2f3";
                };
            };
        };
        readonly accent: {
            readonly _1: {
                readonly css: "--ds-color-accent-1";
                readonly value: "#4390ee";
            };
            readonly _2: {
                readonly css: "--ds-color-accent-2";
                readonly value: "#bf8105";
            };
            readonly _3: {
                readonly css: "--ds-color-accent-3";
                readonly value: "#3aa85b";
            };
            readonly _4: {
                readonly css: "--ds-color-accent-4";
                readonly value: "#f14d4c";
            };
            readonly _5: {
                readonly css: "--ds-color-accent-5";
                readonly value: "#009bd7";
            };
            readonly _6: {
                readonly css: "--ds-color-accent-6";
                readonly value: "#115aa9";
            };
            readonly _7: {
                readonly css: "--ds-color-accent-7";
                readonly value: "#7b5100";
            };
            readonly _8: {
                readonly css: "--ds-color-accent-8";
                readonly value: "#016e30";
            };
        };
        readonly overlay: {
            readonly hover: {
                readonly css: "--ds-color-overlay-hover";
                readonly value: "#0000000a";
            };
            readonly pressed: {
                readonly css: "--ds-color-overlay-pressed";
                readonly value: "#00000014";
            };
            readonly selected: {
                readonly css: "--ds-color-overlay-selected";
                readonly value: "#4390ee14";
            };
            readonly divider: {
                readonly css: "--ds-color-overlay-divider";
                readonly value: "#0000001f";
            };
            readonly skeleton: {
                readonly css: "--ds-color-overlay-skeleton";
                readonly value: "#00000014";
            };
            readonly scrim: {
                readonly css: "--ds-color-overlay-scrim";
                readonly value: "#0000007a";
            };
            readonly glass: {
                readonly css: "--ds-color-overlay-glass";
                readonly value: "#ffffffa3";
            };
            readonly onImage: {
                readonly css: "--ds-color-overlay-on-image";
                readonly value: "#00000052";
            };
        };
        readonly shadow: {
            readonly soft: {
                readonly css: "--ds-color-shadow-soft";
                readonly value: "#00000014";
            };
            readonly medium: {
                readonly css: "--ds-color-shadow-medium";
                readonly value: "#0000001f";
            };
            readonly strong: {
                readonly css: "--ds-color-shadow-strong";
                readonly value: "#0000003d";
            };
        };
    };
    readonly spacing: {
        readonly inline: {
            readonly xs: {
                readonly css: "--ds-spacing-inline-xs";
                readonly value: 4;
            };
            readonly sm: {
                readonly css: "--ds-spacing-inline-sm";
                readonly value: 8;
            };
            readonly md: {
                readonly css: "--ds-spacing-inline-md";
                readonly value: 12;
            };
            readonly lg: {
                readonly css: "--ds-spacing-inline-lg";
                readonly value: 16;
            };
            readonly xl: {
                readonly css: "--ds-spacing-inline-xl";
                readonly value: 20;
            };
        };
        readonly stack: {
            readonly xs: {
                readonly css: "--ds-spacing-stack-xs";
                readonly value: 8;
            };
            readonly sm: {
                readonly css: "--ds-spacing-stack-sm";
                readonly value: 16;
            };
            readonly md: {
                readonly css: "--ds-spacing-stack-md";
                readonly value: 24;
            };
            readonly lg: {
                readonly css: "--ds-spacing-stack-lg";
                readonly value: 32;
            };
            readonly xl: {
                readonly css: "--ds-spacing-stack-xl";
                readonly value: 48;
            };
            readonly _2xs: {
                readonly css: "--ds-spacing-stack-2xs";
                readonly value: 2;
            };
        };
        readonly inset: {
            readonly sm: {
                readonly css: "--ds-spacing-inset-sm";
                readonly value: 12;
            };
            readonly md: {
                readonly css: "--ds-spacing-inset-md";
                readonly value: 24;
            };
            readonly lg: {
                readonly css: "--ds-spacing-inset-lg";
                readonly value: 32;
            };
        };
    };
    readonly radius: {
        readonly control: {
            readonly css: "--ds-radius-control";
            readonly value: 6;
        };
        readonly container: {
            readonly css: "--ds-radius-container";
            readonly value: 12;
        };
        readonly surface: {
            readonly css: "--ds-radius-surface";
            readonly value: 16;
        };
        readonly full: {
            readonly css: "--ds-radius-full";
            readonly value: 9999;
        };
        readonly indicator: {
            readonly css: "--ds-radius-indicator";
            readonly value: 4;
        };
        readonly controlMultiline: {
            readonly css: "--ds-radius-control-multiline";
            readonly value: 6;
        };
    };
    readonly size: {
        readonly component: {
            readonly xs: {
                readonly css: "--ds-size-component-xs";
                readonly value: 24;
            };
            readonly sm: {
                readonly css: "--ds-size-component-sm";
                readonly value: 32;
            };
            readonly md: {
                readonly css: "--ds-size-component-md";
                readonly value: 40;
            };
            readonly lg: {
                readonly css: "--ds-size-component-lg";
                readonly value: 48;
            };
        };
        readonly icon: {
            readonly sm: {
                readonly css: "--ds-size-icon-sm";
                readonly value: 16;
            };
            readonly md: {
                readonly css: "--ds-size-icon-md";
                readonly value: 20;
            };
            readonly lg: {
                readonly css: "--ds-size-icon-lg";
                readonly value: 24;
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-size-border-default";
                readonly value: 1;
            };
            readonly strong: {
                readonly css: "--ds-size-border-strong";
                readonly value: 2;
            };
            readonly focus: {
                readonly css: "--ds-size-border-focus";
                readonly value: 3;
            };
            readonly focusOuter: {
                readonly css: "--ds-size-border-focus-outer";
                readonly value: 6;
            };
        };
        readonly touch: {
            readonly min: {
                readonly css: "--ds-size-touch-min";
                readonly value: 24;
            };
            readonly target: {
                readonly css: "--ds-size-touch-target";
                readonly value: 44;
            };
        };
    };
    readonly typography: {
        readonly family: {
            readonly sans: {
                readonly css: "--ds-typography-family-sans";
                readonly value: "Inter";
            };
            readonly display: {
                readonly css: "--ds-typography-family-display";
                readonly value: "Inter";
            };
            readonly mono: {
                readonly css: "--ds-typography-family-mono";
                readonly value: "Geist Mono";
            };
        };
        readonly size: {
            readonly displayLg: {
                readonly css: "--ds-typography-size-display-lg";
                readonly value: 56;
            };
            readonly displayMd: {
                readonly css: "--ds-typography-size-display-md";
                readonly value: 44;
            };
            readonly headingLg: {
                readonly css: "--ds-typography-size-heading-lg";
                readonly value: 32;
            };
            readonly headingMd: {
                readonly css: "--ds-typography-size-heading-md";
                readonly value: 24;
            };
            readonly headingSm: {
                readonly css: "--ds-typography-size-heading-sm";
                readonly value: 18;
            };
            readonly bodyLg: {
                readonly css: "--ds-typography-size-body-lg";
                readonly value: 18;
            };
            readonly bodyMd: {
                readonly css: "--ds-typography-size-body-md";
                readonly value: 16;
            };
            readonly bodySm: {
                readonly css: "--ds-typography-size-body-sm";
                readonly value: 14;
            };
            readonly labelMd: {
                readonly css: "--ds-typography-size-label-md";
                readonly value: 14;
            };
            readonly labelSm: {
                readonly css: "--ds-typography-size-label-sm";
                readonly value: 12;
            };
            readonly codeMd: {
                readonly css: "--ds-typography-size-code-md";
                readonly value: 14;
            };
        };
        readonly weight: {
            readonly displayLg: {
                readonly css: "--ds-typography-weight-display-lg";
                readonly value: 600;
            };
            readonly displayMd: {
                readonly css: "--ds-typography-weight-display-md";
                readonly value: 600;
            };
            readonly headingLg: {
                readonly css: "--ds-typography-weight-heading-lg";
                readonly value: 600;
            };
            readonly headingMd: {
                readonly css: "--ds-typography-weight-heading-md";
                readonly value: 600;
            };
            readonly headingSm: {
                readonly css: "--ds-typography-weight-heading-sm";
                readonly value: 600;
            };
            readonly bodyLg: {
                readonly css: "--ds-typography-weight-body-lg";
                readonly value: 400;
            };
            readonly bodyMd: {
                readonly css: "--ds-typography-weight-body-md";
                readonly value: 400;
            };
            readonly bodySm: {
                readonly css: "--ds-typography-weight-body-sm";
                readonly value: 400;
            };
            readonly labelMd: {
                readonly css: "--ds-typography-weight-label-md";
                readonly value: 500;
            };
            readonly labelSm: {
                readonly css: "--ds-typography-weight-label-sm";
                readonly value: 500;
            };
            readonly codeMd: {
                readonly css: "--ds-typography-weight-code-md";
                readonly value: 400;
            };
        };
        readonly lineHeight: {
            readonly displayLg: {
                readonly css: "--ds-typography-line-height-display-lg";
                readonly value: 62;
            };
            readonly displayMd: {
                readonly css: "--ds-typography-line-height-display-md";
                readonly value: 48;
            };
            readonly headingLg: {
                readonly css: "--ds-typography-line-height-heading-lg";
                readonly value: 38;
            };
            readonly headingMd: {
                readonly css: "--ds-typography-line-height-heading-md";
                readonly value: 30;
            };
            readonly headingSm: {
                readonly css: "--ds-typography-line-height-heading-sm";
                readonly value: 23;
            };
            readonly bodyLg: {
                readonly css: "--ds-typography-line-height-body-lg";
                readonly value: 27;
            };
            readonly bodyMd: {
                readonly css: "--ds-typography-line-height-body-md";
                readonly value: 24;
            };
            readonly bodySm: {
                readonly css: "--ds-typography-line-height-body-sm";
                readonly value: 20;
            };
            readonly labelMd: {
                readonly css: "--ds-typography-line-height-label-md";
                readonly value: 17;
            };
            readonly labelSm: {
                readonly css: "--ds-typography-line-height-label-sm";
                readonly value: 14;
            };
            readonly codeMd: {
                readonly css: "--ds-typography-line-height-code-md";
                readonly value: 21;
            };
        };
        readonly letterSpacing: {
            readonly displayLg: {
                readonly css: "--ds-typography-letter-spacing-display-lg";
                readonly value: -2;
            };
            readonly displayMd: {
                readonly css: "--ds-typography-letter-spacing-display-md";
                readonly value: -2;
            };
            readonly headingLg: {
                readonly css: "--ds-typography-letter-spacing-heading-lg";
                readonly value: -1;
            };
        };
    };
    readonly z: {
        readonly base: {
            readonly css: "--ds-z-base";
            readonly value: 0;
        };
        readonly dropdown: {
            readonly css: "--ds-z-dropdown";
            readonly value: 1000;
        };
        readonly sticky: {
            readonly css: "--ds-z-sticky";
            readonly value: 1100;
        };
        readonly overlay: {
            readonly css: "--ds-z-overlay";
            readonly value: 1200;
        };
        readonly modal: {
            readonly css: "--ds-z-modal";
            readonly value: 1300;
        };
        readonly toast: {
            readonly css: "--ds-z-toast";
            readonly value: 1400;
        };
    };
    readonly opacity: {
        readonly hidden: {
            readonly css: "--ds-opacity-hidden";
            readonly value: 0;
        };
        readonly faint: {
            readonly css: "--ds-opacity-faint";
            readonly value: 32;
        };
        readonly dim: {
            readonly css: "--ds-opacity-dim";
            readonly value: 64;
        };
        readonly full: {
            readonly css: "--ds-opacity-full";
            readonly value: 100;
        };
    };
    readonly button: {
        readonly background: {
            readonly primary: {
                readonly default: {
                    readonly css: "--ds-button-background-primary-default";
                    readonly value: "#2171cc";
                };
                readonly hover: {
                    readonly css: "--ds-button-background-primary-hover";
                    readonly value: "#115aa9";
                };
                readonly focus: {
                    readonly css: "--ds-button-background-primary-focus";
                    readonly value: "#2171cc";
                };
                readonly active: {
                    readonly css: "--ds-button-background-primary-active";
                    readonly value: "#0a4483";
                };
                readonly disabled: {
                    readonly css: "--ds-button-background-primary-disabled";
                    readonly value: "#d4e6fe";
                };
                readonly loading: {
                    readonly css: "--ds-button-background-primary-loading";
                    readonly value: "#2171cc";
                };
            };
            readonly secondary: {
                readonly default: {
                    readonly css: "--ds-button-background-secondary-default";
                    readonly value: "#e2e5e8";
                };
                readonly hover: {
                    readonly css: "--ds-button-background-secondary-hover";
                    readonly value: "#c9ccd1";
                };
                readonly focus: {
                    readonly css: "--ds-button-background-secondary-focus";
                    readonly value: "#e2e5e8";
                };
                readonly active: {
                    readonly css: "--ds-button-background-secondary-active";
                    readonly value: "#adb1b8";
                };
                readonly disabled: {
                    readonly css: "--ds-button-background-secondary-disabled";
                    readonly value: "#f0f2f3";
                };
                readonly loading: {
                    readonly css: "--ds-button-background-secondary-loading";
                    readonly value: "#e2e5e8";
                };
            };
            readonly ghost: {
                readonly default: {
                    readonly css: "--ds-button-background-ghost-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-background-ghost-hover";
                    readonly value: "#0000000a";
                };
                readonly focus: {
                    readonly css: "--ds-button-background-ghost-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-background-ghost-active";
                    readonly value: "#00000014";
                };
                readonly disabled: {
                    readonly css: "--ds-button-background-ghost-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-background-ghost-loading";
                    readonly value: "#00000000";
                };
            };
            readonly danger: {
                readonly default: {
                    readonly css: "--ds-button-background-danger-default";
                    readonly value: "#cc272e";
                };
                readonly hover: {
                    readonly css: "--ds-button-background-danger-hover";
                    readonly value: "#a9131f";
                };
                readonly focus: {
                    readonly css: "--ds-button-background-danger-focus";
                    readonly value: "#cc272e";
                };
                readonly active: {
                    readonly css: "--ds-button-background-danger-active";
                    readonly value: "#830c16";
                };
                readonly disabled: {
                    readonly css: "--ds-button-background-danger-disabled";
                    readonly value: "#fedbd7";
                };
                readonly loading: {
                    readonly css: "--ds-button-background-danger-loading";
                    readonly value: "#cc272e";
                };
            };
            readonly outline: {
                readonly default: {
                    readonly css: "--ds-button-background-outline-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-background-outline-hover";
                    readonly value: "#0000000a";
                };
                readonly focus: {
                    readonly css: "--ds-button-background-outline-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-background-outline-active";
                    readonly value: "#00000014";
                };
                readonly disabled: {
                    readonly css: "--ds-button-background-outline-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-background-outline-loading";
                    readonly value: "#00000000";
                };
            };
        };
        readonly foreground: {
            readonly primary: {
                readonly default: {
                    readonly css: "--ds-button-foreground-primary-default";
                    readonly value: "#f9fafb";
                };
                readonly hover: {
                    readonly css: "--ds-button-foreground-primary-hover";
                    readonly value: "#f9fafb";
                };
                readonly focus: {
                    readonly css: "--ds-button-foreground-primary-focus";
                    readonly value: "#f9fafb";
                };
                readonly active: {
                    readonly css: "--ds-button-foreground-primary-active";
                    readonly value: "#f9fafb";
                };
                readonly disabled: {
                    readonly css: "--ds-button-foreground-primary-disabled";
                    readonly value: "#adb1b8";
                };
                readonly loading: {
                    readonly css: "--ds-button-foreground-primary-loading";
                    readonly value: "#f9fafb";
                };
            };
            readonly secondary: {
                readonly default: {
                    readonly css: "--ds-button-foreground-secondary-default";
                    readonly value: "#2e3134";
                };
                readonly hover: {
                    readonly css: "--ds-button-foreground-secondary-hover";
                    readonly value: "#2e3134";
                };
                readonly focus: {
                    readonly css: "--ds-button-foreground-secondary-focus";
                    readonly value: "#2e3134";
                };
                readonly active: {
                    readonly css: "--ds-button-foreground-secondary-active";
                    readonly value: "#2e3134";
                };
                readonly disabled: {
                    readonly css: "--ds-button-foreground-secondary-disabled";
                    readonly value: "#adb1b8";
                };
                readonly loading: {
                    readonly css: "--ds-button-foreground-secondary-loading";
                    readonly value: "#2e3134";
                };
            };
            readonly ghost: {
                readonly default: {
                    readonly css: "--ds-button-foreground-ghost-default";
                    readonly value: "#2e3134";
                };
                readonly hover: {
                    readonly css: "--ds-button-foreground-ghost-hover";
                    readonly value: "#2e3134";
                };
                readonly focus: {
                    readonly css: "--ds-button-foreground-ghost-focus";
                    readonly value: "#2e3134";
                };
                readonly active: {
                    readonly css: "--ds-button-foreground-ghost-active";
                    readonly value: "#2e3134";
                };
                readonly disabled: {
                    readonly css: "--ds-button-foreground-ghost-disabled";
                    readonly value: "#adb1b8";
                };
                readonly loading: {
                    readonly css: "--ds-button-foreground-ghost-loading";
                    readonly value: "#2e3134";
                };
            };
            readonly danger: {
                readonly default: {
                    readonly css: "--ds-button-foreground-danger-default";
                    readonly value: "#f9fafb";
                };
                readonly hover: {
                    readonly css: "--ds-button-foreground-danger-hover";
                    readonly value: "#f9fafb";
                };
                readonly focus: {
                    readonly css: "--ds-button-foreground-danger-focus";
                    readonly value: "#f9fafb";
                };
                readonly active: {
                    readonly css: "--ds-button-foreground-danger-active";
                    readonly value: "#f9fafb";
                };
                readonly disabled: {
                    readonly css: "--ds-button-foreground-danger-disabled";
                    readonly value: "#adb1b8";
                };
                readonly loading: {
                    readonly css: "--ds-button-foreground-danger-loading";
                    readonly value: "#f9fafb";
                };
            };
            readonly outline: {
                readonly default: {
                    readonly css: "--ds-button-foreground-outline-default";
                    readonly value: "#2e3134";
                };
                readonly hover: {
                    readonly css: "--ds-button-foreground-outline-hover";
                    readonly value: "#2e3134";
                };
                readonly focus: {
                    readonly css: "--ds-button-foreground-outline-focus";
                    readonly value: "#2e3134";
                };
                readonly active: {
                    readonly css: "--ds-button-foreground-outline-active";
                    readonly value: "#2e3134";
                };
                readonly disabled: {
                    readonly css: "--ds-button-foreground-outline-disabled";
                    readonly value: "#adb1b8";
                };
                readonly loading: {
                    readonly css: "--ds-button-foreground-outline-loading";
                    readonly value: "#2e3134";
                };
            };
        };
        readonly border: {
            readonly primary: {
                readonly default: {
                    readonly css: "--ds-button-border-primary-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-border-primary-hover";
                    readonly value: "#00000000";
                };
                readonly focus: {
                    readonly css: "--ds-button-border-primary-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-border-primary-active";
                    readonly value: "#00000000";
                };
                readonly disabled: {
                    readonly css: "--ds-button-border-primary-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-border-primary-loading";
                    readonly value: "#00000000";
                };
            };
            readonly secondary: {
                readonly default: {
                    readonly css: "--ds-button-border-secondary-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-border-secondary-hover";
                    readonly value: "#00000000";
                };
                readonly focus: {
                    readonly css: "--ds-button-border-secondary-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-border-secondary-active";
                    readonly value: "#00000000";
                };
                readonly disabled: {
                    readonly css: "--ds-button-border-secondary-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-border-secondary-loading";
                    readonly value: "#00000000";
                };
            };
            readonly ghost: {
                readonly default: {
                    readonly css: "--ds-button-border-ghost-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-border-ghost-hover";
                    readonly value: "#00000000";
                };
                readonly focus: {
                    readonly css: "--ds-button-border-ghost-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-border-ghost-active";
                    readonly value: "#00000000";
                };
                readonly disabled: {
                    readonly css: "--ds-button-border-ghost-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-border-ghost-loading";
                    readonly value: "#00000000";
                };
            };
            readonly danger: {
                readonly default: {
                    readonly css: "--ds-button-border-danger-default";
                    readonly value: "#00000000";
                };
                readonly hover: {
                    readonly css: "--ds-button-border-danger-hover";
                    readonly value: "#00000000";
                };
                readonly focus: {
                    readonly css: "--ds-button-border-danger-focus";
                    readonly value: "#00000000";
                };
                readonly active: {
                    readonly css: "--ds-button-border-danger-active";
                    readonly value: "#00000000";
                };
                readonly disabled: {
                    readonly css: "--ds-button-border-danger-disabled";
                    readonly value: "#00000000";
                };
                readonly loading: {
                    readonly css: "--ds-button-border-danger-loading";
                    readonly value: "#00000000";
                };
            };
            readonly outline: {
                readonly default: {
                    readonly css: "--ds-button-border-outline-default";
                    readonly value: "#6d7279";
                };
                readonly hover: {
                    readonly css: "--ds-button-border-outline-hover";
                    readonly value: "#6d7279";
                };
                readonly focus: {
                    readonly css: "--ds-button-border-outline-focus";
                    readonly value: "#6d7279";
                };
                readonly active: {
                    readonly css: "--ds-button-border-outline-active";
                    readonly value: "#575b61";
                };
                readonly disabled: {
                    readonly css: "--ds-button-border-outline-disabled";
                    readonly value: "#c9ccd1";
                };
                readonly loading: {
                    readonly css: "--ds-button-border-outline-loading";
                    readonly value: "#6d7279";
                };
            };
        };
    };
    readonly icon: {
        readonly foreground: {
            readonly default: {
                readonly css: "--ds-icon-foreground-default";
                readonly value: "#2e3134";
            };
        };
    };
    readonly select: {
        readonly background: {
            readonly default: {
                readonly css: "--ds-select-background-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-select-background-disabled";
                readonly value: "#e2e5e8";
            };
            readonly hover: {
                readonly css: "--ds-select-background-hover";
                readonly value: "#f0f2f3";
            };
        };
        readonly foreground: {
            readonly placeholder: {
                readonly css: "--ds-select-foreground-placeholder";
                readonly value: "#575b61";
            };
            readonly value: {
                readonly css: "--ds-select-foreground-value";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-select-foreground-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-select-border-default";
                readonly value: "#6d7279";
            };
            readonly hover: {
                readonly css: "--ds-select-border-hover";
                readonly value: "#0e0f11";
            };
            readonly focus: {
                readonly css: "--ds-select-border-focus";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-select-border-disabled";
                readonly value: "#adb1b8";
            };
            readonly error: {
                readonly css: "--ds-select-border-error";
                readonly value: "#a9131f";
            };
            readonly filled: {
                readonly css: "--ds-select-border-filled";
                readonly value: "#42454a";
            };
        };
        readonly icon: {
            readonly default: {
                readonly css: "--ds-select-icon-default";
                readonly value: "#575b61";
            };
            readonly disabled: {
                readonly css: "--ds-select-icon-disabled";
                readonly value: "#adb1b8";
            };
        };
    };
    readonly field: {
        readonly label: {
            readonly foreground: {
                readonly css: "--ds-field-label-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly required: {
            readonly foreground: {
                readonly css: "--ds-field-required-foreground";
                readonly value: "#575b61";
            };
        };
        readonly helper: {
            readonly foreground: {
                readonly css: "--ds-field-helper-foreground";
                readonly value: "#575b61";
            };
        };
        readonly error: {
            readonly foreground: {
                readonly css: "--ds-field-error-foreground";
                readonly value: "#a9131f";
            };
            readonly icon: {
                readonly css: "--ds-field-error-icon";
                readonly value: "#a9131f";
            };
        };
        readonly counter: {
            readonly foreground: {
                readonly css: "--ds-field-counter-foreground";
                readonly value: "#575b61";
            };
            readonly over: {
                readonly css: "--ds-field-counter-over";
                readonly value: "#a9131f";
            };
        };
    };
    readonly input: {
        readonly background: {
            readonly default: {
                readonly css: "--ds-input-background-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-input-background-disabled";
                readonly value: "#e2e5e8";
            };
            readonly readonly: {
                readonly css: "--ds-input-background-readonly";
                readonly value: "#f0f2f3";
            };
            readonly hover: {
                readonly css: "--ds-input-background-hover";
                readonly value: "#f0f2f3";
            };
        };
        readonly foreground: {
            readonly placeholder: {
                readonly css: "--ds-input-foreground-placeholder";
                readonly value: "#575b61";
            };
            readonly value: {
                readonly css: "--ds-input-foreground-value";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-input-foreground-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-input-border-default";
                readonly value: "#6d7279";
            };
            readonly hover: {
                readonly css: "--ds-input-border-hover";
                readonly value: "#0e0f11";
            };
            readonly focus: {
                readonly css: "--ds-input-border-focus";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-input-border-disabled";
                readonly value: "#adb1b8";
            };
            readonly error: {
                readonly css: "--ds-input-border-error";
                readonly value: "#a9131f";
            };
            readonly filled: {
                readonly css: "--ds-input-border-filled";
                readonly value: "#42454a";
            };
            readonly readonly: {
                readonly css: "--ds-input-border-readonly";
                readonly value: "#6d7279";
            };
        };
        readonly icon: {
            readonly default: {
                readonly css: "--ds-input-icon-default";
                readonly value: "#575b61";
            };
            readonly disabled: {
                readonly css: "--ds-input-icon-disabled";
                readonly value: "#adb1b8";
            };
        };
    };
    readonly textarea: {
        readonly background: {
            readonly default: {
                readonly css: "--ds-textarea-background-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-textarea-background-disabled";
                readonly value: "#e2e5e8";
            };
            readonly readonly: {
                readonly css: "--ds-textarea-background-readonly";
                readonly value: "#f0f2f3";
            };
            readonly hover: {
                readonly css: "--ds-textarea-background-hover";
                readonly value: "#f0f2f3";
            };
        };
        readonly foreground: {
            readonly placeholder: {
                readonly css: "--ds-textarea-foreground-placeholder";
                readonly value: "#575b61";
            };
            readonly value: {
                readonly css: "--ds-textarea-foreground-value";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-textarea-foreground-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-textarea-border-default";
                readonly value: "#6d7279";
            };
            readonly hover: {
                readonly css: "--ds-textarea-border-hover";
                readonly value: "#0e0f11";
            };
            readonly focus: {
                readonly css: "--ds-textarea-border-focus";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-textarea-border-disabled";
                readonly value: "#adb1b8";
            };
            readonly error: {
                readonly css: "--ds-textarea-border-error";
                readonly value: "#a9131f";
            };
            readonly filled: {
                readonly css: "--ds-textarea-border-filled";
                readonly value: "#42454a";
            };
            readonly readonly: {
                readonly css: "--ds-textarea-border-readonly";
                readonly value: "#6d7279";
            };
        };
        readonly icon: {
            readonly default: {
                readonly css: "--ds-textarea-icon-default";
                readonly value: "#575b61";
            };
            readonly disabled: {
                readonly css: "--ds-textarea-icon-disabled";
                readonly value: "#adb1b8";
            };
        };
    };
    readonly checkbox: {
        readonly background: {
            readonly unchecked: {
                readonly css: "--ds-checkbox-background-unchecked";
                readonly value: "#f9fafb";
            };
            readonly checked: {
                readonly css: "--ds-checkbox-background-checked";
                readonly value: "#2171cc";
            };
            readonly checkedHover: {
                readonly css: "--ds-checkbox-background-checked-hover";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-checkbox-background-disabled";
                readonly value: "#e2e5e8";
            };
            readonly checkedDisabled: {
                readonly css: "--ds-checkbox-background-checked-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-checkbox-border-default";
                readonly value: "#6d7279";
            };
            readonly hover: {
                readonly css: "--ds-checkbox-border-hover";
                readonly value: "#0e0f11";
            };
            readonly checked: {
                readonly css: "--ds-checkbox-border-checked";
                readonly value: "#2171cc";
            };
            readonly checkedHover: {
                readonly css: "--ds-checkbox-border-checked-hover";
                readonly value: "#115aa9";
            };
            readonly error: {
                readonly css: "--ds-checkbox-border-error";
                readonly value: "#a9131f";
            };
            readonly disabled: {
                readonly css: "--ds-checkbox-border-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly mark: {
            readonly default: {
                readonly css: "--ds-checkbox-mark-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-checkbox-mark-disabled";
                readonly value: "#f9fafb";
            };
        };
        readonly label: {
            readonly foreground: {
                readonly css: "--ds-checkbox-label-foreground";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-checkbox-label-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly description: {
            readonly foreground: {
                readonly css: "--ds-checkbox-description-foreground";
                readonly value: "#575b61";
            };
        };
    };
    readonly radio: {
        readonly background: {
            readonly unchecked: {
                readonly css: "--ds-radio-background-unchecked";
                readonly value: "#f9fafb";
            };
            readonly checked: {
                readonly css: "--ds-radio-background-checked";
                readonly value: "#2171cc";
            };
            readonly checkedHover: {
                readonly css: "--ds-radio-background-checked-hover";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-radio-background-disabled";
                readonly value: "#e2e5e8";
            };
            readonly checkedDisabled: {
                readonly css: "--ds-radio-background-checked-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly border: {
            readonly default: {
                readonly css: "--ds-radio-border-default";
                readonly value: "#6d7279";
            };
            readonly hover: {
                readonly css: "--ds-radio-border-hover";
                readonly value: "#0e0f11";
            };
            readonly checked: {
                readonly css: "--ds-radio-border-checked";
                readonly value: "#2171cc";
            };
            readonly checkedHover: {
                readonly css: "--ds-radio-border-checked-hover";
                readonly value: "#115aa9";
            };
            readonly error: {
                readonly css: "--ds-radio-border-error";
                readonly value: "#a9131f";
            };
            readonly disabled: {
                readonly css: "--ds-radio-border-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly dot: {
            readonly default: {
                readonly css: "--ds-radio-dot-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-radio-dot-disabled";
                readonly value: "#f9fafb";
            };
            readonly sizeSm: {
                readonly css: "--ds-radio-dot-size-sm";
                readonly value: 8;
            };
            readonly sizeMd: {
                readonly css: "--ds-radio-dot-size-md";
                readonly value: 10;
            };
        };
        readonly label: {
            readonly foreground: {
                readonly css: "--ds-radio-label-foreground";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-radio-label-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly description: {
            readonly foreground: {
                readonly css: "--ds-radio-description-foreground";
                readonly value: "#575b61";
            };
        };
    };
    readonly switch: {
        readonly track: {
            readonly off: {
                readonly css: "--ds-switch-track-off";
                readonly value: "#6d7279";
            };
            readonly offHover: {
                readonly css: "--ds-switch-track-off-hover";
                readonly value: "#575b61";
            };
            readonly on: {
                readonly css: "--ds-switch-track-on";
                readonly value: "#2171cc";
            };
            readonly onHover: {
                readonly css: "--ds-switch-track-on-hover";
                readonly value: "#115aa9";
            };
            readonly disabled: {
                readonly css: "--ds-switch-track-disabled";
                readonly value: "#c9ccd1";
            };
            readonly onDisabled: {
                readonly css: "--ds-switch-track-on-disabled";
                readonly value: "#adb1b8";
            };
            readonly widthMd: {
                readonly css: "--ds-switch-track-width-md";
                readonly value: 40;
            };
            readonly heightMd: {
                readonly css: "--ds-switch-track-height-md";
                readonly value: 24;
            };
            readonly widthSm: {
                readonly css: "--ds-switch-track-width-sm";
                readonly value: 32;
            };
            readonly heightSm: {
                readonly css: "--ds-switch-track-height-sm";
                readonly value: 20;
            };
        };
        readonly thumb: {
            readonly default: {
                readonly css: "--ds-switch-thumb-default";
                readonly value: "#f9fafb";
            };
            readonly disabled: {
                readonly css: "--ds-switch-thumb-disabled";
                readonly value: "#f9fafb";
            };
            readonly sizeMd: {
                readonly css: "--ds-switch-thumb-size-md";
                readonly value: 20;
            };
            readonly sizeSm: {
                readonly css: "--ds-switch-thumb-size-sm";
                readonly value: 16;
            };
            readonly inset: {
                readonly css: "--ds-switch-thumb-inset";
                readonly value: 2;
            };
        };
        readonly label: {
            readonly foreground: {
                readonly css: "--ds-switch-label-foreground";
                readonly value: "#2e3134";
            };
            readonly disabled: {
                readonly css: "--ds-switch-label-disabled";
                readonly value: "#adb1b8";
            };
        };
        readonly description: {
            readonly foreground: {
                readonly css: "--ds-switch-description-foreground";
                readonly value: "#575b61";
            };
        };
    };
    readonly badge: {
        readonly background: {
            readonly neutral: {
                readonly subtle: {
                    readonly css: "--ds-badge-background-neutral-subtle";
                    readonly value: "#f0f2f3";
                };
                readonly solid: {
                    readonly css: "--ds-badge-background-neutral-solid";
                    readonly value: "#575b61";
                };
            };
            readonly info: {
                readonly subtle: {
                    readonly css: "--ds-badge-background-info-subtle";
                    readonly value: "#e5f5fe";
                };
                readonly solid: {
                    readonly css: "--ds-badge-background-info-solid";
                    readonly value: "#02628a";
                };
            };
            readonly success: {
                readonly subtle: {
                    readonly css: "--ds-badge-background-success-subtle";
                    readonly value: "#e3f9e6";
                };
                readonly solid: {
                    readonly css: "--ds-badge-background-success-solid";
                    readonly value: "#016e30";
                };
            };
            readonly warning: {
                readonly subtle: {
                    readonly css: "--ds-badge-background-warning-subtle";
                    readonly value: "#ffefdb";
                };
                readonly solid: {
                    readonly css: "--ds-badge-background-warning-solid";
                    readonly value: "#7b5100";
                };
            };
            readonly danger: {
                readonly subtle: {
                    readonly css: "--ds-badge-background-danger-subtle";
                    readonly value: "#feedec";
                };
                readonly solid: {
                    readonly css: "--ds-badge-background-danger-solid";
                    readonly value: "#a9131f";
                };
            };
        };
        readonly foreground: {
            readonly neutral: {
                readonly subtle: {
                    readonly css: "--ds-badge-foreground-neutral-subtle";
                    readonly value: "#575b61";
                };
                readonly solid: {
                    readonly css: "--ds-badge-foreground-neutral-solid";
                    readonly value: "#f9fafb";
                };
            };
            readonly info: {
                readonly subtle: {
                    readonly css: "--ds-badge-foreground-info-subtle";
                    readonly value: "#02628a";
                };
                readonly solid: {
                    readonly css: "--ds-badge-foreground-info-solid";
                    readonly value: "#f9fafb";
                };
            };
            readonly success: {
                readonly subtle: {
                    readonly css: "--ds-badge-foreground-success-subtle";
                    readonly value: "#016e30";
                };
                readonly solid: {
                    readonly css: "--ds-badge-foreground-success-solid";
                    readonly value: "#f9fafb";
                };
            };
            readonly warning: {
                readonly subtle: {
                    readonly css: "--ds-badge-foreground-warning-subtle";
                    readonly value: "#7b5100";
                };
                readonly solid: {
                    readonly css: "--ds-badge-foreground-warning-solid";
                    readonly value: "#f9fafb";
                };
            };
            readonly danger: {
                readonly subtle: {
                    readonly css: "--ds-badge-foreground-danger-subtle";
                    readonly value: "#a9131f";
                };
                readonly solid: {
                    readonly css: "--ds-badge-foreground-danger-solid";
                    readonly value: "#f9fafb";
                };
            };
        };
        readonly border: {
            readonly neutral: {
                readonly subtle: {
                    readonly css: "--ds-badge-border-neutral-subtle";
                    readonly value: "#c9ccd1";
                };
            };
            readonly info: {
                readonly subtle: {
                    readonly css: "--ds-badge-border-info-subtle";
                    readonly value: "#9ddafe";
                };
            };
            readonly success: {
                readonly subtle: {
                    readonly css: "--ds-badge-border-success-subtle";
                    readonly value: "#a7e2b2";
                };
            };
            readonly warning: {
                readonly subtle: {
                    readonly css: "--ds-badge-border-warning-subtle";
                    readonly value: "#f6c889";
                };
            };
            readonly danger: {
                readonly subtle: {
                    readonly css: "--ds-badge-border-danger-subtle";
                    readonly value: "#febfb9";
                };
            };
        };
    };
    readonly alert: {
        readonly background: {
            readonly neutral: {
                readonly css: "--ds-alert-background-neutral";
                readonly value: "#f0f2f3";
            };
            readonly info: {
                readonly css: "--ds-alert-background-info";
                readonly value: "#e5f5fe";
            };
            readonly success: {
                readonly css: "--ds-alert-background-success";
                readonly value: "#e3f9e6";
            };
            readonly warning: {
                readonly css: "--ds-alert-background-warning";
                readonly value: "#ffefdb";
            };
            readonly danger: {
                readonly css: "--ds-alert-background-danger";
                readonly value: "#feedec";
            };
        };
        readonly border: {
            readonly neutral: {
                readonly css: "--ds-alert-border-neutral";
                readonly value: "#c9ccd1";
            };
            readonly info: {
                readonly css: "--ds-alert-border-info";
                readonly value: "#9ddafe";
            };
            readonly success: {
                readonly css: "--ds-alert-border-success";
                readonly value: "#a7e2b2";
            };
            readonly warning: {
                readonly css: "--ds-alert-border-warning";
                readonly value: "#f6c889";
            };
            readonly danger: {
                readonly css: "--ds-alert-border-danger";
                readonly value: "#febfb9";
            };
        };
        readonly icon: {
            readonly neutral: {
                readonly css: "--ds-alert-icon-neutral";
                readonly value: "#575b61";
            };
            readonly info: {
                readonly css: "--ds-alert-icon-info";
                readonly value: "#02628a";
            };
            readonly success: {
                readonly css: "--ds-alert-icon-success";
                readonly value: "#016e30";
            };
            readonly warning: {
                readonly css: "--ds-alert-icon-warning";
                readonly value: "#7b5100";
            };
            readonly danger: {
                readonly css: "--ds-alert-icon-danger";
                readonly value: "#a9131f";
            };
        };
        readonly title: {
            readonly foreground: {
                readonly css: "--ds-alert-title-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly body: {
            readonly foreground: {
                readonly css: "--ds-alert-body-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly close: {
            readonly foreground: {
                readonly css: "--ds-alert-close-foreground";
                readonly value: "#575b61";
            };
        };
    };
    readonly toast: {
        readonly background: {
            readonly css: "--ds-toast-background";
            readonly value: "#f9fafb";
        };
        readonly border: {
            readonly css: "--ds-toast-border";
            readonly value: "#e2e5e8";
        };
        readonly title: {
            readonly foreground: {
                readonly css: "--ds-toast-title-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly message: {
            readonly foreground: {
                readonly css: "--ds-toast-message-foreground";
                readonly value: "#575b61";
            };
        };
        readonly close: {
            readonly foreground: {
                readonly css: "--ds-toast-close-foreground";
                readonly value: "#575b61";
            };
        };
        readonly icon: {
            readonly neutral: {
                readonly css: "--ds-toast-icon-neutral";
                readonly value: "#575b61";
            };
            readonly info: {
                readonly css: "--ds-toast-icon-info";
                readonly value: "#02628a";
            };
            readonly success: {
                readonly css: "--ds-toast-icon-success";
                readonly value: "#016e30";
            };
            readonly warning: {
                readonly css: "--ds-toast-icon-warning";
                readonly value: "#7b5100";
            };
            readonly danger: {
                readonly css: "--ds-toast-icon-danger";
                readonly value: "#a9131f";
            };
        };
        readonly width: {
            readonly css: "--ds-toast-width";
            readonly value: 360;
        };
    };
    readonly card: {
        readonly background: {
            readonly css: "--ds-card-background";
            readonly value: "#f9fafb";
        };
        readonly border: {
            readonly css: "--ds-card-border";
            readonly value: "#e2e5e8";
        };
        readonly title: {
            readonly foreground: {
                readonly css: "--ds-card-title-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly description: {
            readonly foreground: {
                readonly css: "--ds-card-description-foreground";
                readonly value: "#575b61";
            };
        };
        readonly media: {
            readonly background: {
                readonly css: "--ds-card-media-background";
                readonly value: "#e2e5e8";
            };
        };
        readonly borderHover: {
            readonly css: "--ds-card-border-hover";
            readonly value: "#575b61";
        };
    };
    readonly dialog: {
        readonly background: {
            readonly css: "--ds-dialog-background";
            readonly value: "#f9fafb";
        };
        readonly border: {
            readonly css: "--ds-dialog-border";
            readonly value: "#e2e5e8";
        };
        readonly title: {
            readonly foreground: {
                readonly css: "--ds-dialog-title-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly body: {
            readonly foreground: {
                readonly css: "--ds-dialog-body-foreground";
                readonly value: "#575b61";
            };
        };
        readonly close: {
            readonly foreground: {
                readonly css: "--ds-dialog-close-foreground";
                readonly value: "#575b61";
            };
        };
        readonly divider: {
            readonly css: "--ds-dialog-divider";
            readonly value: "#e2e5e8";
        };
        readonly scrim: {
            readonly css: "--ds-dialog-scrim";
            readonly value: "#0000007a";
        };
        readonly width: {
            readonly sm: {
                readonly css: "--ds-dialog-width-sm";
                readonly value: 400;
            };
            readonly md: {
                readonly css: "--ds-dialog-width-md";
                readonly value: 560;
            };
            readonly lg: {
                readonly css: "--ds-dialog-width-lg";
                readonly value: 720;
            };
        };
    };
    readonly tooltip: {
        readonly background: {
            readonly css: "--ds-tooltip-background";
            readonly value: "#1e1f22";
        };
        readonly foreground: {
            readonly css: "--ds-tooltip-foreground";
            readonly value: "#f9fafb";
        };
        readonly maxWidth: {
            readonly css: "--ds-tooltip-max-width";
            readonly value: 240;
        };
        readonly offset: {
            readonly css: "--ds-tooltip-offset";
            readonly value: 8;
        };
    };
    readonly tabs: {
        readonly tab: {
            readonly foreground: {
                readonly default: {
                    readonly css: "--ds-tabs-tab-foreground-default";
                    readonly value: "#575b61";
                };
                readonly hover: {
                    readonly css: "--ds-tabs-tab-foreground-hover";
                    readonly value: "#2e3134";
                };
                readonly selected: {
                    readonly css: "--ds-tabs-tab-foreground-selected";
                    readonly value: "#0e0f11";
                };
                readonly disabled: {
                    readonly css: "--ds-tabs-tab-foreground-disabled";
                    readonly value: "#adb1b8";
                };
            };
        };
        readonly indicator: {
            readonly selected: {
                readonly css: "--ds-tabs-indicator-selected";
                readonly value: "#2171cc";
            };
            readonly hover: {
                readonly css: "--ds-tabs-indicator-hover";
                readonly value: "#c9ccd1";
            };
            readonly disabled: {
                readonly css: "--ds-tabs-indicator-disabled";
                readonly value: "#d4e6fe";
            };
            readonly thickness: {
                readonly css: "--ds-tabs-indicator-thickness";
                readonly value: 2;
            };
        };
        readonly list: {
            readonly border: {
                readonly css: "--ds-tabs-list-border";
                readonly value: "#e2e5e8";
            };
        };
        readonly pill: {
            readonly background: {
                readonly selected: {
                    readonly css: "--ds-tabs-pill-background-selected";
                    readonly value: "#2171cc";
                };
                readonly hover: {
                    readonly css: "--ds-tabs-pill-background-hover";
                    readonly value: "#0000000a";
                };
                readonly disabled: {
                    readonly css: "--ds-tabs-pill-background-disabled";
                    readonly value: "#d4e6fe";
                };
            };
            readonly foreground: {
                readonly selected: {
                    readonly css: "--ds-tabs-pill-foreground-selected";
                    readonly value: "#f9fafb";
                };
            };
        };
        readonly segmented: {
            readonly track: {
                readonly css: "--ds-tabs-segmented-track";
                readonly value: "#f0f2f3";
            };
            readonly background: {
                readonly selected: {
                    readonly css: "--ds-tabs-segmented-background-selected";
                    readonly value: "#f9fafb";
                };
                readonly hover: {
                    readonly css: "--ds-tabs-segmented-background-hover";
                    readonly value: "#0000000a";
                };
            };
            readonly border: {
                readonly selected: {
                    readonly css: "--ds-tabs-segmented-border-selected";
                    readonly value: "#6d7279";
                };
            };
        };
    };
    readonly avatar: {
        readonly background: {
            readonly css: "--ds-avatar-background";
            readonly value: "#e2e5e8";
        };
        readonly foreground: {
            readonly css: "--ds-avatar-foreground";
            readonly value: "#2e3134";
        };
        readonly border: {
            readonly css: "--ds-avatar-border";
            readonly value: "#0000001f";
        };
        readonly status: {
            readonly online: {
                readonly css: "--ds-avatar-status-online";
                readonly value: "#016e30";
            };
            readonly away: {
                readonly css: "--ds-avatar-status-away";
                readonly value: "#7b5100";
            };
            readonly busy: {
                readonly css: "--ds-avatar-status-busy";
                readonly value: "#a9131f";
            };
            readonly offline: {
                readonly css: "--ds-avatar-status-offline";
                readonly value: "#575b61";
            };
            readonly ring: {
                readonly css: "--ds-avatar-status-ring";
                readonly value: "#f9fafb";
            };
            readonly glyph: {
                readonly css: "--ds-avatar-status-glyph";
                readonly value: "#f9fafb";
            };
            readonly sizeXs: {
                readonly css: "--ds-avatar-status-size-xs";
                readonly value: 6;
            };
            readonly sizeSm: {
                readonly css: "--ds-avatar-status-size-sm";
                readonly value: 8;
            };
            readonly sizeMd: {
                readonly css: "--ds-avatar-status-size-md";
                readonly value: 12;
            };
            readonly sizeLg: {
                readonly css: "--ds-avatar-status-size-lg";
                readonly value: 16;
            };
        };
        readonly group: {
            readonly overlapXs: {
                readonly css: "--ds-avatar-group-overlap-xs";
                readonly value: 4;
            };
            readonly overlapSm: {
                readonly css: "--ds-avatar-group-overlap-sm";
                readonly value: 6;
            };
            readonly overlapMd: {
                readonly css: "--ds-avatar-group-overlap-md";
                readonly value: 8;
            };
            readonly overlapLg: {
                readonly css: "--ds-avatar-group-overlap-lg";
                readonly value: 10;
            };
            readonly ring: {
                readonly css: "--ds-avatar-group-ring";
                readonly value: "#f9fafb";
            };
        };
    };
    readonly link: {
        readonly foreground: {
            readonly default: {
                readonly css: "--ds-link-foreground-default";
                readonly value: "#115aa9";
            };
            readonly hover: {
                readonly css: "--ds-link-foreground-hover";
                readonly value: "#0a4483";
            };
        };
    };
    readonly accordion: {
        readonly header: {
            readonly foreground: {
                readonly default: {
                    readonly css: "--ds-accordion-header-foreground-default";
                    readonly value: "#0e0f11";
                };
                readonly disabled: {
                    readonly css: "--ds-accordion-header-foreground-disabled";
                    readonly value: "#adb1b8";
                };
            };
            readonly background: {
                readonly hover: {
                    readonly css: "--ds-accordion-header-background-hover";
                    readonly value: "#0000000a";
                };
            };
        };
        readonly chevron: {
            readonly foreground: {
                readonly default: {
                    readonly css: "--ds-accordion-chevron-foreground-default";
                    readonly value: "#575b61";
                };
                readonly disabled: {
                    readonly css: "--ds-accordion-chevron-foreground-disabled";
                    readonly value: "#adb1b8";
                };
            };
        };
        readonly panel: {
            readonly foreground: {
                readonly css: "--ds-accordion-panel-foreground";
                readonly value: "#2e3134";
            };
        };
        readonly divider: {
            readonly css: "--ds-accordion-divider";
            readonly value: "#e2e5e8";
        };
        readonly contained: {
            readonly background: {
                readonly css: "--ds-accordion-contained-background";
                readonly value: "#f9fafb";
            };
            readonly border: {
                readonly css: "--ds-accordion-contained-border";
                readonly value: "#e2e5e8";
            };
        };
    };
    readonly menu: {
        readonly background: {
            readonly css: "--ds-menu-background";
            readonly value: "#f9fafb";
        };
        readonly border: {
            readonly css: "--ds-menu-border";
            readonly value: "#e2e5e8";
        };
        readonly minWidth: {
            readonly css: "--ds-menu-min-width";
            readonly value: 240;
        };
        readonly padding: {
            readonly css: "--ds-menu-padding";
            readonly value: 4;
        };
        readonly gap: {
            readonly css: "--ds-menu-gap";
            readonly value: 2;
        };
        readonly radius: {
            readonly css: "--ds-menu-radius";
            readonly value: 12;
        };
        readonly item: {
            readonly height: {
                readonly md: {
                    readonly css: "--ds-menu-item-height-md";
                    readonly value: 32;
                };
                readonly sm: {
                    readonly css: "--ds-menu-item-height-sm";
                    readonly value: 24;
                };
            };
            readonly radius: {
                readonly css: "--ds-menu-item-radius";
                readonly value: 6;
            };
            readonly paddingX: {
                readonly css: "--ds-menu-item-padding-x";
                readonly value: 12;
            };
            readonly gap: {
                readonly css: "--ds-menu-item-gap";
                readonly value: 8;
            };
            readonly foreground: {
                readonly default: {
                    readonly css: "--ds-menu-item-foreground-default";
                    readonly value: "#2e3134";
                };
                readonly disabled: {
                    readonly css: "--ds-menu-item-foreground-disabled";
                    readonly value: "#adb1b8";
                };
                readonly danger: {
                    readonly css: "--ds-menu-item-foreground-danger";
                    readonly value: "#a9131f";
                };
            };
            readonly background: {
                readonly hover: {
                    readonly css: "--ds-menu-item-background-hover";
                    readonly value: "#0000000a";
                };
                readonly active: {
                    readonly css: "--ds-menu-item-background-active";
                    readonly value: "#00000014";
                };
            };
            readonly indicator: {
                readonly foreground: {
                    readonly css: "--ds-menu-item-indicator-foreground";
                    readonly value: "#2e3134";
                };
            };
            readonly shortcut: {
                readonly foreground: {
                    readonly css: "--ds-menu-item-shortcut-foreground";
                    readonly value: "#575b61";
                };
            };
        };
        readonly groupLabel: {
            readonly foreground: {
                readonly css: "--ds-menu-group-label-foreground";
                readonly value: "#6a6f76";
            };
        };
    };
    readonly divider: {
        readonly color: {
            readonly css: "--ds-divider-color";
            readonly value: "#0000001f";
        };
        readonly thickness: {
            readonly css: "--ds-divider-thickness";
            readonly value: 1;
        };
    };
    readonly listbox: {
        readonly background: {
            readonly css: "--ds-listbox-background";
            readonly value: "#f9fafb";
        };
        readonly border: {
            readonly css: "--ds-listbox-border";
            readonly value: "#e2e5e8";
        };
        readonly minWidth: {
            readonly css: "--ds-listbox-min-width";
            readonly value: 240;
        };
        readonly maxHeight: {
            readonly css: "--ds-listbox-max-height";
            readonly value: 360;
        };
        readonly padding: {
            readonly css: "--ds-listbox-padding";
            readonly value: 4;
        };
        readonly gap: {
            readonly css: "--ds-listbox-gap";
            readonly value: 2;
        };
        readonly radius: {
            readonly css: "--ds-listbox-radius";
            readonly value: 12;
        };
        readonly option: {
            readonly height: {
                readonly md: {
                    readonly css: "--ds-listbox-option-height-md";
                    readonly value: 32;
                };
                readonly sm: {
                    readonly css: "--ds-listbox-option-height-sm";
                    readonly value: 24;
                };
            };
            readonly radius: {
                readonly css: "--ds-listbox-option-radius";
                readonly value: 6;
            };
            readonly paddingX: {
                readonly css: "--ds-listbox-option-padding-x";
                readonly value: 12;
            };
            readonly gap: {
                readonly css: "--ds-listbox-option-gap";
                readonly value: 8;
            };
            readonly foreground: {
                readonly default: {
                    readonly css: "--ds-listbox-option-foreground-default";
                    readonly value: "#2e3134";
                };
                readonly disabled: {
                    readonly css: "--ds-listbox-option-foreground-disabled";
                    readonly value: "#adb1b8";
                };
            };
            readonly background: {
                readonly active: {
                    readonly css: "--ds-listbox-option-background-active";
                    readonly value: "#0000000a";
                };
            };
            readonly indicator: {
                readonly foreground: {
                    readonly css: "--ds-listbox-option-indicator-foreground";
                    readonly value: "#2e3134";
                };
            };
            readonly preview: {
                readonly width: {
                    readonly css: "--ds-listbox-option-preview-width";
                    readonly value: 36;
                };
                readonly height: {
                    readonly css: "--ds-listbox-option-preview-height";
                    readonly value: 12;
                };
            };
        };
        readonly groupLabel: {
            readonly foreground: {
                readonly css: "--ds-listbox-group-label-foreground";
                readonly value: "#6a6f76";
            };
        };
    };
    readonly combobox: {
        readonly preview: {
            readonly width: {
                readonly css: "--ds-combobox-preview-width";
                readonly value: 36;
            };
            readonly height: {
                readonly css: "--ds-combobox-preview-height";
                readonly value: 12;
            };
        };
    };
    readonly layout: {
        readonly gutter: {
            readonly css: "--ds-layout-gutter";
            readonly value: 32;
        };
        readonly container: {
            readonly max: {
                readonly css: "--ds-layout-container-max";
                readonly value: 1280;
            };
            readonly sm: {
                readonly css: "--ds-layout-container-sm";
                readonly value: 320;
            };
            readonly md: {
                readonly css: "--ds-layout-container-md";
                readonly value: 480;
            };
            readonly lg: {
                readonly css: "--ds-layout-container-lg";
                readonly value: 720;
            };
        };
        readonly column: {
            readonly css: "--ds-layout-column";
            readonly value: 12;
        };
        readonly breakpoint: {
            readonly tablet: {
                readonly css: "--ds-layout-breakpoint-tablet";
                readonly value: 768;
            };
            readonly desktop: {
                readonly css: "--ds-layout-breakpoint-desktop";
                readonly value: 1280;
            };
            readonly mobile: {
                readonly css: "--ds-layout-breakpoint-mobile";
                readonly value: 0;
            };
        };
    };
    readonly duration: {
        readonly instant: {
            readonly css: "--ds-duration-instant";
            readonly value: "0ms";
        };
        readonly fast: {
            readonly css: "--ds-duration-fast";
            readonly value: "120ms";
        };
        readonly base: {
            readonly css: "--ds-duration-base";
            readonly value: "200ms";
        };
        readonly slow: {
            readonly css: "--ds-duration-slow";
            readonly value: "320ms";
        };
        readonly deliberate: {
            readonly css: "--ds-duration-deliberate";
            readonly value: "480ms";
        };
        readonly stagger: {
            readonly css: "--ds-duration-stagger";
            readonly value: "30ms";
        };
        readonly loop: {
            readonly css: "--ds-duration-loop";
            readonly value: "1000ms";
        };
    };
    readonly easing: {
        readonly standard: {
            readonly css: "--ds-easing-standard";
            readonly value: "cubic-bezier(0.2, 0, 0, 1)";
        };
        readonly enter: {
            readonly css: "--ds-easing-enter";
            readonly value: "cubic-bezier(0, 0, 0, 1)";
        };
        readonly exit: {
            readonly css: "--ds-easing-exit";
            readonly value: "cubic-bezier(0.3, 0, 1, 1)";
        };
        readonly emphasis: {
            readonly css: "--ds-easing-emphasis";
            readonly value: "cubic-bezier(0.2, 0, 0, 1.2)";
        };
        readonly linear: {
            readonly css: "--ds-easing-linear";
            readonly value: "cubic-bezier(0, 0, 1, 1)";
        };
    };
    readonly spring: {
        readonly gentle: {
            readonly duration: {
                readonly css: "--ds-spring-gentle-duration";
                readonly value: "350ms";
            };
            readonly easing: {
                readonly css: "--ds-spring-gentle-easing";
                readonly value: "linear(0, 0.2687, 0.6541, 0.9001, 1.0044, 1.0283, 1.0218, 1.0107, 1.0033, 1, 0.9992, 1)";
            };
        };
        readonly snappy: {
            readonly duration: {
                readonly css: "--ds-spring-snappy-duration";
                readonly value: "200ms";
            };
            readonly easing: {
                readonly css: "--ds-spring-snappy-easing";
                readonly value: "linear(0, 0.7556, 1.1085, 1.0291, 0.9883, 0.9965, 1)";
            };
        };
    };
};
/** Spring pairs for the @kindling-ds/motion presets: Motion's spring({ duration, bounce }) form, plus the CSS names of the compiled linear() easing (P3-motion F1–F2). */
export declare const springs: {
    readonly gentle: {
        readonly bounce: 0.25;
        readonly duration: 320;
        readonly preset: "GENTLE";
        readonly css: {
            readonly duration: "--ds-spring-gentle-duration";
            readonly easing: "--ds-spring-gentle-easing";
        };
    };
    readonly snappy: {
        readonly bounce: 0.423;
        readonly duration: 200;
        readonly preset: "QUICK";
        readonly css: {
            readonly duration: "--ds-spring-snappy-duration";
            readonly easing: "--ds-spring-snappy-easing";
        };
    };
};
/** cssVar('color.action.primary.default') → 'var(--ds-color-action-primary-default)'; a fallback can be passed for unitless sizes. */
export declare function cssVar(path: string, fallback?: string | number): string;
/** px('size.component.md', 40) → 'calc(var(--ds-size-component-md, 40) * 1px)' — size tokens are unitless (05 F26). */
export declare function px(path: string, fallback?: number): string;
