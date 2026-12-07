import Link from "next/link";
import { Container } from "@/components/ui";
import { footer, footerNavLabel } from "@/data/home";
import { cn } from "@/lib/cn";

export interface SiteFooterProps {
  className?: string;
}

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer className={cn("border-t border-line bg-surface", className)}>
      <Container className="flex flex-col gap-3 py-7 text-caption text-fg-muted md:flex-row md:items-center md:justify-between">
        <p>{footer.copyright}</p>
        <nav aria-label={footerNavLabel}>
          <ul className="flex flex-wrap items-center gap-x-1.5">
            {footer.links.map((link, index) => (
              <li key={link.href} className="flex items-center gap-1.5">
                {index > 0 && <span aria-hidden>·</span>}
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-sm text-fg-secondary hover:text-fg lg:min-h-0"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
