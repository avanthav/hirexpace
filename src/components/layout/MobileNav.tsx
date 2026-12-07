"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, IconButton, Logo, Sheet } from "@/components/ui";
import type { NavLink } from "@/types/job";
import { cn } from "@/lib/cn";
import { RecruitersLink } from "./RecruitersLink";
import { SiteNavLink } from "./SiteNavLink";

export interface MobileNavProps {
  links: NavLink[];
  recruiters: NavLink;
  login: NavLink;
  signup: NavLink;
  copy: { navLabel: string; openMenu: string; closeMenu: string; menuTitle: string };
  className?: string;
}

/** Menu button + right-hand navy sheet. Used below `lg`. */
export function MobileNav({ links, recruiters, login, signup, copy, className }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className={cn(className)}>
      <IconButton
        icon={Menu}
        label={copy.openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="-mr-2 text-inverse-fg hover:bg-inverse-raised"
      />
      <Sheet open={open} onOpenChange={setOpen} side="right" label={copy.menuTitle} className="bg-inverse text-inverse-fg">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-inverse-line px-4">
          <Logo className="h-6" />
          <IconButton
            icon={X}
            label={copy.closeMenu}
            onClick={close}
            className="-mr-2 text-inverse-fg hover:bg-inverse-raised"
          />
        </div>
        <nav aria-label={copy.navLabel} className="flex-1 overflow-y-auto p-4">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <SiteNavLink link={link} variant="sheet" onClick={close} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 flex-col gap-3 border-t border-inverse-line p-4">
          <RecruitersLink link={recruiters} onClick={close} className="h-11 px-3" />
          <Button href={login.href} variant="outline-inverse" size="lg" onClick={close} className="w-full">
            {login.label}
          </Button>
          <Button href={signup.href} size="lg" onClick={close} className="w-full">
            {signup.label}
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
