export declare const KUMO_CONSOLE_LOGO_VARIANTS: {
    readonly variant: {
        readonly glyph: {
            readonly description: "Cloud glyph only (logomark)";
        };
        readonly full: {
            readonly description: "Full logo with cloud glyph and wordmark stacked";
        };
    };
    readonly color: {
        readonly color: {
            readonly description: "Brand colors (orange/yellow gradient cloud, dark gray text)";
        };
        readonly black: {
            readonly description: "Solid black logo";
        };
        readonly white: {
            readonly description: "Solid white logo (for dark backgrounds)";
        };
    };
};
export declare const KUMO_CONSOLE_LOGO_DEFAULT_VARIANTS: {
    readonly variant: "full";
    readonly color: "color";
};
export type ConsoleLogoVariant = keyof typeof KUMO_CONSOLE_LOGO_VARIANTS.variant;
export type ConsoleLogoColor = keyof typeof KUMO_CONSOLE_LOGO_VARIANTS.color;
export interface ConsoleLogoProps extends React.SVGAttributes<SVGSVGElement> {
    /**
     * Logo variant
     * - `glyph`: Cloud icon only
     * - `full`: Cloud icon with "CONSOLE" wordmark below
     * @default "full"
     */
    variant?: ConsoleLogoVariant;
    /**
     * Color scheme
     * - `color`: Brand colors (orange/yellow cloud, dark gray wordmark)
     * - `black`: Solid black
     * - `white`: Solid white (for dark backgrounds)
     * @default "color"
     */
    color?: ConsoleLogoColor;
}
/**
 * Console logo component.
 *
 * @example Glyph only (cloud icon)
 * ```tsx
 * <ConsoleLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <ConsoleLogo variant="full" className="w-40" />
 * ```
 *
 * @example White logo for dark backgrounds
 * ```tsx
 * <ConsoleLogo color="white" className="w-32" />
 * ```
 *
 * @example Black logo
 * ```tsx
 * <ConsoleLogo color="black" className="w-32" />
 * ```
 */
export declare const ConsoleLogo: import("react").ForwardRefExoticComponent<ConsoleLogoProps & import("react").RefAttributes<SVGSVGElement>>;
export interface PoweredByConsoleProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    /**
     * Color scheme for the logo and text
     * @default "color"
     */
    color?: ConsoleLogoColor;
}
/**
 * "Powered by Console" badge component.
 *
 * Renders a link to console.com with the Console glyph and "Powered by Console" text.
 *
 * @example Basic usage
 * ```tsx
 * <PoweredByConsole />
 * ```
 *
 * @example White variant for dark backgrounds
 * ```tsx
 * <PoweredByConsole color="white" />
 * ```
 *
 * @example Custom link
 * ```tsx
 * <PoweredByConsole href="https://github.com/skygenesisenterprise/console" />
 * ```
 */
export declare const PoweredByConsole: import("react").ForwardRefExoticComponent<PoweredByConsoleProps & import("react").RefAttributes<HTMLAnchorElement>>;
export type ConsoleLogoSvgVariant = "glyph" | "full";
export type ConsoleLogoSvgColor = "color" | "black" | "white";
export interface GenerateConsoleLogoSvgOptions {
    /**
     * Logo variant
     * - `glyph`: Cloud icon only
     * - `full`: Cloud icon with "CONSOLE" wordmark
     * @default "full"
     */
    variant?: ConsoleLogoSvgVariant;
    /**
     * Color scheme
     * - `color`: Brand colors (orange/yellow cloud, dark gray wordmark)
     * - `black`: Solid black
     * - `white`: Solid white
     * @default "color"
     */
    color?: ConsoleLogoSvgColor;
}
/**
 * Generates SVG markup string for the Console logo.
 *
 * Useful for copying to clipboard or embedding in non-React contexts.
 *
 * @example Copy glyph SVG to clipboard
 * ```tsx
 * const svg = generateConsoleLogoSvg({ variant: "glyph" });
 * await navigator.clipboard.writeText(svg);
 * ```
 *
 * @example Generate full logo in black
 * ```tsx
 * const svg = generateConsoleLogoSvg({ variant: "full", color: "black" });
 * ```
 */
export declare function generateConsoleLogoSvg(options?: GenerateConsoleLogoSvgOptions): string;
