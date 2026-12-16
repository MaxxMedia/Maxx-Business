import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PortfolioDetailTemplate from '@/components/templates/PortfolioDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';
import { getPortfolioBySlug, PORTFOLIO } from '@/lib/site-data';

export function generateStaticParams() {
  return PORTFOLIO.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) {
    return buildPageMetadata({
      title: 'Case Study Not Found | Maxx Business Media',
      description: 'The requested case study could not be found on Maxx Business Media.',
      path: `/portfolio/${slug}`,
      robots: {
        index: false,
        follow: false,
      },
    });
  }

  const title = item.metaTitle || `${item.title} | Maxx Business Media`;
  const description =
    item.description?.trim() ||
    `Explore ${item.title} by Maxx Business Media across exhibitions, conferences, and industrial media.`;
  const imageUrl = item.cardImage || '/og-image.png';

  return buildPageMetadata({
    title,
    description,
    path: `/portfolio/${item.slug}`,
    image: imageUrl,
    imageAlt: item.cardAlt || item.title,
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) notFound();
  return <PortfolioDetailTemplate item={item} />;
}
