import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type TagProps = HTMLAttributes<HTMLSpanElement>;

/** Outlined label on job cards (job type, level, skill). */
export function Tag({ className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-navy-900/15 px-2.5 py-1 text-micro whitespace-nowrap text-fg",
        className,
      )}
      {...props}
    />
  );
}
