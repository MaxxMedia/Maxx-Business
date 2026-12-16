'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import VacanciesBlock, { type VacancyCard } from '@/components/blocks/VacanciesBlock';
import { EMPLOYMENT_TYPE_LABELS } from '@/components/careers/CareersView';
import ApplyRoleButton from '@/components/careers/ApplyRoleButton';
import { VACANCY_FILTER_OPTIONS } from '@/data/work-with-us';
import { fetchJobPostings } from '@/lib/api';
import type { JobPostingItem } from '@/lib/types';

interface WorkWithUsVacanciesSectionProps {
  activeJobs: JobPostingItem[];
  backendUnavailable: boolean;
}

/** Current vacancies listing synced with DB postings and the /careers application popup modal. */
export default function WorkWithUsVacanciesSection({
  activeJobs,
  backendUnavailable,
}: WorkWithUsVacanciesSectionProps) {
  const [jobs, setJobs] = useState<JobPostingItem[]>(activeJobs);
  const [isUnavailable, setIsUnavailable] = useState(backendUnavailable);

  useEffect(() => {
    setJobs(activeJobs);
    setIsUnavailable(backendUnavailable);
  }, [activeJobs, backendUnavailable]);

  // Retry client-side if SSR hit a cold start or empty response
  useEffect(() => {
    if (!backendUnavailable && activeJobs.length > 0) return;
    let cancelled = false;

    fetchJobPostings({ page: 1, pageSize: 50 }).then((res) => {
      if (cancelled || res.backendUnavailable || !res.data) return;
      setJobs(res.data.items);
      setIsUnavailable(false);
      window.requestAnimationFrame(() => {
        import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
      });
    });

    return () => {
      cancelled = true;
    };
  }, [activeJobs.length, backendUnavailable]);

  const vacancyCards: VacancyCard[] =
    jobs.length > 0
      ? jobs.map((job) => {
          const typeLabel =
            EMPLOYMENT_TYPE_LABELS[job.employmentType] || job.employmentType;

          return {
            employmentType: job.employmentType,
            applyButton: (
              <ApplyRoleButton
                job={job}
                label="Apply now"
                className="inline-block cursor-pointer whitespace-nowrap rounded-[1.5rem] border-0 bg-white px-8 py-[0.6rem] text-[1rem] font-semibold text-maxx-blue transition-colors duration-200 hover:bg-maxx-light-white hover:text-[#1e1a42]"
              />
            ),
            content: (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                  <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.78rem] font-semibold tracking-wider text-white uppercase">
                    {job.department}
                  </span>
                  <span className="inline-flex rounded-full border border-white/25 px-3 py-0.5 text-[0.82rem] text-maxx-whitish">
                    {typeLabel}
                  </span>
                  <span className="text-[0.9rem] text-maxx-whitish">
                    {job.location} • {job.workplaceType}
                  </span>
                  {job.salaryRange && (
                    <span className="text-[0.9rem] font-semibold text-maxx-warm-yellow">
                      • {job.salaryRange}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 text-[1.4rem] font-bold text-white">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="text-white no-underline hover:text-maxx-warm-yellow"
                  >
                    {job.title}
                  </Link>
                </h3>
                <p className="mb-3 text-maxx-whitish">{job.summary}</p>
                <p className="mb-0">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="font-semibold text-maxx-warm-yellow underline"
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
            content: isUnavailable ? (
              <>
                <p>
                  Our live vacancies feed is temporarily unavailable. Please visit our{' '}
                  <Link href="/careers" className="font-semibold text-maxx-warm-yellow underline">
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
    <>
      <VacanciesBlock
        id="vacancies"
        title="Our current vacancies"
        description={
          <>
            <p>
              Join a team where creativity meets collaboration. At Maxx Business Media, we’re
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
        filterOptions={jobs.length > 0 ? VACANCY_FILTER_OPTIONS : []}
        cards={vacancyCards}
      />
    </>
  );
}
