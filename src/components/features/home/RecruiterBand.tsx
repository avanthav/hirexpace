import { Button } from "@/components/ui";
import { recruiterBand } from "@/data/home";
import { cn } from "@/lib/cn";
import { StepCard } from "./StepCard";

export interface RecruiterBandProps {
  className?: string;
}

export function RecruiterBand({ className }: RecruiterBandProps) {
  return (
    <section
      aria-labelledby="recruiter-band-title"
      className={cn(
        "rounded-3xl bg-inverse p-8 text-inverse-fg lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12",
        className,
      )}
    >
      <div>
        <p className="text-caption text-mint">{recruiterBand.eyebrow}</p>
        <h2 id="recruiter-band-title" className="mt-2.5 mb-3.5 text-h2 lg:text-h1">
          {recruiterBand.title}
        </h2>
        <p className="max-w-band-copy text-body text-inverse-muted">{recruiterBand.description}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button href={recruiterBand.primaryCta.href}>{recruiterBand.primaryCta.label}</Button>
          <Button
            href={recruiterBand.secondaryCta.href}
            variant="link"
            className="text-inverse-fg underline decoration-gray-600 hover:decoration-inverse-fg"
          >
            {recruiterBand.secondaryCta.label}
          </Button>
        </div>
      </div>
      <ol className="mt-10 grid gap-3 md:grid-cols-3 lg:mt-0">
        {recruiterBand.steps.map((step, index) => (
          <StepCard key={step.title} step={step} number={index + 1} />
        ))}
      </ol>
    </section>
  );
}
