"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { IconButton } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface BookmarkButtonProps {
  /** Accessible name, e.g. "Save Senior Product Designer". Stays the same when pressed. */
  label: string;
  defaultSaved?: boolean;
  className?: string;
}

export function BookmarkButton({ label, defaultSaved = false, className }: BookmarkButtonProps) {
  const [saved, setSaved] = useState(defaultSaved);
  return (
    <IconButton
      icon={Bookmark}
      label={label}
      size="sm"
      pressed={saved}
      onClick={() => setSaved((previous) => !previous)}
      className={cn("bg-surface text-fg hover:bg-subtle", className)}
      iconClassName={cn(saved && "fill-current")}
    />
  );
}
