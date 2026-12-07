import type { SVGAttributes } from "react";
import { cn } from "@/lib/cn";

export interface XMarkProps extends Omit<SVGAttributes<SVGSVGElement>, "children"> {
  /** Accessible name. Omit for decoration: the mark is then hidden. */
  title?: string;
}

/** The X from the HireXpace logo. Colour it with `text-*`, size it with `size-*`. */
export function XMark({ title, className, ...props }: XMarkProps) {
  return (
    <svg
      viewBox="0 0 463 530"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      {title && <title>{title}</title>}
      <path d="M0 0h122l115 178L341 0h119L295 267l168 263H341L226 352 122 530H3l166-266Z" />
    </svg>
  );
}
