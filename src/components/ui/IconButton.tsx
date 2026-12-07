import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { buttonVariants, type ButtonShape, type ButtonSize, type ButtonVariant } from "./Button";

const SQUARE: Record<ButtonSize, string> = {
  sm: "size-8 px-0",
  md: "size-10 px-0",
  lg: "size-12 px-0",
};

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label" | "aria-pressed"> {
  icon: LucideIcon;
  /** Accessible name. Required because there is no visible text. */
  label: string;
  variant?: Exclude<ButtonVariant, "link">;
  size?: ButtonSize;
  shape?: ButtonShape;
  /** Set for toggle buttons; renders `aria-pressed`. */
  pressed?: boolean;
  iconClassName?: string;
}

/** Square icon-only button. Hit area grows to 44px below `lg`. */
export function IconButton({
  icon: Icon,
  label,
  variant = "ghost",
  size = "md",
  shape = "pill",
  pressed,
  className,
  iconClassName,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      {...props}
      className={cn(buttonVariants({ variant, size, shape }), SQUARE[size], className)}
    >
      <Icon
        aria-hidden
        strokeWidth={1.8}
        className={cn(size === "sm" ? "size-4" : "size-5", iconClassName)}
      />
    </button>
  );
}
