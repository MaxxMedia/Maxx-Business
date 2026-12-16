import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeroBanner from '@/components/blocks/HeroBanner';
import NewsPaginatedTemplate from '@/components/templates/NewsPaginatedTemplate';
import { fetchNewsPosts } from '@/lib/api';
import NewsBackendNotice from '@/app/news/_components/NewsBackendNotice';

export const dynamic = 'force-dynamic';

const PER_PAGE = 6;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `News & Insights – Page ${page} | Maxx Business Media`,
    description:
      'Browse industrial exhibition updates, manufacturing insights, and event highlights from Maxx Business Media, DIEMEX, IndiaMetExpo, and Fitness Fest.',
    openGraph: {
      title: `News & Insights – Page ${page} | Maxx Business Media`,
      description:
        'Browse industrial exhibition updates, manufacturing insights, and event highlights from Maxx Business Media, DIEMEX, IndiaMetExpo, and Fitness Fest.',
      url: `/news/page/${page}`,
    },
    twitter: {
      title: `News & Insights – Page ${page} | Maxx Business Media`,
      description:
        'Industrial exhibition updates, manufacturing insights, and event highlights from Maxx Business Media.',
    },
  };
}

export default async function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number.parseInt(page, 10);
  if (!Number.isFinite(pageNum) || pageNum < 1 || String(pageNum) !== page) {
    notFound();
  }

  const res = await fetchNewsPosts({ page: pageNum, pageSize: PER_PAGE });

  if (res.backendUnavailable || !res.data) {
    return (
      <main>
        <HeroBanner
          id="block-696e663bd1ea1"
          aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
          image={{
            src: '/images/headder/news.jpg',
            alt: 'Maxx Business Media news and insights',
            width: '2072',
            height: '1000',
            srcSet: '/images/headder/news.jpg 2072w',
            sizes: '100vw',
          }}
          overlayOpacity={0.7}
          wideCol
          heading={{ level: 1, text: 'News & insights' }}
        />
        <NewsBackendNotice />
      </main>
    );
  }

  if (
    (res.data.totalPages > 0 && pageNum > res.data.totalPages) ||
    (res.data.total === 0 && pageNum > 1)
  ) {
    notFound();
  }

  return (
    <NewsPaginatedTemplate
      initialPosts={res.data.items}
      currentPage={pageNum}
      hasMore={res.data.hasNextPage}
    />
  );
}
