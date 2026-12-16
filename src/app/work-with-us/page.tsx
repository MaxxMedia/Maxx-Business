import type { Metadata } from 'next';
import {
  WorkWithUsBenefitsSection,
  WorkWithUsCultureSection,
  WorkWithUsFutureTalentSection,
  WorkWithUsHeroSection,
  WorkWithUsIntroSection,
  WorkWithUsPromiseSection,
  WorkWithUsVacanciesSection,
  WorkWithUsValuesSection,
} from '@/components/work-with-us';
import { fetchJobPostings } from '@/lib/api';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Work With Us | Culture & Opportunities | Maxx Business Media',
  description:
    'Explore careers, workplace culture, and open opportunities at Maxx Business Media across B2B exhibitions, conferences, sales, marketing, and industrial media.',
  path: '/work-with-us',
  image: '/images/team/teamwork.jpeg',
  imageAlt: 'Work with Maxx Business Media',
});

export default async function WorkWithUsPage() {
  const jobsRes = await fetchJobPostings({ page: 1, pageSize: 50 });
  const activeJobs = jobsRes.data?.items ?? [];

  return (
    <main>
      <WorkWithUsHeroSection />
      <WorkWithUsIntroSection />
      <WorkWithUsVacanciesSection
        activeJobs={activeJobs}
        backendUnavailable={jobsRes.backendUnavailable}
      />
      <WorkWithUsFutureTalentSection />
      <WorkWithUsCultureSection />
      <WorkWithUsValuesSection />
      <WorkWithUsBenefitsSection />
      <WorkWithUsPromiseSection />
    </main>
  );
}
