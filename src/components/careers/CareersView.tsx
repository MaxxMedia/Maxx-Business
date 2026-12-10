'use client';

import Link from 'next/link';
import { useState } from 'react';
import { fetchJobPostings } from '@/lib/api';
import type { EmploymentType, JobPostingItem } from '@/lib/types';

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  FREELANCE: 'Freelance',
  INTERNSHIP: 'Internship',
};

const EMPLOYMENT_OPTIONS: { value: '' | EmploymentType; label: string }[] = [
  { value: '', label: 'All employment types' },
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'FREELANCE', label: 'Freelance' },
  { value: 'INTERNSHIP', label: 'Internship' },
];

function refreshScrollTrigger() {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  });
}

function getApplyHref(job: JobPostingItem): string | null {
  if (job.applyUrl) return job.applyUrl;
  if (job.applyEmail) {
    return `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;
  }
  return null;
}

export default function CareersView({
  initialJobs,
  departments,
}: {
  initialJobs: JobPostingItem[];
  departments: string[];
}) {
  const [jobs, setJobs] = useState<JobPostingItem[]>(initialJobs);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedType, setSelectedType] = useState<'' | EmploymentType>('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasActiveFilter = Boolean(activeSearch || selectedType || selectedDepartment);

  const runFilterQuery = async (
    employmentType: '' | EmploymentType,
    department: string,
    search: string
  ) => {
    setIsLoading(true);
    setErrorMsg(null);

    const res = await fetchJobPostings({
      employmentType: employmentType || undefined,
      department: department || undefined,
      search: search || undefined,
      page: 1,
      pageSize: 50,
    });

    setIsLoading(false);

    if (res.backendUnavailable || !res.data) {
      setErrorMsg('Unable to filter roles right now. Please try again shortly.');
      return;
    }

    setJobs(res.data.items);
    refreshScrollTrigger();
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setActiveSearch(trimmed);
    void runFilterQuery(selectedType, selectedDepartment, trimmed);
  };

  const handleTypeChange = (value: '' | EmploymentType) => {
    setSelectedType(value);
    void runFilterQuery(value, selectedDepartment, activeSearch);
  };

  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    void runFilterQuery(selectedType, value, activeSearch);
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setActiveSearch('');
    setSelectedType('');
    setSelectedDepartment('');
    void runFilterQuery('', '', '');
  };

  return (
    <section className="bg-rapier-primary py-16 text-white lg:py-20">
      <div className="site-container">
        {/* Intro & Link to Work with us */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 font-[Mulish,sans-serif] text-[0.875rem] font-semibold tracking-[0.14em] text-rapier-warm-yellow uppercase">
              Open positions
            </p>
            <h2 className="m-0 text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-[-0.03em] text-white">
              Shape extraordinary live experiences with us
            </h2>
          </div>
          <Link
            href="/work-with-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/35 px-6 py-2.5 text-[0.95rem] font-medium text-white no-underline transition-colors hover:border-white hover:bg-white/10"
          >
            Life at Maxx Business Media 
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="mb-10 rounded-2xl border border-white/12 bg-rapier-secondary p-5 md:p-6">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
          >
            <div>
              <label
                htmlFor="careers-search"
                className="mb-1.5 block text-[0.85rem] font-medium text-rapier-whitish"
              >
                Search roles
              </label>
              <input
                id="careers-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Role title, skill, or location..."
                className="w-full rounded-xl border border-white/20 bg-rapier-primary px-4 py-2.5 text-[0.95rem] text-white placeholder:text-rapier-whitish/55 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="careers-department"
                className="mb-1.5 block text-[0.85rem] font-medium text-rapier-whitish"
              >
                Department
              </label>
              <select
                id="careers-department"
                value={selectedDepartment}
                onChange={(e) => handleDepartmentChange(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-white/20 bg-rapier-primary px-4 py-2.5 text-[0.95rem] text-white focus:border-rapier-purple focus:outline-none"
              >
                <option value="">All departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="careers-employment-type"
                className="mb-1.5 block text-[0.85rem] font-medium text-rapier-whitish"
              >
                Employment type
              </label>
              <select
                id="careers-employment-type"
                value={selectedType}
                onChange={(e) => handleTypeChange(e.target.value as '' | EmploymentType)}
                className="w-full cursor-pointer rounded-xl border border-white/20 bg-rapier-primary px-4 py-2.5 text-[0.95rem] text-white focus:border-rapier-purple focus:outline-none"
              >
                {EMPLOYMENT_OPTIONS.map((opt) => (
                  <option key={opt.value || 'ALL'} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2.5 text-[0.95rem] font-semibold text-white transition-opacity hover:opacity-90 xl:w-auto"
              >
                Filter
              </button>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="shrink-0 cursor-pointer rounded-full border border-rapier-warm-yellow/60 bg-transparent px-4 py-2.5 text-[0.9rem] font-medium text-rapier-warm-yellow transition-colors hover:bg-rapier-warm-yellow hover:text-black"
                >
                  Reset
                </button>
              )}
            </div>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[0.9rem] text-rapier-whitish">
            <span>
              {isLoading
                ? 'Searching open roles...'
                : `Showing ${jobs.length} ${jobs.length === 1 ? 'open position' : 'open positions'}`}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-8 rounded-2xl border border-rapier-lighter-pink/40 bg-rapier-secondary px-6 py-4 text-[1rem] text-white">
            {errorMsg}
          </div>
        )}

        {/* Job Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-64 animate-pulse rounded-2xl border border-white/10 bg-rapier-secondary"
              />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-rapier-dark-blue px-8 py-14 text-center">
            <h3 className="mb-3 text-white">
              {hasActiveFilter
                ? 'No roles match your current filters'
                : 'No current open vacancies'}
            </h3>
            <p className="mx-auto mb-7 max-w-xl text-rapier-whitish">
              {hasActiveFilter
                ? 'Try clearing your search or selecting a different department or employment type.'
                : 'We are always interested in meeting talented event, creative, and technical professionals. Explore our culture or submit your details on our Work for us page.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {hasActiveFilter ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-[1rem] font-medium text-white"
                >
                  Show all roles
                </button>
              ) : (
                <Link
                  href="/work-with-us#vacancies"
                  className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-[1rem] font-medium text-white no-underline"
                >
                  Join our talent network
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {jobs.map((job) => {
              const applyHref = getApplyHref(job);
              const typeLabel =
                EMPLOYMENT_TYPE_LABELS[job.employmentType] || job.employmentType;

              return (
                <article
                  key={job.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-transparent bg-[linear-gradient(#1e1a27,#1e1a27),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border p-6 shadow-[0_18px_46px_rgba(0,0,0,0.28)] transition-transform duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 md:p-7"
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.78rem] font-semibold tracking-wider text-white uppercase">
                        {job.department}
                      </span>
                      <span className="inline-flex rounded-full border border-white/25 bg-rapier-dark-blue px-3 py-1 text-[0.8rem] font-medium text-rapier-whitish">
                        {typeLabel}
                      </span>
                      {job.featured && (
                        <span className="inline-flex rounded-full border border-rapier-warm-yellow/60 bg-rapier-warm-yellow/10 px-3 py-1 text-[0.78rem] font-semibold text-rapier-warm-yellow uppercase">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="mb-3 text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-[1.2] text-white">
                      <Link
                        href={`/careers/${job.slug}`}
                        className="text-white no-underline transition-colors hover:text-rapier-warm-yellow"
                      >
                        {job.title}
                      </Link>
                    </h3>

                    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.92rem] text-rapier-whitish">
                      <span>{job.location}</span>
                      <span className="text-white/35" aria-hidden="true">
                        •
                      </span>
                      <span>{job.workplaceType}</span>
                      {job.salaryRange && (
                        <>
                          <span className="text-white/35" aria-hidden="true">
                            •
                          </span>
                          <span className="font-semibold text-rapier-warm-yellow">
                            {job.salaryRange}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mb-6 text-[1rem] leading-[1.6] text-rapier-whitish">
                      {job.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <Link
                      href={`/careers/${job.slug}`}
                      className="inline-flex items-center justify-center rounded-full border border-white/45 px-6 py-2 text-[0.95rem] font-medium text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                      View role
                    </Link>
                    {applyHref && (
                      <a
                        href={applyHref}
                        target={job.applyUrl ? '_blank' : undefined}
                        rel={job.applyUrl ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2 text-[0.95rem] font-semibold text-white no-underline transition-opacity hover:opacity-90"
                      >
                        Apply now
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
