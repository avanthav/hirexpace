import { Container, Pill } from "@/components/ui";
import { JobSearchBar } from "@/components/features/jobs";
import { applicationJourney, hero, heroStats } from "@/data/home";
import { cn } from "@/lib/cn";
import { ApplicationStatusStack } from "./ApplicationStatusStack";
import { HeroStats } from "./HeroStats";

export interface HeroProps {
  className?: string;
}

/**
 * Navy hero. The search bar is pulled up with a negative margin so it
 * overlaps the navy edge by a fixed amount at every width, whatever its height.
 */
export function Hero({ className }: HeroProps) {
  return (
    <div className={cn(className)}>
      <section aria-labelledby="hero-title" className="bg-inverse text-inverse-fg">
        <Container className="pt-10 pb-16 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-20">
          <div className="lg:col-span-7">
            <Pill tone="eyebrow-dark" dot className="max-w-full whitespace-normal">
              {hero.eyebrow}
            </Pill>
            <h1 id="hero-title" className="mt-6 mb-5 max-w-hero-copy text-display-sm lg:text-display">
              {hero.titleStart}<br />
              {hero.titleMiddle} <span className="text-mint">{hero.titleHighlight}</span>
            </h1>
            <p className="max-w-hero-sub text-lead text-inverse-muted">{hero.subtitle}{" "}
              <br className="max-lg:hidden" />
              {hero.subtitleEnd}
            </p>
            <HeroStats stats={heroStats} className="mt-8" />
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-center lg:justify-end">
            <ApplicationStatusStack journey={applicationJourney} />
          </div>
        </Container>
      </section>
      <Container className="relative -mt-7">
        <JobSearchBar />
      </Container>
    </div>
  );
}
