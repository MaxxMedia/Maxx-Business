'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';
import { PORTFOLIO } from '@/lib/site-data';

const SECTOR_ID_MAP: Record<string, string> = {
  '33': 'pharmaceutical',
  '35': 'financial-services',
  '36': 'technology',
  '37': 'defence-and-aerospace',
  '38': 'automotive',
};

export interface WorkGridCardItem {
  slug: string;
  title: string;
  description?: string;
  eventDate?: string;
  location?: string;
  cardImage: string;
  cardAlt: string;
}

export interface WorkGridBlockProps {
  id?: string;
  backgroundColor?: string;
  heading?: string;
  description?: RichSlot;
  initialCategory?: string;
  filterSectors?: string[];
  filters?: { label: string; value: string }[];
  hideLoadMore?: boolean;
  initialItems: WorkGridCardItem[];
}

function EventCard({ item }: { item: WorkGridCardItem }) {
  const [expanded, setExpanded] = useState(false);
  const hasRichDetails = Boolean(item.description || item.eventDate || item.location);

  if (!hasRichDetails) {
    return (
      <div className="transition-opacity duration-400">
        <Link href={`/portfolio/${item.slug}`} className="group block no-underline">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-square">
            <div className="relative h-full w-full overflow-hidden bg-maxx-primary">
              {item.cardImage ? (
                <Image
                  src={item.cardImage}
                  alt={item.cardAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="ajax-parallax object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-[linear-gradient(135deg,#05010f,#262154)]" />
              )}
            </div>
            <div className="absolute left-0 top-0 flex h-full w-full flex-col items-start justify-end p-8">
              <div className="mb-4 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
              <h3 className="m-0 mb-[1.2rem] text-left text-[1.5rem] font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] md:text-[1.75rem]">
                {item.title}
              </h3>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  const desc = item.description ?? '';
  const isLong = desc.length > 140;
  const shownDesc = isLong && !expanded ? `${desc.slice(0, 140).trimEnd()}…` : desc;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-maxx-secondary shadow-sm transition-all duration-300 hover:border-maxx-purple/60 hover:shadow-xl">
      <Link href={`/portfolio/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-maxx-primary">
        {item.cardImage ? (
          <Image
            src={item.cardImage}
            alt={item.cardAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,#05010f,#262154)]" />
        )}
        <div className="absolute inset-0 bg-black/15 opacity-0 transition group-hover:opacity-100" />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 text-xl font-semibold leading-snug text-white">{item.title}</h3>

        {desc && (
          <div>
            <p className="mb-0 text-sm leading-relaxed text-maxx-whitish">{shownDesc}</p>
            {isLong && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-2 cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-maxx-warm-yellow hover:underline"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}

        {(item.eventDate || item.location) && (
          <div className="mt-auto space-y-2 pt-6 text-sm text-maxx-whitish/80">
            {item.eventDate && (
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-maxx-warm-yellow"
                  aria-hidden="true"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                </svg>
                <span>{item.eventDate}</span>
              </div>
            )}
            {item.location && (
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-maxx-warm-yellow"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{item.location}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <Link
        href={`/portfolio/${item.slug}`}
        className="flex items-center justify-between border-t border-white/15 px-6 py-4 font-medium text-white no-underline transition-all hover:bg-maxx-dark-purple hover:text-white"
      >
        <span>View Event Details</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
      </Link>
    </article>
  );
}

export default function WorkGridBlock({
  id,
  backgroundColor,
  heading,
  description,
  initialCategory = 'all',
  filterSectors = [],
  filters = [],
  hideLoadMore = false,
  initialItems,
}: WorkGridBlockProps) {
  const sectorSlugs = filterSectors.map((idStr) => SECTOR_ID_MAP[idStr] || idStr).filter(Boolean);

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(initialItems.length || 10);

  const getFilteredPortfolio = (cat: string) =>
    PORTFOLIO.filter((item) => {
      const matchesSector =
        sectorSlugs.length === 0 || sectorSlugs.some((s) => item.sectors.includes(s));
      const matchesCat =
        !cat || cat === 'all' ? item.categories.length > 0 : item.categories.includes(cat);
      return matchesSector && matchesCat;
    });

  const matched = getFilteredPortfolio(activeCategory);

  const displayedItems: WorkGridCardItem[] = hasInteracted
    ? matched.slice(0, visibleCount).map((item) => ({
        slug: item.slug,
        title: item.title,
        description: item.description,
        eventDate: item.eventDate,
        location: item.location,
        cardImage: item.cardImage,
        cardAlt: item.cardAlt,
      }))
    : initialItems.slice(0, visibleCount);

  const showLoadMore = !hideLoadMore && displayedItems.length < matched.length;
  const usesRichCards = displayedItems.some(
    (item) => Boolean(item.description || item.eventDate || item.location),
  );

  const handleFilterClick = (cat: string) => {
    setHasInteracted(true);
    setActiveCategory(cat);
    setVisibleCount(10);
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  };

  const handleLoadMore = () => {
    setHasInteracted(true);
    setVisibleCount((prev) => prev + 4);
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  };

  return (
    <section
      id={id}
      className="py-12 text-white"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        {(heading || description) && (
          <div className="mb-10 text-center">
            {heading && (
              <h2 className="mb-4 text-[2.25rem] font-bold text-maxx-warm-yellow md:text-[3.5rem]">
                {heading}
              </h2>
            )}
            {description && (!Array.isArray(description) || description.length > 0) && (
              <div className="mx-auto max-w-[1000px] leading-[1.6] text-maxx-light-white">
                <RichText nodes={description} />
              </div>
            )}
          </div>
        )}

        {filters.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {filters.map((btn) => {
              const isActive = activeCategory === btn.value;
              return (
                <button
                  key={btn.value}
                  type="button"
                  onClick={() => handleFilterClick(btn.value)}
                  className={`cursor-pointer rounded-[50px] border px-6 py-2 text-[0.9rem] transition-all duration-300 ${
                    isActive
                      ? 'border-white bg-white text-maxx-primary'
                      : 'border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        )}

        <div
          className={
            usesRichCards
              ? 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid grid-cols-1 gap-8 md:grid-cols-2'
          }
        >
          {displayedItems.map((item) => (
            <EventCard key={item.slug} item={item} />
          ))}
        </div>

        {showLoadMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="cursor-pointer rounded-full border border-white px-8 py-3 text-[1.125rem] text-white transition-colors hover:bg-white hover:text-black"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
