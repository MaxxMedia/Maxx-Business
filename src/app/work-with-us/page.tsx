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

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Work With Us | Maxx Business Media - Careers & Culture',
  description:
    'Explore careers, culture, and current opportunities at Maxx Business Media across B2B exhibitions, conferences, sales, marketing, and industrial media.',
  openGraph: {
    title: 'Work With Us | Maxx Business Media - Careers & Culture',
    description:
      'Explore careers, culture, and current opportunities at Maxx Business Media across B2B exhibitions, conferences, sales, marketing, and industrial media.',
    url: '/work-with-us',
  },
  twitter: {
    title: 'Work With Us | Maxx Business Media',
    description:
      'Join Maxx Business Media to build impactful B2B exhibitions, conferences, and industrial media platforms.',
  },
};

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
