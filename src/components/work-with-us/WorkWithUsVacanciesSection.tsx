import Link from 'next/link';
import VacanciesBlock, { type VacancyCard } from '@/components/blocks/VacanciesBlock';
import { EMPLOYMENT_TYPE_LABELS } from '@/components/careers/CareersView';
import { VACANCY_FILTER_OPTIONS } from '@/data/work-with-us';
import type { JobPostingItem } from '@/lib/types';

interface WorkWithUsVacanciesSectionProps {
  activeJobs: JobPostingItem[];
  backendUnavailable: boolean;
}

/** Current vacancies listing with employment-type filtering and fallback state. */
export default function WorkWithUsVacanciesSection({
  activeJobs,
  backendUnavailable,
}: WorkWithUsVacanciesSectionProps) {
  const vacancyCards: VacancyCard[] =
    activeJobs.length > 0
      ? activeJobs.map((job) => {
          const typeLabel =
            EMPLOYMENT_TYPE_LABELS[job.employmentType] || job.employmentType;
          const applyHref =
            job.applyUrl ||
            (job.applyEmail
              ? `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`
              : undefined);

          return {
            employmentType: job.employmentType,
            applyHref,
            applyLabel: applyHref ? 'Apply now' : undefined,
            content: (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                  <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.78rem] font-semibold tracking-wider text-white uppercase">
                    {job.department}
                  </span>
                  <span className="inline-flex rounded-full border border-white/25 px-3 py-0.5 text-[0.82rem] text-rapier-whitish">
                    {typeLabel}
                  </span>
                  <span className="text-[0.9rem] text-rapier-whitish">
                    {job.location} • {job.workplaceType}
                  </span>
                  {job.salaryRange && (
                    <span className="text-[0.9rem] font-semibold text-rapier-warm-yellow">
                      • {job.salaryRange}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 text-[1.4rem] font-bold text-white">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="text-white no-underline hover:text-rapier-warm-yellow"
                  >
                    {job.title}
                  </Link>
                </h3>
                <p className="mb-3 text-rapier-whitish">{job.summary}</p>
                <p className="mb-0">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="font-semibold text-rapier-warm-yellow underline"
                  >
                    View role details
                  </Link>
                </p>
              </>
            ),
          };
        })
      : [
          {
            content: backendUnavailable ? (
              <>
                <p>
                  Our live vacancies feed is temporarily unavailable. Please visit our{' '}
                  <Link href="/careers" className="font-semibold text-rapier-warm-yellow underline">
                    Careers page
                  </Link>{' '}
                  or check back shortly.
                </p>
              </>
            ) : (
              <>
                <p>
                  We don’t have any current vacancies, but we’re always interested in hearing from
                  talented people.
                </p>
                <p>
                  Follow us on LinkedIn for future opportunities and updates from the team or provide
                  your details below.
                </p>
              </>
            ),
          },
        ];

  return (
    <VacanciesBlock
      id="vacancies"
      title="Our current vacancies"
      description={
        <>
          <p>
            Join a team where creativity meets collaboration. At Maxx Business Media , we’re
            passionate about delivering exceptional experiences and empowering our people to thrive.
          </p>
          <div className="mt-5">
            <Link
              href="/careers"
              className="inline-block rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-[1rem] font-semibold text-white no-underline transition-opacity hover:opacity-90"
            >
              Explore all careers &amp; search roles
            </Link>
          </div>
        </>
      }
      filterOptions={activeJobs.length > 0 ? VACANCY_FILTER_OPTIONS : []}
      cards={vacancyCards}
    />
  );
}
