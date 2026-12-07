import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { MonogramTone } from "@/types/job";
import { cn } from "@/lib/cn";

const TONES = {
  teal: "bg-teal-600 text-navy-900",
  "teal-soft": "bg-teal-100 text-teal-800",
  navy: "bg-navy-900 text-white",
  "navy-mint": "bg-navy-900 text-mint",
  mint: "bg-mint text-navy-900",
  outline: "border border-line bg-surface text-fg",
} satisfies Record<MonogramTone, string>;

export const monogramVariants = cva(
  "inline-flex shrink-0 items-center justify-center font-medium select-none",
  {
    variants: {
      tone: TONES,
      size: {
        sm: "size-8 text-micro",
        md: "size-12 text-label",
        lg: "size-14 text-body",
      },
      shape: {
        square: "rounded-lg",
        circle: "rounded-full",
      },
    },
    defaultVariants: { tone: "teal", size: "md", shape: "square" },
  },
);

export interface MonogramProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children">,
    VariantProps<typeof monogramVariants> {
  initials: string;
  /**
   * Accessible name, e.g. the company name. Omit when the name is already
   * shown next to the monogram: it is then hidden from assistive tech.
   */
  label?: string;
}

/** Company initials badge. */
export function Monogram({ initials, label, tone, size, shape, className, ...props }: MonogramProps) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <span {...a11y} {...props} className={cn(monogramVariants({ tone, size, shape }), className)}>
      {initials}
    </span>
  );
}
