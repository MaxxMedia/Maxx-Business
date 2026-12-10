'use client';

import Link from 'next/link';
import { useState } from 'react';
import { fetchNewsPosts } from '@/lib/api';
import type { NewsEntry } from '@/lib/block-types';

export interface NewsletterSubscribePanelProps {
  imageSrc?: string;
  title?: string;
  formId?: string;
  portalId?: string;
  region?: string;
  noteHeading?: string;
}

export function NewsletterSubscribePanel({
  imageSrc = '/wp-content/uploads/2026/04/globe-1024x922.png',
  title = 'Subscribe and stay up to date',
  formId = 'feeced22-5daa-4547-8c9f-160c756258c8',
  portalId = '19610804',
  region = 'na1',
  noteHeading = 'No spam, we promise! You will only receive essential emails.',
}: NewsletterSubscribePanelProps) {
  return (
    <section className="mt-12">
      <div className="relative grid grid-cols-1 items-center gap-7 overflow-hidden bg-rapier-blue px-6 py-8 md:px-11 md:py-12 lg:grid-cols-[minmax(180px,280px)_minmax(0,1fr)] lg:gap-16">
        <div className="flex min-h-full items-center justify-center self-stretch" aria-hidden="true">
          <img
            src={imageSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className="-ml-[10%] block h-auto w-full max-w-full lg:ml-0 lg:w-[155%] lg:max-w-[155%]"
          />
        </div>

        <div className="max-w-[66rem]">
          <h2 className="m-0 mb-6 text-[clamp(1.9rem,9vw,2.7rem)] font-bold leading-[1.05] tracking-[-0.04em] text-rapier-warm-yellow md:text-[clamp(2.2rem,4vw,3.9rem)]">
            {title}
          </h2>

          <div className="horizontal-form" id="newsletter-subscribe-form">
            <div
              className="hs-form-html"
              data-region={region}
              data-form-id={formId}
              data-portal-id={portalId}
            />
          </div>

          <div className="max-w-[68rem] text-[1rem] text-rapier-whitish">
            <h4 className="mb-3 text-[clamp(1.15rem,1.6vw,1.55rem)] leading-[1.35] text-white">
              {noteHeading}
            </h4>
            <p className="m-0 mb-2.5">
              Maxx Business Media  uses the contact information you provide to us to contact you about our products and
              services. You may unsubscribe from these communications at any time. For information on how to
              unsubscribe, as well as our privacy practices and commitment to protecting your privacy, please
              review our{' '}
              <Link href="/privacy-policy" className="font-bold text-white underline">
                privacy policy.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface BlogListingBlockProps {
  featuredPost?: NewsEntry;
  initialPosts: NewsEntry[];
  initialPage?: number;
  hasMore?: boolean;
  categories?: string[];
  initialBadge?: string;
  initialSearch?: string;
  showNewsletter?: boolean;
}

function refreshScrollTrigger() {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  });
}

function NewsCardImage({ src, alt }: { src?: string; alt: string }) {
  if (src) {
    return (
      <div className="relative overflow-hidden before:block before:pb-[61%]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className="relative overflow-hidden bg-[linear-gradient(135deg,#262154_0%,#1e1a27_55%,#6713d2_100%)] before:block before:pb-[61%]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-25">
        <span className="font-[Mulish,sans-serif] text-sm font-semibold tracking-[0.22em] text-white uppercase">
          Maxx Business Media 
        </span>
      </div>
    </div>
  );
}

export default function BlogListingBlock({
  featuredPost,
  initialPosts,
  initialPage = 1,
  hasMore = false,
  categories = [],
  initialBadge = '',
  initialSearch = '',
  showNewsletter = true,
}: BlogListingBlockProps) {
  const [posts, setPosts] = useState<NewsEntry[]>(initialPosts);
  const [page, setPage] = useState<number>(initialPage);
  const [canLoadMore, setCanLoadMore] = useState<boolean>(hasMore);
  const [selectedBadge, setSelectedBadge] = useState<string>(initialBadge);
  const [searchInput, setSearchInput] = useState<string>(initialSearch);
  const [activeSearch, setActiveSearch] = useState<string>(initialSearch);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isFiltered = Boolean(selectedBadge || activeSearch);

  const runFilteredQuery = async (badge: string, search: string) => {
    setIsLoading(true);
    setErrorMsg(null);
    const filtered = Boolean(badge || search);
    const res = await fetchNewsPosts({
      page: 1,
      pageSize: 6,
      badge: badge || undefined,
      search: search || undefined,
      excludeSlug: filtered ? undefined : featuredPost?.slug,
    });
    setIsLoading(false);

    if (res.backendUnavailable || !res.data) {
      setErrorMsg('Unable to load news articles right now. Please try again shortly.');
      return;
    }

    setPosts(res.data.items);
    setPage(res.data.page);
    setCanLoadMore(res.data.hasNextPage);
    refreshScrollTrigger();
  };

  const handleCategoryClick = (badge: string) => {
    if (badge === selectedBadge && !isLoading) return;
    setSelectedBadge(badge);
    void runFilteredQuery(badge, activeSearch);
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setActiveSearch(trimmed);
    void runFilteredQuery(selectedBadge, trimmed);
  };

  const handleResetFilters = () => {
    setSelectedBadge('');
    setSearchInput('');
    setActiveSearch('');
    void runFilteredQuery('', '');
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || !canLoadMore) return;
    setIsLoadingMore(true);
    setErrorMsg(null);

    const nextPage = page + 1;
    const res = await fetchNewsPosts({
      page: nextPage,
      pageSize: 6,
      badge: selectedBadge || undefined,
      search: activeSearch || undefined,
      excludeSlug: isFiltered ? undefined : featuredPost?.slug,
    });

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
    <section className="text-white">
      <div className="site-container py-20">
        {/* Category filter pills & keyword search */}
        <div className="relative z-[1] mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => handleCategoryClick('')}
              className={`cursor-pointer rounded-full px-4 py-2 font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase tracking-wide transition-all duration-200 ${
                selectedBadge === ''
                  ? 'border border-transparent bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                  : 'border border-white/25 bg-rapier-secondary text-rapier-whitish hover:border-white/50 hover:text-white'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase tracking-wide transition-all duration-200 ${
                  selectedBadge === cat
                    ? 'border border-transparent bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                    : 'border border-white/25 bg-rapier-secondary text-rapier-whitish hover:border-white/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearchSubmit} className="flex w-full items-center gap-2 lg:w-auto">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search news articles"
              className="w-full rounded-full border border-white/25 bg-rapier-secondary px-4 py-2 text-[0.95rem] text-white placeholder:text-rapier-whitish/60 focus:border-rapier-purple focus:outline-none lg:w-64"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-full border border-white/35 bg-transparent px-5 py-2 text-[0.95rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Search
            </button>
            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="shrink-0 cursor-pointer rounded-full border border-rapier-warm-yellow/60 bg-transparent px-4 py-2 text-[0.875rem] font-medium text-rapier-warm-yellow transition-colors hover:bg-rapier-warm-yellow hover:text-black"
              >
                Reset
              </button>
            )}
          </form>
        </div>

        {errorMsg && (
          <div className="mb-8 rounded-2xl border border-rapier-lighter-pink/40 bg-rapier-secondary px-6 py-4 text-[1rem] text-white">
            {errorMsg}
          </div>
        )}

        {!isFiltered && featuredPost && (
          <article className="relative z-[1] mb-[clamp(2.75rem,5vw,4rem)]">
            <Link
              href={`/news/${featuredPost.slug}`}
              className="grid grid-cols-1 gap-6 overflow-hidden rounded-[1.2rem] border border-transparent bg-[linear-gradient(#05010f,#05010f),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border p-4 text-inherit no-underline shadow-[0_24px_60px_rgba(0,0,0,0.28)] transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 hover:border-rapier-whitish hover:shadow-[0_28px_72px_rgba(0,0,0,0.38)] md:p-[clamp(1.4rem,2.3vw,1.9rem)] lg:grid-cols-[minmax(0,1.03fr)_minmax(0,1fr)]"
            >
              <div className="flex min-h-full min-w-0 flex-col justify-between self-center">
                <div>
                  <div className="mb-[1.35rem] flex flex-wrap gap-[0.45rem]">
                    <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-[0.78rem] py-[0.42rem] font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase text-white">
                      {featuredPost.badge}
                    </span>
                  </div>
                  <h2 className="m-0 mb-[1.4rem] text-[clamp(1.55rem,2vw,2.75rem)] font-semibold text-white">
                    {featuredPost.title}
                  </h2>
                  <p className="m-0 mb-[2.3rem] text-rapier-whitish">
                    {featuredPost.excerpt}{' '}
                    <span className="ml-1 font-bold uppercase text-rapier-warm-yellow">Read more</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-[0.35rem] text-[1rem] leading-[1.5] text-white/90">
                  <span>{featuredPost.dateFormatted}</span>
                </div>
              </div>

              {featuredPost.image ? (
                <div className="relative min-h-full overflow-hidden rounded-2xl before:block before:pb-[70%]">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="relative min-h-full overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#262154_0%,#1e1a27_55%,#6713d2_100%)] before:block before:pb-[70%]"
                  aria-hidden="true"
                />
              )}
            </Link>
          </article>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 lg:gap-12">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-80 animate-pulse rounded-2xl border border-white/10 bg-rapier-secondary"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-rapier-secondary px-8 py-12 text-center">
            <h3 className="mb-3 text-white">No articles found</h3>
            <p className="mb-6 text-rapier-whitish">
              Try adjusting your category filter or search terms.
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="cursor-pointer rounded-full border border-white/45 bg-transparent px-6 py-2.5 text-[1rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Show all news
              </button>
            )}
          </div>
        ) : (
          <div className="relative z-[1] grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 lg:gap-12">
            {posts.map((post) => (
              <article key={post.slug} className="relative z-[1] h-full">
                <Link
                  href={`/news/${post.slug}`}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-[linear-gradient(#05010f,#05010f),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border text-inherit no-underline transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 hover:border-rapier-light-pink/95 hover:bg-rapier-secondary hover:shadow-[0_18px_46px_rgba(0,0,0,0.32)]"
                >
                  <NewsCardImage src={post.image} alt={post.title} />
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
        )}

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

      {showNewsletter && <NewsletterSubscribePanel />}
    </section>
  );
}
