'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NEWS, type NewsEntry } from '@/lib/site-data';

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
              Rapiergroup uses the contact information you provide to us to contact you about our products and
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
  showNewsletter?: boolean;
}

export default function BlogListingBlock({
  featuredPost,
  initialPosts,
  showNewsletter = true,
}: BlogListingBlockProps) {
  const pool = featuredPost ? NEWS.filter((p) => p.slug !== featuredPost.slug) : NEWS;
  const [extraPosts, setExtraPosts] = useState<NewsEntry[]>([]);

  const shownSlugs = new Set([
    ...initialPosts.map((p) => p.slug),
    ...extraPosts.map((p) => p.slug),
  ]);
  const remaining = pool.filter((p) => !shownSlugs.has(p.slug));
  const displayedPosts = [...initialPosts, ...extraPosts];

  const handleLoadMore = () => {
    setExtraPosts((prev) => [...prev, ...remaining.slice(0, 6)]);
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  };

  return (
    <section className="text-white">
      <div className="site-container py-20">
        {featuredPost && (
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

              <div className="relative min-h-full overflow-hidden rounded-2xl before:block before:pb-[70%]">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </Link>
          </article>
        )}

        <div className="relative z-[1] grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 lg:gap-12">
          {displayedPosts.map((post) => (
            <article key={post.slug} className="relative z-[1] h-full">
              <Link
                href={`/news/${post.slug}`}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-[linear-gradient(#05010f,#05010f),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border text-inherit no-underline transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 hover:border-rapier-light-pink/95 hover:bg-rapier-secondary hover:shadow-[0_18px_46px_rgba(0,0,0,0.32)]"
              >
                <div className="relative overflow-hidden before:block before:pb-[61%]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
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

        {remaining.length > 0 && (
          <div className="relative z-[1] mt-12 text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex min-w-[9rem] cursor-pointer justify-center rounded-full border border-white/45 bg-transparent px-7 py-[0.85rem] text-[1.05rem] font-medium text-white transition-all duration-250 hover:border-white/70 hover:bg-white/8"
            >
              Load more
            </button>
          </div>
        )}
      </div>

      {showNewsletter && <NewsletterSubscribePanel />}
    </section>
  );
}
