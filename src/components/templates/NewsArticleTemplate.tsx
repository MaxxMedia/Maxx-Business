'use client';

import Link from 'next/link';
import RichText from '@/components/RichText';
import type { NewsEntry } from '@/lib/site-data';

const SHARE_PLATFORMS = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/sharer/sharer.php',
    params: { u: 'u' } as Record<string, string>,
    icon: '/wp-content/themes/rapier-theme/assets/img/logos/facebook.svg',
  },
  {
    name: 'X',
    url: 'https://twitter.com/intent/tweet',
    params: { url: 'url', text: 'text' } as Record<string, string>,
    icon: '/wp-content/themes/rapier-theme/assets/img/logos/x.svg',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/shareArticle',
    params: { mini: 'mini', url: 'url', title: 'title' } as Record<string, string>,
    icon: '/wp-content/themes/rapier-theme/assets/img/logos/linkedin.svg',
  },
];

export default function NewsArticleTemplate({ post }: { post: NewsEntry }) {
  const handleShareClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platformUrl: string,
    paramsDef: Record<string, string>
  ) => {
    e.preventDefault();
    const values: Record<string, string> = {
      mini: 'true',
      u: window.location.href,
      url: window.location.href,
      title: document.title,
      text: document.title,
      via: 'Maxx Business Media ',
    };
    const query = Object.entries(paramsDef)
      .map(([k, paramName]) => (values[k] ? `${paramName}=${encodeURIComponent(values[k])}` : ''))
      .filter(Boolean)
      .join('&');
    const left = window.innerWidth / 2 - 300;
    const top = window.innerHeight / 2 - 250;
    window.open(
      `${platformUrl}?${query}`,
      'share_window',
      `width=600,height=500,top=${top},left=${left},resizing=yes,noopener,noreferrer`
    );
  };

  return (
    <main className="text-white">
      <article>
        {/* Hero */}
        <header className="relative flex min-h-[22rem] items-center overflow-hidden pt-[6.5rem] pb-[clamp(2.5rem,5vw,4rem)] md:min-h-[clamp(26rem,50vw,42rem)] md:pt-[clamp(7rem,10vw,8.5rem)]">
          {post.image && (
            <div className="absolute inset-0 aspect-video">
              <img
                src={post.image}
                alt={post.title}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
          )}
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(5,1,15,0.16),rgba(5,1,15,0.72)_58%,rgba(5,1,15,0.98)),radial-gradient(circle_at_top_right,rgba(103,19,210,0.4),transparent_30%)]" />
          <div className="site-container relative z-[2]">
            <div className="flex flex-col items-center justify-center text-center">
              <h1 className="m-0 mb-[1.15rem] text-[clamp(2rem,10vw,3rem)] font-bold text-white md:text-[clamp(2.5rem,4.2vw,4.5rem)]">
                {post.title}
              </h1>
              <div className="mb-[1.2rem] flex flex-wrap justify-center gap-[0.45rem]">
                <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-[0.7rem] py-[0.38rem] font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase text-white">
                  {post.badge}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-[0.35rem] text-[1rem] leading-[1.5] text-rapier-whitish">
                <time dateTime={post.dateIso}>{post.dateFormatted}</time>
              </div>
            </div>
          </div>
        </header>

        {/* Share bar */}
        <section className="relative z-[2] flex min-h-24 items-center justify-between bg-rapier-secondary px-6 py-5">
          <div className="site-container">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div />
              <div className="flex flex-wrap items-center gap-[0.65rem]" aria-label="Post social links">
                <span>Share </span>
                <a
                  href={`mailto:?body=https://Maxx Business Media .com/news/${post.slug}/`}
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  <img
                    src="/wp-content/themes/rapier-theme/assets/img/logos/mail.svg"
                    alt="Mail"
                    loading="lazy"
                    decoding="async"
                    className="block h-10 w-auto object-contain"
                  />
                </a>
                {SHARE_PLATFORMS.map((platform) => (
                  <a
                    key={platform.name}
                    href="#"
                    onClick={(e) => handleShareClick(e, platform.url, platform.params)}
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                  >
                    <img
                      src={platform.icon}
                      alt={platform.name}
                      loading="lazy"
                      decoding="async"
                      className="block h-10 w-auto object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Body & Sidebar */}
        <section className="bg-rapier-primary py-[clamp(2.5rem,5vw,4rem)] pb-[clamp(4rem,7vw,6rem)]">
          <div className="site-container">
            <div className="grid grid-cols-1 items-start gap-[clamp(2rem,3vw,3rem)] lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)]">
              <div className="min-w-0">
                <div className="rapier-article-prose text-[1rem] leading-[1.72] md:text-[1.1875rem] md:leading-[1.5]">
                  <RichText nodes={post.body} />
                </div>

                {/* Prev / All / Next Navigation */}
                <nav className="mt-12 pt-8" aria-label="Post navigation">
                  <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                    <div className="flex justify-start">
                      {post.prevPost && (
                        <Link
                          href={`/news/${post.prevPost.slug}`}
                          className="inline-flex items-center gap-[0.85rem] text-white/90 no-underline transition-all duration-200 hover:-translate-y-px hover:text-white"
                        >
                          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/40">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M14.5 5L7.5 12L14.5 19"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="text-[1.1rem] leading-[1.2] text-rapier-whitish">
                            Previous post
                          </span>
                        </Link>
                      )}
                    </div>

                    <div className="flex justify-start md:justify-center">
                      <Link
                        href="/news"
                        className="inline-flex min-h-14 w-full min-w-[14.5rem] items-center justify-center rounded-full border border-white/40 px-8 py-3 text-[1.1rem] text-white/90 no-underline transition-all duration-200 hover:-translate-y-px hover:border-white/80 hover:text-white md:w-auto"
                      >
                        View all posts
                      </Link>
                    </div>

                    <div className="flex justify-start md:justify-end">
                      {post.nextPost && (
                        <Link
                          href={`/news/${post.nextPost.slug}`}
                          className="inline-flex items-center gap-[0.85rem] text-white/90 no-underline transition-all duration-200 hover:-translate-y-px hover:text-white"
                        >
                          <span className="text-[1.1rem] leading-[1.2] text-rapier-whitish">
                            Next post
                          </span>
                          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/40">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M9.5 5L16.5 12L9.5 19"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                </nav>
              </div>

              {/* Sidebar Subscribe */}
              <aside className="static lg:sticky lg:top-28">
                <section className="m-0">
                  <div className="relative grid grid-cols-1 items-center gap-[1.1rem] overflow-hidden bg-rapier-blue px-6 py-7">
                    <div className="flex items-center justify-center" aria-hidden="true">
                      <img
                        src="/wp-content/uploads/2026/04/globe-1024x922.png"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </div>
                    <div className="grid gap-4">
                      <h2 className="m-0 mb-2 text-[clamp(2rem,2.8vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.04em] text-rapier-warm-yellow">
                        Subscribe and stay up to date
                      </h2>
                      <div className="mb-2" id="newsletter-subscribe-form">
                        <div
                          className="hs-form-html"
                          data-region="na1"
                          data-form-id="feeced22-5daa-4547-8c9f-160c756258c8"
                          data-portal-id="19610804"
                        />
                      </div>
                      <div className="text-[0.92rem] leading-[1.6] text-rapier-whitish [&_a]:font-bold [&_a]:text-white [&_a]:underline [&_h4]:mb-3 [&_h4]:text-[1.05rem] [&_h4]:leading-[1.35] [&_h4]:text-white">
                        <h4>No spam, we promise! You will only receive essential emails.</h4>
                        <p>
                          Maxx Business Media  uses the contact information you provide to us to contact you about
                          our products and services. You may unsubscribe from these communications at any
                          time. For information on how to unsubscribe, as well as our privacy practices and
                          commitment to protecting your privacy, please review our{' '}
                          <Link href="/privacy-policy">privacy policy</Link>.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </section>

        {/* Recommended Reading */}
        {post.relatedPosts.length > 0 && (
          <section className="bg-rapier-secondary py-[clamp(3.5rem,6vw,5rem)]">
            <div className="site-container">
              <div className="mb-[1.6rem]">
                <h2 className="m-0 text-[clamp(1.8rem,3vw,2.7rem)] font-semibold tracking-[-0.03em] text-white">
                  Recommended reading
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                {post.relatedPosts.map((card) => (
                  <article key={card.slug} className="h-full">
                    <Link
                      href={`/news/${card.slug}`}
                      className="flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-[linear-gradient(#05010f,#05010f),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border text-inherit no-underline transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-1 hover:border-rapier-light-pink/95 hover:bg-rapier-secondary hover:shadow-[0_18px_46px_rgba(0,0,0,0.32)]"
                    >
                      {card.image && (
                        <div className="relative overflow-hidden before:block before:pb-[61%]">
                          <img
                            src={card.image}
                            alt={card.title}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 block h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between gap-4 px-[1.55rem] py-[1.45rem]">
                        <div>
                          {card.badge && (
                            <div className="mb-4 flex flex-wrap gap-[0.45rem]">
                              <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-[0.78rem] py-[0.42rem] font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase text-white">
                                {card.badge}
                              </span>
                            </div>
                          )}
                          <h3 className="m-0 text-[inherit] font-semibold text-white">
                            {card.title}
                          </h3>
                        </div>
                        {card.dateFormatted && (
                          <div className="flex flex-wrap items-center gap-[0.35rem] text-[1rem] leading-[1.5] text-white/90">
                            <span>{card.dateFormatted}</span>
                          </div>
                        )}
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
