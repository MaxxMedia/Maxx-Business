import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsArticleTemplate from '@/components/templates/NewsArticleTemplate';
import { getNewsBySlug, NEWS } from '@/lib/site-data';

export function generateStaticParams() {
  return NEWS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.description || undefined,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) notFound();
  return <NewsArticleTemplate post={post} />;
}
