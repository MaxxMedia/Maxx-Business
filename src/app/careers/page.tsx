import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import CareersView from '@/components/careers/CareersView';
import CareersBackendNotice from '@/components/careers/CareersBackendNotice';
import { fetchJobDepartments, fetchJobPostings } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Careers | Maxx Business Media - Join Our Team',
  description:
    'Explore career opportunities at Maxx Business Media across B2B exhibitions, conference production, sponsorship sales, and industrial media in India.',
  openGraph: {
    title: 'Careers | Maxx Business Media - Join Our Team',
    description:
      'Explore career opportunities at Maxx Business Media across B2B exhibitions, conference production, sponsorship sales, and industrial media in India.',
    url: '/careers',
  },
  twitter: {
    title: 'Careers | Maxx Business Media - Join Our Team',
    description:
      'Explore current career opportunities at Maxx Business Media across exhibitions, conferences, sponsorships, and B2B media.',
  },
};

export default async function CareersPage() {
  const [jobsRes, departmentsRes] = await Promise.all([
    fetchJobPostings({ page: 1, pageSize: 50 }),
    fetchJobDepartments(),
  ]);

  return (
    <main>
      <HeroBanner
        id="careers-hero"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/images/team/teamwork.jpeg',
          alt: 'Maxx Business Media team members',
          width: '2048',
          height: '745',
          srcSet: '/images/team/teamwork.jpeg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.6}
        wideCol
        heading={{ level: 1, text: 'Careers at Maxx Business Media' }}
        description="Build your career with a team that connects industries, creates opportunities and drives business forward."
      />

      {jobsRes.backendUnavailable || !jobsRes.data ? (
        <CareersBackendNotice />
      ) : (
        <CareersView
          initialJobs={jobsRes.data.items}
          departments={departmentsRes.data ?? []}
        />
      )}
    </main>
  );
}
