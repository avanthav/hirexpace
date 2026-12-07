import type { ApplicationStep } from "@/types/job";
import { Monogram } from "@/components/ui";
import { cn } from "@/lib/cn";

/** The card is always light (it sits on navy), so it uses raw light colours, not theme tokens. */
const STATUS_TONE: Record<ApplicationStep["tone"], string> = {
  muted: "text-gray-600",
  navy: "text-navy-900",
  teal: "text-teal-800",
};

export interface ApplicationStatusCardProps {
  step: ApplicationStep;
  role: string;
  company: { name: string; initials: string };
  /** Position in the stack: 0 front, 1–2 behind, 3 waiting, 4 leaving. */
  depth: number;
  className?: string;
}

/**
 * One card of the hero stack. All motion comes from `data-depth` variants;
 * the parent only changes the depth.
 */
export function ApplicationStatusCard({ step, role, company, depth, className }: ApplicationStatusCardProps) {
  return (
    <div
      data-depth={depth}
      aria-hidden
      className={cn(
        "group absolute inset-x-0 top-0 h-26 origin-top rounded-stack bg-gray-50",
        "transition duration-700 ease-standard motion-reduce:transition-none",
        "data-[depth=0]:z-30 data-[depth=0]:translate-y-9 data-[depth=0]:shadow-stack",
        "data-[depth=1]:z-20 data-[depth=1]:translate-y-4.5 data-[depth=1]:scale-88 data-[depth=1]:bg-stack-1",
        "data-[depth=2]:z-10 data-[depth=2]:scale-76 data-[depth=2]:bg-stack-2",
        "data-[depth=3]:z-0 data-[depth=3]:-translate-y-3 data-[depth=3]:scale-66 data-[depth=3]:bg-stack-2 data-[depth=3]:opacity-0",
        "data-[depth=4]:z-20 data-[depth=4]:translate-y-16 data-[depth=4]:scale-96 data-[depth=4]:opacity-0 data-[depth=4]:duration-600 data-[depth=4]:ease-exit",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-full items-center gap-4 px-6.5 opacity-0 transition-opacity duration-400 motion-reduce:transition-none",
          "group-data-[depth=0]:opacity-100 group-data-[depth=4]:opacity-100",
        )}
      >
        <Monogram initials={company.initials} tone="teal" size="lg" shape="circle" className="size-13" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-lead font-medium text-navy-900">{role}</p>
          <p className="mt-1 truncate text-caption text-gray-500">{company.name}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className={cn("text-lead font-medium", STATUS_TONE[step.tone])}>{step.status}</p>
          <p className="mt-1 text-caption text-gray-500">{step.date}</p>
        </div>
      </div>
    </div>
  );
}
