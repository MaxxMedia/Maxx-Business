import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsArticleTemplate from '@/components/templates/NewsArticleTemplate';
import { fetchNewsPostBySlug } from '@/lib/api';
import NewsBackendNotice from '@/app/news/_components/NewsBackendNotice';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await fetchNewsPostBySlug(slug);

  if (res.backendUnavailable || !res.data) {
    const isMissing = !res.data && !res.backendUnavailable;
    return buildPageMetadata({
      title: 'Article | News & Insights - Maxx Business Media',
      description:
        'Read industry insights and event updates from Maxx Business Media, DIEMEX, IndiaMetExpo, and Fitness Fest.',
      path: `/news/${slug}`,
      image: '/images/headder/news.jpg',
      imageAlt: 'Maxx Business Media news and insights',
      ...(isMissing ? { robots: { index: false, follow: false } } : {}),
    });
  }

  const title = res.data.metaTitle || `${res.data.title} | Maxx Business Media`;
  const description =
    res.data.description?.trim() ||
    res.data.excerpt?.trim() ||
    `Read "${res.data.title}" — industry insights and event updates from Maxx Business Media across DIEMEX, IndiaMetExpo, and Fitness Fest.`;

  return buildPageMetadata({
    title,
    description,
    path: `/news/${slug}`,
    type: 'article',
    image: res.data.image || '/images/headder/news.jpg',
    imageAlt: res.data.title,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await fetchNewsPostBySlug(slug);

  if (res.backendUnavailable) {
    return (
      <main className="pt-28">
        <NewsBackendNotice
          title="Article temporarily unavailable"
          message="We are currently unable to retrieve this article from our content service. Please try again shortly."
        />
      </main>
    );
  }

  if (!res.data) {
    notFound();
  }

  return <NewsArticleTemplate post={res.data} />;
}
