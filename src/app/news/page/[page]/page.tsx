import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsPaginatedTemplate from '@/components/templates/NewsPaginatedTemplate';
import { NEWS } from '@/lib/site-data';

const PER_PAGE = 6;
const TOTAL_PAGES = Math.ceil(NEWS.length / PER_PAGE);

export function generateStaticParams() {
  return Array.from({ length: TOTAL_PAGES }, (_, idx) => ({ page: String(idx + 1) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `News & insights - Page ${page} - Rapiergroup`,
    description: 'Latest news, insights and awards from Rapiergroup.',
  };
}

export default async function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number.parseInt(page, 10);
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > TOTAL_PAGES) {
    notFound();
  }

  const slice = NEWS.slice((pageNum - 1) * PER_PAGE, pageNum * PER_PAGE);

  return <NewsPaginatedTemplate initialPosts={slice} />;
}
