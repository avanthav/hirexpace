import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const pillVariants = cva("inline-flex items-center gap-2 rounded-full whitespace-nowrap", {
  variants: {
    tone: {
      /** Eyebrow on navy surfaces. */
      "eyebrow-dark": "border border-teal-900 bg-teal-950 px-3 py-1.5 text-caption text-mint",
      /** Small count next to a heading. */
      count: "border border-line-strong bg-surface px-2.5 py-0.5 text-caption text-fg tabular",
      /** Muted state label. */
      status: "bg-success-50 px-2.5 py-1 text-micro font-medium text-success-700",
      /** White pill on tinted panels (job card date). */
      surface: "bg-surface px-2.5 py-1.5 text-micro font-medium text-fg",
    },
  },
  defaultVariants: { tone: "count" },
});

export type PillTone = NonNullable<VariantProps<typeof pillVariants>["tone"]>;

export interface PillProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof pillVariants> {
  /** Show a small leading dot in the current text colour. */
  dot?: boolean;
}

export function Pill({ tone, dot = false, className, children, ...props }: PillProps) {
  return (
    <span className={cn(pillVariants({ tone }), className)} {...props}>
      {dot && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" />}
      {children}
    </span>
  );
}
