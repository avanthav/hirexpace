"use client";

import { useEffect, useState } from "react";
import type { ApplicationStep } from "@/types/job";
import { cn } from "@/lib/cn";
import { ApplicationStatusCard } from "./ApplicationStatusCard";

export interface ApplicationJourney {
  label: string;
  company: { name: string; initials: string };
  role: string;
  steps: ApplicationStep[];
  initialIndex: number;
  intervalMs: number;
}

export interface ApplicationStatusStackProps {
  journey: ApplicationJourney;
  className?: string;
}

/**
 * Five stacked status cards. Every `intervalMs` the front card slides down
 * and away and the next status moves to the front. Does not animate when the
 * user prefers reduced motion. Hidden below `lg`.
 */
export function ApplicationStatusStack({ journey, className }: ApplicationStatusStackProps) {
  const { steps, initialIndex, intervalMs } = journey;
  const count = steps.length;
  const [active, setActive] = useState(initialIndex);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const start = () => {
      if (reduceMotion.matches || timer !== undefined) return;
      timer = window.setInterval(() => setActive((current) => (current + 1) % count), intervalMs);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        setActive(initialIndex);
      } else {
        start();
      }
    };

    start();
    reduceMotion.addEventListener("change", onMotionChange);
    return () => {
      stop();
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, [count, initialIndex, intervalMs]);

  const current = steps[active];

  return (
    <div
      role="group"
      aria-label={journey.label}
      className={cn("relative hidden h-37.5 w-full max-w-hero-aside lg:block", className)}
    >
      {steps.map((step, index) => (
        <ApplicationStatusCard
          key={step.status}
          step={step}
          role={journey.role}
          company={journey.company}
          depth={(index - active + count) % count}
        />
      ))}
      {/* The visual cards are aria-hidden; this line is what screen readers hear. */}
      <p aria-live="polite" className="sr-only">
        {journey.role}, {journey.company.name}: {current.status}, {current.date}
      </p>
    </div>
  );
}
