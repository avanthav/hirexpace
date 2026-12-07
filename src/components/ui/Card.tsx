import type { ElementType, HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const cardVariants = cva("rounded-card border border-line bg-surface p-2", {
  variants: {
    interactive: {
      true: [
        "transition duration-200 ease-standard motion-reduce:transition-none",
        "hover:border-primary hover:shadow-card-hover focus-within:border-primary",
      ],
      false: "",
    },
  },
  defaultVariants: { interactive: false },
});

export interface CardProps extends HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  /** Element to render. Defaults to `div`. */
  as?: ElementType;
}

export function Card({ as: Component = "div", interactive, className, ...props }: CardProps) {
  return <Component className={cn(cardVariants({ interactive }), className)} {...props} />;
}
