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
      title: 'News - Maxx Business Media ',
    };
  }
  return {
    title: res.data.metaTitle,
    description: res.data.description || undefined,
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
