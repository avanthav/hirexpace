"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/cn";

const dialogVariants = cva(
  "m-0 size-full max-h-none max-w-none bg-transparent p-0 open:flex backdrop:bg-navy-950/60",
  {
    variants: {
      side: {
        right: "justify-end",
        bottom: "flex-col justify-end pt-12",
      },
    },
  },
);

const panelVariants = cva("flex flex-col overflow-hidden motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-enter", {
  variants: {
    side: {
      right: "h-full w-full max-w-sm motion-safe:starting:translate-x-full",
      bottom: "max-h-full w-full rounded-t-3xl motion-safe:starting:translate-y-full",
    },
  },
});

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Edge the sheet slides in from. */
  side?: "right" | "bottom";
  /** Accessible name. Use `labelledBy` instead when a visible title exists. */
  label?: string;
  labelledBy?: string;
  /** Classes for the sliding panel (background, padding…). */
  className?: string;
  children: ReactNode;
}

/**
 * Modal sheet on the native `<dialog>`: the rest of the page is inert while it
 * is open (focus stays inside), Escape closes it and focus returns to the
 * trigger. Adds backdrop-click close and page scroll lock.
 */
export function Sheet({ open, onOpenChange, side = "right", label, labelledBy, className, children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("overflow-hidden");
    return () => root.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        // A click on the dialog element itself is a click on the backdrop area.
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
      className={dialogVariants({ side })}
    >
      <div className={cn(panelVariants({ side }), className)}>{children}</div>
    </dialog>
  );
}
