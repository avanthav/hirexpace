import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to `div`. */
  as?: ElementType;
}

/** Centres content (locked to 390px below `md`) at the page width with the responsive page gutter. */
export function Container({ as: Component = "div", className, ...props }: ContainerProps) {
  return <Component className={cn("mx-auto w-full max-w-mobile page-gutter md:max-w-page", className)} {...props} />;
}
