import type { HeroStat } from "@/types/job";
import { cn } from "@/lib/cn";

export interface HeroStatsProps {
  stats: HeroStat[];
  className?: string;
}

export function HeroStats({ stats, className }: HeroStatsProps) {
  return (
    <dl className={cn("flex flex-wrap gap-x-8 gap-y-4 lg:gap-x-12", className)}>
      {stats.map((stat) => (
        // dt comes first for screen readers; flex-col-reverse shows the value on top.
        <div key={stat.label} className="flex flex-col-reverse">
          <dt className="text-caption text-inverse-muted">{stat.label}</dt>
          <dd className="text-stat tabular">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
