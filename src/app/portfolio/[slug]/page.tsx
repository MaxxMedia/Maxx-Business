import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PortfolioDetailTemplate from '@/components/templates/PortfolioDetailTemplate';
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
  if (!item) return {};
  const title = item.metaTitle || `${item.title} | Maxx Business Media`;
  const description =
    item.description ||
    `Explore ${item.title} by Maxx Business Media across exhibitions, conferences, and industrial media.`;
  const imageUrl = item.cardImage || '/og-image.png';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `/portfolio/${item.slug}`,
      images: [
        {
          url: imageUrl,
          alt: item.cardAlt || item.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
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
