import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Key order matters: `variant` comes after `size` and `shape` so that the
 * `link` variant's `h-auto px-0 rounded-none` win when classes are merged.
 */
export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap select-none",
    "transition-colors duration-150 ease-standard motion-reduce:transition-none",
    "max-lg:touch-target",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-3.5 text-label",
        md: "h-10 px-4.5 text-body-sm",
        lg: "h-12 px-6 text-body",
      },
      shape: {
        pill: "rounded-full",
        rounded: "rounded-xl",
      },
      variant: {
        primary: "bg-primary text-primary-fg hover:bg-primary-hover",
        secondary: "bg-inverse text-inverse-fg hover:bg-navy-800",
        "outline-inverse":
          "border border-gray-700 text-inverse-fg hover:border-inverse-muted",
        outline: "border border-line bg-surface text-fg hover:border-line-strong hover:bg-subtle",
        ghost: "text-fg hover:bg-subtle",
        link: "h-auto rounded-none px-0 text-link underline-offset-4 hover:underline",
      },
    },
    defaultVariants: { size: "md", shape: "pill", variant: "primary" },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;
export type ButtonShape = NonNullable<VariantProps<typeof buttonVariants>["shape"]>;

interface ButtonOwnProps extends VariantProps<typeof buttonVariants> {
  /** Decorative icon before the label. */
  leftIcon?: LucideIcon;
  /** Decorative icon after the label. */
  rightIcon?: LucideIcon;
  className?: string;
  children?: ReactNode;
}

/** Renders a `<button>`. */
export interface ButtonAsButtonProps
  extends ButtonOwnProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> {
  href?: undefined;
}

/** Renders a `next/link` when `href` is given. */
export interface ButtonAsLinkProps
  extends ButtonOwnProps,
    Omit<ComponentProps<typeof Link>, keyof ButtonOwnProps | "href"> {
  href: string;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function isLinkProps(props: ButtonProps): props is ButtonAsLinkProps {
  return props.href !== undefined;
}

function ButtonContent({ leftIcon: Left, rightIcon: Right, size, children }: ButtonOwnProps) {
  const iconClass = size === "sm" ? "size-4" : "size-5";
  return (
    <>
      {Left && <Left aria-hidden className={iconClass} strokeWidth={1.8} />}
      {children}
      {Right && <Right aria-hidden className={iconClass} strokeWidth={1.8} />}
    </>
  );
}

export function Button(props: ButtonProps) {
  if (isLinkProps(props)) {
    const { variant, size, shape, leftIcon, rightIcon, className, children, ...linkProps } = props;
    return (
      <Link {...linkProps} className={cn(buttonVariants({ variant, size, shape }), className)}>
        <ButtonContent leftIcon={leftIcon} rightIcon={rightIcon} size={size}>
          {children}
        </ButtonContent>
      </Link>
    );
  }

  const { variant, size, shape, leftIcon, rightIcon, className, children, ...buttonProps } = props;
  return (
    <button
      type="button"
      {...buttonProps}
      className={cn(buttonVariants({ variant, size, shape }), className)}
    >
      <ButtonContent leftIcon={leftIcon} rightIcon={rightIcon} size={size}>
        {children}
      </ButtonContent>
    </button>
  );
}
