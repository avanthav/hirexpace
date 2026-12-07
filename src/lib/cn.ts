import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Custom text sizes from globals.css (@theme --text-*).
 * tailwind-merge must know them, otherwise it treats `text-caption` as a
 * colour and drops it when merged with `text-fg-muted`.
 * Keep this list in sync with the --text-* tokens.
 */
const FONT_SIZES = [
  "display",
  "display-sm",
  "h1",
  "h2",
  "h3",
  "stat",
  "lead",
  "body",
  "body-sm",
  "label",
  "caption",
  "micro",
] as const;

const RADII = ["sm", "md", "lg", "xl", "2xl", "3xl", "card", "stack"] as const;
const SHADOWS = ["xs", "search", "card-hover", "stack", "overlay"] as const;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [...FONT_SIZES] }],
      rounded: [{ rounded: [...RADII] }],
      shadow: [{ shadow: [...SHADOWS] }],
    },
  },
});

/**
 * Merge Tailwind classes safely. Later classes win over earlier ones,
 * so a component's `className` prop can override its defaults.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
