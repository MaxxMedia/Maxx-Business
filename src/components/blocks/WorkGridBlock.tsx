'use client';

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

export interface WorkGridBlockProps {
  id?: string;
  backgroundColor?: string;
  heading?: string;
  description?: RichSlot;
  initialCategory?: string;
  filterSectors?: string[];
  filters?: { label: string; value: string }[];
  initialItems: { slug: string; title: string; cardImage: string; cardAlt: string }[];
}

export default function WorkGridBlock({
  id,
  backgroundColor,
  heading,
  description,
  initialCategory = 'all',
  filterSectors = [],
  filters = [],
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
      const matchesCat = !cat || cat === 'all' || item.categories.includes(cat);
      return matchesSector && matchesCat;
    });

  const matched = getFilteredPortfolio(activeCategory);

  const displayedItems = hasInteracted
    ? matched.slice(0, visibleCount).map((item) => ({
        slug: item.slug,
        title: item.title,
        cardImage: item.cardImage,
        cardAlt: item.cardAlt,
      }))
    : initialItems.slice(0, visibleCount);

  const showLoadMore = displayedItems.length < matched.length;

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
              <h2 className="mb-4 text-[2.25rem] font-bold text-rapier-warm-yellow md:text-[3.5rem]">
                {heading}
              </h2>
            )}
            {description && (!Array.isArray(description) || description.length > 0) && (
              <div className="mx-auto max-w-[1000px] leading-[1.6] text-rapier-light-white">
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
                      ? 'border-white bg-white text-rapier-primary'
                      : 'border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {displayedItems.map((item) => (
            <div key={item.slug} className="transition-opacity duration-400">
              <Link href={`/portfolio/${item.slug}`} className="group block no-underline">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-square">
                  <div className="relative h-full w-full overflow-hidden bg-rapier-primary">
                    {item.cardImage ? (
                      <img
                        src={item.cardImage}
                        alt={item.cardAlt}
                        loading="lazy"
                        decoding="async"
                        className="ajax-parallax absolute left-0 -top-6 h-[calc(100%+3rem)] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105 md:top-0 md:h-full md:rounded-none"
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
