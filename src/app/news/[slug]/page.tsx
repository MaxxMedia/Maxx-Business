import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsArticleTemplate from '@/components/templates/NewsArticleTemplate';
import { fetchNewsPostBySlug } from '@/lib/api';
import NewsBackendNotice from '@/app/news/_components/NewsBackendNotice';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await fetchNewsPostBySlug(slug);
  if (res.backendUnavailable || !res.data) {
    return {
      title: 'News | Maxx Business Media',
      description:
        'Read industry insights and event updates from Maxx Business Media, DIEMEX, IndiaMetExpo, and Fitness Fest.',
      openGraph: {
        title: 'News | Maxx Business Media',
        description:
          'Read industry insights and event updates from Maxx Business Media, DIEMEX, IndiaMetExpo, and Fitness Fest.',
        url: `/news/${slug}`,
      },
      twitter: {
        title: 'News | Maxx Business Media',
        description:
          'Read industry insights and event updates from Maxx Business Media.',
      },
    };
  }
  const title = res.data.metaTitle || `${res.data.title} | Maxx Business Media`;
  const description = res.data.description || res.data.excerpt || undefined;
  return {
    title,
    description,
    openGraph: {
      type: 'article',
      title,
      description,
      url: `/news/${slug}`,
      ...(res.data.image ? { images: [{ url: res.data.image, alt: res.data.title }] } : {}),
    },
    twitter: {
      title,
      description,
      ...(res.data.image ? { images: [res.data.image] } : {}),
    },
  };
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
