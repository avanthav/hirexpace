import Link from "next/link";
import { cva } from "class-variance-authority";
import type { NavLink } from "@/types/job";
import { cn } from "@/lib/cn";

const navLinkVariants = cva(
  "relative inline-flex items-center rounded-md transition-colors duration-150 ease-standard motion-reduce:transition-none",
  {
    variants: {
      variant: {
        /** Horizontal header bar (lg+). */
        bar: "h-10 px-3.5 text-body-sm",
        /** Stacked in the mobile sheet. */
        sheet: "h-12 w-full px-3 text-body",
      },
      active: {
        true: "bg-navy-800 text-inverse-fg",
        false: "text-inverse-muted hover:text-inverse-fg",
      },
    },
    defaultVariants: { variant: "bar", active: false },
  },
);

export interface SiteNavLinkProps {
  link: NavLink;
  variant?: "bar" | "sheet";
  onClick?: () => void;
  className?: string;
}

/** Main navigation link on navy. */
export function SiteNavLink({ link, variant, onClick, className }: SiteNavLinkProps) {
  return (
    <Link
      href={link.href}
      aria-current={link.active ? "page" : undefined}
      onClick={onClick}
      className={cn(navLinkVariants({ variant, active: Boolean(link.active) }), className)}
    >
      {link.label}
    </Link>
  );
}
