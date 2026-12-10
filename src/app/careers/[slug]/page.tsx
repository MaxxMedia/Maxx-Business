import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CareersBackendNotice from '@/components/careers/CareersBackendNotice';
import { EMPLOYMENT_TYPE_LABELS } from '@/components/careers/CareersView';
import { fetchJobPostingBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

function formatDate(iso?: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await fetchJobPostingBySlug(slug);
  if (res.backendUnavailable || !res.data) {
    return {
      title: 'Careers | Maxx Business Media ',
    };
  }
  return {
    title: `${res.data.title} | Careers - Maxx Business Media `,
    description: res.data.summary,
  };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await fetchJobPostingBySlug(slug);

  if (res.backendUnavailable) {
    return (
      <main className="pt-28">
        <CareersBackendNotice
          title="Role details temporarily unavailable"
          message="We are currently unable to retrieve this job posting. Please check back in a moment."
        />
      </main>
    );
  }

  if (!res.data) {
    notFound();
  }

  const job = res.data;
  const typeLabel = EMPLOYMENT_TYPE_LABELS[job.employmentType] || job.employmentType;
  const publishedDate = formatDate(job.publishedAt);
  const closingDate = formatDate(job.closingDate);
  const applyHref =
    job.applyUrl ||
    (job.applyEmail
      ? `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`
      : null);

  const descriptionParagraphs = job.description
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="bg-rapier-primary text-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#262154_0%,#1e1a27_55%,#05010f_100%)] pt-32 pb-14 lg:pt-40 lg:pb-16">
        <div className="site-container">
          <Link
            href="/careers"
            className="mb-6 inline-flex items-center gap-2 text-[0.95rem] font-medium text-rapier-whitish no-underline transition-colors hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to all careers
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3.5 py-1.5 font-[Mulish,sans-serif] text-[0.82rem] font-semibold tracking-wider text-white uppercase">
              {job.department}
            </span>
            <span className="inline-flex rounded-full border border-white/25 bg-rapier-dark-blue px-3.5 py-1 text-[0.85rem] font-medium text-white">
              {typeLabel}
            </span>
            <span className="inline-flex rounded-full border border-white/25 bg-rapier-secondary px-3.5 py-1 text-[0.85rem] font-medium text-rapier-whitish">
              {job.workplaceType}
            </span>
            {job.featured && (
              <span className="inline-flex rounded-full border border-rapier-warm-yellow/60 bg-rapier-warm-yellow/10 px-3.5 py-1 text-[0.82rem] font-semibold text-rapier-warm-yellow uppercase">
                Featured role
              </span>
            )}
          </div>

          <h1 className="mb-5 text-[clamp(2rem,4.5vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {job.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[1rem] text-rapier-whitish">
            <span>
              <strong className="text-white">Location:</strong> {job.location}
            </span>
            {job.salaryRange && (
              <span>
                <strong className="text-white">Compensation:</strong>{' '}
                <span className="text-rapier-warm-yellow">{job.salaryRange}</span>
              </span>
            )}
            {publishedDate && (
              <span>
                <strong className="text-white">Posted:</strong> {publishedDate}
              </span>
            )}
            {closingDate && (
              <span>
                <strong className="text-white">Closing date:</strong> {closingDate}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Body & Sidebar */}
      <section className="py-12 pb-20 lg:py-16 lg:pb-24">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-10">
              <div className="rounded-2xl border border-white/12 bg-rapier-secondary p-7 md:p-8">
                <h2 className="mb-4 text-[1.45rem] font-semibold text-rapier-warm-yellow">
                  Role overview
                </h2>
                <p className="mb-0 text-[1.1rem] leading-[1.65] text-white">
                  {job.summary}
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-[1.65rem] font-semibold text-white">
                  About the role
                </h2>
                <div className="space-y-4 text-[1.05rem] leading-[1.7] text-rapier-whitish">
                  {descriptionParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {job.requirements.length > 0 && (
                <div>
                  <h2 className="mb-4 text-[1.65rem] font-semibold text-white">
                    What we&apos;re looking for
                  </h2>
                  <ul className="space-y-3 pl-5 text-[1.05rem] leading-[1.6] text-rapier-whitish">
                    {job.requirements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {job.benefits.length > 0 && (
                <div>
                  <h2 className="mb-4 text-[1.65rem] font-semibold text-white">
                    Benefits &amp; perks
                  </h2>
                  <ul className="space-y-3 pl-5 text-[1.05rem] leading-[1.6] text-rapier-whitish">
                    {job.benefits.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="rounded-2xl border border-white/15 bg-rapier-dark-blue p-7 lg:sticky lg:top-28">
              <h3 className="mb-3 text-[1.35rem] font-bold text-rapier-warm-yellow">
                Interested in this role?
              </h3>
              <p className="mb-6 text-[0.98rem] leading-[1.6] text-rapier-whitish">
                Maxx Business Media  is an Employee Ownership Trust where every team member shares in our success.
              </p>

              <div className="mb-6 space-y-2.5 border-y border-white/15 py-4 text-[0.95rem]">
                <div className="flex justify-between gap-3">
                  <span className="text-rapier-whitish/75">Department</span>
                  <span className="text-right font-medium text-white">{job.department}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-rapier-whitish/75">Employment</span>
                  <span className="text-right font-medium text-white">{typeLabel}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-rapier-whitish/75">Workplace</span>
                  <span className="text-right font-medium text-white">{job.workplaceType}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-rapier-whitish/75">Location</span>
                  <span className="text-right font-medium text-white">{job.location}</span>
                </div>
                {closingDate && (
                  <div className="flex justify-between gap-3">
                    <span className="text-rapier-whitish/75">Closing date</span>
                    <span className="text-right font-medium text-white">{closingDate}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                {applyHref ? (
                  <a
                    href={applyHref}
                    target={job.applyUrl ? '_blank' : undefined}
                    rel={job.applyUrl ? 'noopener noreferrer' : undefined}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-3 text-[1rem] font-semibold text-white no-underline transition-opacity hover:opacity-90"
                  >
                    Apply for this role
                  </a>
                ) : (
                  <Link
                    href="/work-with-us#vacancies"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-3 text-[1rem] font-semibold text-white no-underline transition-opacity hover:opacity-90"
                  >
                    Submit your details
                  </Link>
                )}

                <Link
                  href="/careers"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/35 px-6 py-2.5 text-[0.95rem] font-medium text-white no-underline transition-colors hover:border-white hover:bg-white/10"
                >
                  View all open positions
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
