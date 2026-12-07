import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { getPageItems } from "@/lib/pagination";
import { cn } from "@/lib/cn";

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  current: number;
  total: number;
  /** Link mode: each page is a link. */
  hrefFor?: (page: number) => string;
  /** Button mode: pages are buttons and this is called instead of navigating. */
  onPageChange?: (page: number) => void;
  /** Landmark label. Defaults to "Pagination". */
  label?: string;
  /** Accessible names of the arrow buttons. */
  previousLabel?: string;
  nextLabel?: string;
}

/** Shared box for page numbers and arrows: 36px square, 44px hit area below `lg`. */
const BOX =
  "relative inline-flex size-9 shrink-0 items-center justify-center rounded-lg border text-label tabular max-lg:touch-target";
const BOX_IDLE =
  "border-line bg-surface text-fg transition-colors duration-150 ease-standard hover:border-line-strong hover:bg-subtle motion-reduce:transition-none";

interface PageTargetProps {
  page: number;
  hrefFor?: (page: number) => string;
  onPageChange?: (page: number) => void;
  className: string;
  children: ReactNode;
  "aria-label": string;
  "aria-current"?: "page";
}

/** A link when `hrefFor` is given, otherwise a button calling `onPageChange`. */
function PageTarget({ page, hrefFor, onPageChange, children, ...rest }: PageTargetProps) {
  if (hrefFor) {
    return (
      <Link href={hrefFor(page)} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => onPageChange?.(page)} {...rest}>
      {children}
    </button>
  );
}

interface ArrowProps {
  icon: LucideIcon;
  label: string;
  /** Target page, or undefined when there is none (renders disabled). */
  page?: number;
  hrefFor?: (page: number) => string;
  onPageChange?: (page: number) => void;
}

/** Previous/next arrow. Without a target page it renders disabled. */
function Arrow({ icon: Icon, label, page, hrefFor, onPageChange }: ArrowProps) {
  const icon = <Icon aria-hidden strokeWidth={1.8} className="size-4" />;
  if (page === undefined) {
    return (
      <span aria-disabled="true" aria-label={label} role="link" className={cn(BOX, "border-line text-fg-muted opacity-50")}>
        {icon}
      </span>
    );
  }
  return (
    <PageTarget page={page} hrefFor={hrefFor} onPageChange={onPageChange} aria-label={label} className={cn(BOX, BOX_IDLE)}>
      {icon}
    </PageTarget>
  );
}

/** Full-width bar: "Showing page X of Y" on the left, arrows and page numbers on the right. */
export function Pagination({
  current,
  total,
  hrefFor,
  onPageChange,
  label = "Pagination",
  previousLabel = "Previous page",
  nextLabel = "Next page",
  className,
  ...props
}: PaginationProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-4 py-2.5 sm:px-6",
        className,
      )}
      {...props}
    >
      <p className="text-label text-fg-secondary">
        Showing page <span className="font-medium text-fg tabular">{current}</span> of{" "}
        <span className="font-medium text-fg tabular">{total}</span>
      </p>

      <ul className="flex items-center gap-2">
        <li>
          <Arrow icon={ChevronLeft} label={previousLabel} page={current > 1 ? current - 1 : undefined} hrefFor={hrefFor} onPageChange={onPageChange} />
        </li>
        {/* Page numbers don't fit below 480px: the arrows and the summary remain. */}
        {getPageItems(current, total).map((item, index) =>
          item === "ellipsis" ? (
            <li key={`ellipsis-${index}`} aria-hidden className={cn(BOX, "hidden border-transparent text-fg-muted sm:inline-flex")}>
              …
            </li>
          ) : (
            <li key={item} className="hidden sm:block">
              <PageTarget
                page={item}
                hrefFor={hrefFor}
                onPageChange={onPageChange}
                aria-current={item === current ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={cn(
                  BOX,
                  item === current ? "border-inverse bg-inverse font-medium text-inverse-fg" : BOX_IDLE,
                )}
              >
                {item}
              </PageTarget>
            </li>
          ),
        )}
        <li>
          <Arrow icon={ChevronRight} label={nextLabel} page={current < total ? current + 1 : undefined} hrefFor={hrefFor} onPageChange={onPageChange} />
        </li>
      </ul>
    </nav>
  );
}
