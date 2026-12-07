import { Container } from "@/components/ui";
import { SiteFooter, SiteHeader } from "@/components/layout";
import { Hero, RecruiterBand } from "@/components/features/home";
import {
  ActiveFilters,
  CategoryChips,
  JobBoardProvider,
  JobFilters,
  JobListHeader,
  JobPagination,
  JobResults,
  RecruiterPromoCard,
} from "@/components/features/jobs";
import { jobs } from "@/data/home";
import { JOB_RESULTS_ID } from "@/lib/constants";

const JOBS_TITLE_ID = "jobs-title";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <JobBoardProvider jobs={jobs}>
          <Hero />

          <Container className="pt-6 lg:pt-12">
            <CategoryChips />
          </Container>

          <Container className="grid gap-6 pt-4 pb-12 lg:gap-8 lg:pb-16 lg:grid-cols-12 lg:pt-8">
            <aside aria-label="Filters" className="flex flex-col gap-4 lg:col-span-4 xl:col-span-3">
              <RecruiterPromoCard />
              {/* Grows so the panel ends level with the pagination bar. */}
              <JobFilters className="flex-1" />
            </aside>

            <section
              id={JOB_RESULTS_ID}
              aria-labelledby={JOBS_TITLE_ID}
              className="flex min-w-0 scroll-mt-6 flex-col lg:col-span-8 xl:col-span-9"
            >
              <JobListHeader titleId={JOBS_TITLE_ID} className="mb-6" />
              <ActiveFilters className="-mt-2 mb-5" />
              <JobResults className="mb-5" />
              <JobPagination className="mt-auto" />
            </section>
          </Container>
        </JobBoardProvider>

        <Container className="pb-16">
          <RecruiterBand />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
