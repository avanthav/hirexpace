"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ListboxOption {
  value: string;
  label: string;
}

export interface ListboxProps {
  options: readonly ListboxOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** id of the visible label. Give the label `htmlFor={id}` so clicking it opens the list. */
  labelId: string;
  /** id for the trigger button. */
  id?: string;
  /** Shown, muted, when `value` matches no option. */
  placeholder?: string;
  /** Overrides the trigger text (e.g. "2 types"). */
  displayValue?: string;
  /** Adds a hidden input so the value is sent with a form. */
  name?: string;
  /** Which edge of the trigger the menu lines up with. */
  align?: "start" | "end";
  className?: string;
  triggerClassName?: string;
}

/**
 * Custom select: a button that opens an animated listbox.
 * Keyboard: arrows, Home/End, type-ahead, Enter/Space to pick, Escape or Tab to close.
 */
export function Listbox({
  options,
  value,
  onValueChange,
  labelId,
  id,
  placeholder,
  displayValue,
  name,
  align = "start",
  className,
  triggerClassName,
}: ListboxProps) {
  const autoId = useId();
  const triggerId = id ?? `${autoId}-trigger`;
  const listId = `${autoId}-list`;
  const optionId = (index: number) => `${autoId}-option-${index}`;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];
  const showPlaceholder = !displayValue && !selected;

  const openList = (startAt: "selected" | "last" = "selected") => {
    setActive(selectedIndex >= 0 ? selectedIndex : startAt === "last" ? options.length - 1 : 0);
    setOpen(true);
  };

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option) onValueChange(option.value);
    close(true);
  };

  // Move focus into the list on open so screen readers follow the active option.
  useEffect(() => {
    if (open) listRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (open)
      document.getElementById(`${autoId}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, autoId]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openList(event.key === "ArrowUp" ? "last" : "selected");
    }
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        event.preventDefault();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(active);
        break;
      case "Escape":
        event.preventDefault();
        close(true);
        break;
      case "Tab":
        close(false);
        break;
      default:
        if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          const key = event.key.toLowerCase();
          const order = [...options.keys()].map((i) => (active + 1 + i) % options.length);
          const match = order.find((i) => options[i].label.toLowerCase().startsWith(key));
          if (match !== undefined) setActive(match);
        }
    }
  };

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${triggerId}`}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onTriggerKeyDown}
        className={cn("flex w-full cursor-pointer items-center gap-2 text-left", triggerClassName)}
      >
        <span
          className={cn("min-w-0 flex-1 truncate", showPlaceholder && "font-normal text-fg-muted")}
        >
          {displayValue ?? selected?.label ?? placeholder}
        </span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.8}
          className={cn(
            "size-4 shrink-0 text-fg-muted transition-transform duration-200 ease-standard motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={labelId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onKeyDown={onListKeyDown}
        onBlur={(event) => {
          if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) close(false);
        }}
        className={cn(
          "absolute top-full z-30 mt-2 max-h-72 w-max min-w-full overflow-y-auto rounded-xl border border-line bg-surface p-1 text-fg shadow-overlay outline-none",
          "origin-top transition-all motion-reduce:transition-none",
          align === "end" ? "right-0" : "left-0",
          open
            ? "visible translate-y-0 scale-100 opacity-100 duration-200 ease-enter"
            : "pointer-events-none invisible -translate-y-1 scale-95 opacity-0 duration-150 ease-exit",
        )}
      >
        {options.map((option, index) => {
          const isSelected = index === selectedIndex;
          return (
            <li
              key={option.value}
              id={optionId(index)}
              role="option"
              aria-selected={isSelected}
              onClick={() => choose(index)}
              onPointerMove={() => setActive(index)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-6 rounded-lg px-3 text-body-sm whitespace-nowrap text-fg-secondary lg:min-h-9",
                "transition-colors duration-100 ease-standard motion-reduce:transition-none",
                index === active && "bg-subtle text-fg",
                isSelected && "font-medium text-fg",
              )}
            >
              {option.label}
              <Check
                aria-hidden
                strokeWidth={1.8}
                className={cn("size-4 shrink-0 text-link", !isSelected && "invisible")}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
