import type { ElementType } from "react";
import type { RecruiterStep } from "@/types/job";
import { cn } from "@/lib/cn";

export interface StepCardProps {
  step: RecruiterStep;
  number: number;
  /** Element to render. Defaults to `li` (StepCards are list items). */
  as?: ElementType;
  className?: string;
}

/** Numbered step on navy. */
export function StepCard({ step, number, as: Component = "li", className }: StepCardProps) {
  return (
    <Component className={cn("rounded-2xl border border-inverse-line bg-inverse-raised p-5", className)}>
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-full bg-primary text-label font-medium text-primary-fg"
      >
        {number}
      </span>
      <h3 className="mt-4.5 mb-1.5 text-body font-medium">{step.title}</h3>
      <p className="text-caption text-inverse-muted">{step.description}</p>
    </Component>
  );
}
