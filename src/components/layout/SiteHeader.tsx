import Link from "next/link";
import { Button, Container, Logo } from "@/components/ui";
import { header, navLinks } from "@/data/home";
import { cn } from "@/lib/cn";
import { MobileNav } from "./MobileNav";
import { RecruitersLink } from "./RecruitersLink";
import { SiteNavLink } from "./SiteNavLink";

export interface SiteHeaderProps {
  className?: string;
}

/** Navy top bar. It sits directly above the navy Hero, so the two read as one block. */
export function SiteHeader({ className }: SiteHeaderProps) {
  return (
    <header className={cn("bg-inverse text-inverse-fg", className)}>
      <a
        href="#main"
        className="sr-only rounded-md bg-surface px-4 py-2 text-label font-medium text-fg focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        {header.skipLink}
      </a>
      <Container>
        <div className="flex h-16 items-center border-b border-inverse-line lg:h-21">
          <Link href="/" aria-label={header.homeLabel} className="shrink-0 rounded-md">
            <Logo preload className="h-6 lg:h-7.5" />
          </Link>

          <nav aria-label={header.navLabel} className="ml-8 hidden lg:block xl:ml-14">
            <ul className="flex items-center gap-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <SiteNavLink link={link} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <RecruitersLink link={header.recruiters} className="mr-2 hidden xl:inline-flex" />
            <Button href={header.login.href} variant="outline-inverse">
              {header.login.label}
            </Button>
            <Button href={header.signup.href}>{header.signup.label}</Button>
          </div>

          <MobileNav
            links={navLinks}
            recruiters={header.recruiters}
            login={header.login}
            signup={header.signup}
            copy={header}
            className="ml-auto lg:hidden"
          />
        </div>
      </Container>
    </header>
  );
}
