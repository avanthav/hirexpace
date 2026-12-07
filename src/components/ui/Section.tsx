import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to `section`. */
  as?: ElementType;
}

/** Vertical rhythm wrapper for page sections. */
export function Section({ as: Component = "section", className, ...props }: SectionProps) {
  return <Component className={cn("py-10 lg:py-14", className)} {...props} />;
}
