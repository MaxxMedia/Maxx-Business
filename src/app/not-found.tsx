import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/seo';
import { PORTFOLIO } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Page Not Found | Maxx Business Media',
  description: 'The requested page could not be found on Maxx Business Media.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    title: 'Page Not Found | Maxx Business Media',
    description: 'The requested page could not be found on Maxx Business Media.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Not Found | Maxx Business Media',
    description: 'The requested page could not be found on Maxx Business Media.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function NotFound() {
  const featured = PORTFOLIO.slice(0, 3);

  return (
    <main className="overflow-hidden bg-maxx-primary text-white">
      <section className="bg-maxx-secondary pt-[116px] pb-[42px] lg:pt-[132px] lg:pb-[54px]">
        <div className="site-container">
          <div className="mb-5 max-w-[720px]">
            <h1 className="mb-[10px] text-[clamp(2.5rem,4vw,4.5rem)] font-bold leading-none text-white">
              Page not found
            </h1>
            <p className="mb-0 text-[1rem] leading-[1.5] text-maxx-light-white">
              The page you are looking for might have been moved or does not exist.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-block rounded-full border border-white px-6 py-2 text-white no-underline transition-colors hover:bg-white hover:text-black"
            >
              Return home
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-maxx-primary py-[46px] lg:py-[58px] lg:pb-[72px]">
        <div className="site-container">
          <div className="mb-8">
            <h2 className="mb-3 text-[clamp(2rem,3.2vw,3.5rem)] leading-[1.05] text-white">
              Explore our work
            </h2>
            <p className="mb-0 text-[1rem] leading-[1.5] text-maxx-light-white">
              Take a look at some of our recent case studies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="block h-full no-underline transition-transform duration-300 hover:-translate-y-[5px]"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-lg bg-maxx-secondary">
                  <div className="relative bg-[#111] after:block after:pb-[58%]">
                    <img
                      src={item.cardImage}
                      alt={item.cardAlt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 px-[18px] pb-[18px] pt-4">
                    <div className="mb-3 h-[3px] w-[54px] rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
                    <h3 className="m-0 text-[1rem] font-bold leading-[1.25] text-white lg:text-[1.125rem]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
