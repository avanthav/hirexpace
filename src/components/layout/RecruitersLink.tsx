import Link from "next/link";
import { Building2 } from "lucide-react";
import type { NavLink } from "@/types/job";
import { cn } from "@/lib/cn";

export interface RecruitersLinkProps {
  link: NavLink;
  onClick?: () => void;
  className?: string;
}

/** "For recruiters" text link with a building icon, on navy. */
export function RecruitersLink({ link, onClick, className }: RecruitersLinkProps) {
  return (
    <Link
      href={link.href}
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-md text-body-sm text-inverse-muted transition-colors duration-150 ease-standard hover:text-inverse-fg motion-reduce:transition-none max-lg:touch-target",
        className,
      )}
    >
      <Building2 aria-hidden strokeWidth={1.8} className="size-4.5" />
      {link.label}
    </Link>
  );
}
