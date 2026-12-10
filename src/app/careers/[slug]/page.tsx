import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CareerDetailView from '@/components/careers/CareerDetailView';
import CareersBackendNotice from '@/components/careers/CareersBackendNotice';
import { fetchJobPostingBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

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

  return <CareerDetailView job={res.data} />;
}
