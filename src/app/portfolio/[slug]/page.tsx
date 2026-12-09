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
  return {
    title: item.metaTitle,
    description: item.description || undefined,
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
