import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CareerDetailView from '@/components/careers/CareerDetailView';
import CareersBackendNotice from '@/components/careers/CareersBackendNotice';
import { fetchJobPostingBySlug, safeDecodeSlug } from '@/lib/api';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = safeDecodeSlug(slug);
  const res = await fetchJobPostingBySlug(slug);

  if (res.backendUnavailable || !res.data) {
    const isMissing = !res.data && !res.backendUnavailable;
    return buildPageMetadata({
      title: `Role: ${decodedSlug} | Careers - Maxx Business Media`,
      description:
        'Explore career opportunities with Maxx Business Media across exhibitions, conferences, sponsorships, and industrial publishing.',
      path: `/careers/${slug}`,
      image: '/images/team/teamwork.jpeg',
      imageAlt: 'Careers at Maxx Business Media',
      ...(isMissing ? { robots: { index: false, follow: false } } : {}),
    });
  }

  const title = `${res.data.title} | Careers - Maxx Business Media`;
  const description =
    res.data.summary?.trim() ||
    `Apply for ${res.data.title} at Maxx Business Media in ${res.data.location || 'India'}.`;

  return buildPageMetadata({
    title,
    description,
    path: `/careers/${slug}`,
    image: '/images/team/teamwork.jpeg',
    imageAlt: `${res.data.title} at Maxx Business Media`,
  });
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
