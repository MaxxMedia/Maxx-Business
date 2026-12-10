'use client';

import Link from 'next/link';
import { useState } from 'react';
import HeroBanner from '@/components/blocks/HeroBanner';
import { NewsletterSubscribePanel } from '@/components/blocks/BlogListingBlock';
import { fetchNewsPosts } from '@/lib/api';
import type { NewsEntry } from '@/lib/block-types';

interface NewsPaginatedTemplateProps {
  initialPosts: NewsEntry[];
  currentPage: number;
  hasMore: boolean;
}

function refreshScrollTrigger() {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  });
}

export default function NewsPaginatedTemplate({
  initialPosts,
  currentPage,
  hasMore,
}: NewsPaginatedTemplateProps) {
  const [posts, setPosts] = useState<NewsEntry[]>(initialPosts);
  const [page, setPage] = useState<number>(currentPage);
  const [canLoadMore, setCanLoadMore] = useState<boolean>(hasMore);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoadMore = async () => {
    if (isLoadingMore || !canLoadMore) return;
    setIsLoadingMore(true);
    setErrorMsg(null);

    const nextPage = page + 1;
    const res = await fetchNewsPosts({ page: nextPage, pageSize: 6 });

    setIsLoadingMore(false);

    if (res.backendUnavailable || !res.data) {
      setErrorMsg('Unable to load more articles right now. Please try again shortly.');
      return;
    }

    setPosts((prev) => {
      const seen = new Set(prev.map((item) => item.slug));
      const appended = res.data!.items.filter((item) => !seen.has(item.slug));
      return [...prev, ...appended];
    });
    setPage(res.data.page);
    setCanLoadMore(res.data.hasNextPage);
    refreshScrollTrigger();
  };

  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg',
          alt: 'Sibos closing event',
          width: '2072',
          height: '1000',
          srcSet: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{
          level: 1,
          text: 'News & insights',
        }}
      />

      <section className="text-white">
        <div className="site-container py-20">
          {errorMsg && (
            <div className="mb-8 rounded-2xl border border-rapier-lighter-pink/40 bg-rapier-secondary px-6 py-4 text-[1rem] text-white">
              {errorMsg}
            </div>
          )}

          <div className="relative z-[1] grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 lg:gap-12">
            {posts.map((post) => (
              <article key={post.slug} className="relative z-[1] h-full">
                <Link
                  href={`/news/${post.slug}`}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-[linear-gradient(#05010f,#05010f),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border text-inherit no-underline transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 hover:border-rapier-light-pink/95 hover:bg-rapier-secondary hover:shadow-[0_18px_46px_rgba(0,0,0,0.32)]"
                >
                  {post.image ? (
                    <div className="relative overflow-hidden before:block before:pb-[61%]">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="relative overflow-hidden bg-[linear-gradient(135deg,#262154_0%,#1e1a27_55%,#6713d2_100%)] before:block before:pb-[61%]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex flex-1 flex-col gap-4 px-[1.55rem] py-[1.45rem]">
                    <div className="flex flex-wrap gap-[0.45rem]">
                      <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-[0.78rem] py-[0.42rem] font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase text-white">
                        {post.badge}
                      </span>
                    </div>
                    <h4 className="m-0 font-semibold text-white">{post.title}</h4>
                    <div className="mt-auto flex flex-wrap items-center gap-[0.35rem] text-[1rem] leading-[1.5] text-white/90">
                      <span>{post.dateFormatted}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {canLoadMore && (
            <div className="relative z-[1] mt-12 text-center">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="inline-flex min-w-[9rem] cursor-pointer justify-center rounded-full border border-white/45 bg-transparent px-7 py-[0.85rem] text-[1.05rem] font-medium text-white transition-all duration-250 hover:border-white/70 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoadingMore ? 'Loading...' : 'Load more'}
              </button>
            </div>
          )}
        </div>

        <NewsletterSubscribePanel />
      </section>
    </main>
  );
}
