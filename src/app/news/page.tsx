import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import BlogListingBlock, { NewsletterSubscribePanel } from '@/components/blocks/BlogListingBlock';
import { fetchFeaturedNewsPost, fetchNewsCategories, fetchNewsPosts } from '@/lib/api';
import NewsBackendNotice from '@/app/news/_components/NewsBackendNotice';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'News & Insights | Maxx Business Media',
  description:
    'Latest news, industry insights, and announcements from Maxx Business Media — covering DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  openGraph: {
    title: 'News & Insights | Maxx Business Media',
    description:
      'Latest news, industry insights, and announcements from Maxx Business Media — covering DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
    url: '/news',
  },
  twitter: {
    title: 'News & Insights | Maxx Business Media',
    description:
      'Industry updates, event announcements, and manufacturing insights from Maxx Business Media.',
  },
};

export default async function NewsPage() {
  const [featuredRes, categoriesRes] = await Promise.all([
    fetchFeaturedNewsPost(),
    fetchNewsCategories(),
  ]);

  const featuredPost = featuredRes.data ?? undefined;
  const postsRes = await fetchNewsPosts({
    page: 1,
    pageSize: 6,
    excludeSlug: featuredPost?.slug,
  });

  const isUnavailable = featuredRes.backendUnavailable || postsRes.backendUnavailable;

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

      {isUnavailable || !postsRes.data ? (
        <>
          <NewsBackendNotice />
          <NewsletterSubscribePanel />
        </>
      ) : (
        <BlogListingBlock
          featuredPost={featuredPost}
          initialPosts={postsRes.data.items}
          initialPage={postsRes.data.page}
          hasMore={postsRes.data.hasNextPage}
          categories={categoriesRes.data ?? []}
          showNewsletter
        />
      )}
    </main>
  );
}
