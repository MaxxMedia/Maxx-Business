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
  title: 'Work For Us | Maxx Business Media  - Building Empowered Teams',
  description:
    'We’ve have learned from our team to make Maxx Business Media  a great place to work. Happy employees deliver the best experiences for our clients. Learn more here.',
};

export default async function WorkWithUsPage() {
  const jobsRes = await fetchJobPostings({ page: 1, pageSize: 20 });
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
