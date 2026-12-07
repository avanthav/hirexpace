import { Button, XMark } from "@/components/ui";
import { recruiterPromo } from "@/data/home";
import { cn } from "@/lib/cn";

export interface RecruiterPromoCardProps {
  className?: string;
}

/** Navy promo at the top of the sidebar. Hidden below `lg`. */
export function RecruiterPromoCard({ className }: RecruiterPromoCardProps) {
  return (
    <section
      className={cn(
        "relative hidden overflow-hidden rounded-2xl bg-inverse p-6 text-inverse-fg lg:block",
        className,
      )}
    >
      <XMark className="absolute -top-5 -right-7.5 size-37.5 text-mint opacity-15" />
      <h2 className="relative text-h3">{recruiterPromo.title}</h2>
      <p className="relative mt-2.5 mb-5 text-label text-inverse-muted">
        {recruiterPromo.description}
      </p>
      <Button href={recruiterPromo.cta.href} className="relative text-label">
        {recruiterPromo.cta.label}
      </Button>
    </section>
  );
}
