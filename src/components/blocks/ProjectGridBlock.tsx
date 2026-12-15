'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { ProjectCardItem } from '@/lib/block-types';
import { PORTFOLIO } from '@/lib/site-data';

export interface ProjectGridBlockProps {
  id?: string;
  backgroundColor?: string;
  isRelated?: boolean;
  heading?: string;
  introTitle?: string;
  introDescription?: string;
  terms?: string[];
  hasLoadMore?: boolean;
  cards: ProjectCardItem[];
}

export default function ProjectGridBlock({
  id,
  backgroundColor,
  isRelated,
  heading,
  introTitle,
  introDescription,
  terms = [],
  hasLoadMore,
  cards,
}: ProjectGridBlockProps) {
  const initialSlugs = cards.map((c) => c.slug);
  const [extraItems, setExtraItems] = useState<typeof PORTFOLIO>([]);
  const [exhausted, setExhausted] = useState(false);

  const handleLoadMore = () => {
    const shown = new Set([...initialSlugs, ...extraItems.map((i) => i.slug)]);
    const pool = PORTFOLIO.filter(
      (item) =>
        !shown.has(item.slug) &&
        (terms.length === 0 || terms.some((t) => item.categories.includes(t)))
    );
    const nextBatch = pool.slice(0, 3);
    setExtraItems((prev) => [...prev, ...nextBatch]);
    if (nextBatch.length < 3 || pool.length <= 3) {
      setExhausted(true);
    }
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
  };

  return (
    <section
      id={id}
      className={isRelated ? 'bg-rapier-secondary py-20' : 'py-12'}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        {heading && (
          <h2 className="mb-8 text-center text-[2.5rem] font-bold leading-[1.1] text-rapier-warm-yellow md:text-left md:text-[3.5rem]">
            {heading}
          </h2>
        )}

        {(introTitle || introDescription) && (
          <div className="mb-6 lg:mb-10 lg:w-2/3">
            {introTitle && (
              <h2 className="heading-1 mb-4 font-bold text-white xl:text-[3.624rem]">
                {introTitle}
              </h2>
            )}
            {introDescription && (
              <p className="heading-5 font-medium text-rapier-whitish xl:text-[1.313rem]">
                {introDescription}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div key={card.slug || `${card.title}-${card.image}`}>
              <Link
                href={`/portfolio/${card.slug}`}
                className="block h-full no-underline transition-transform duration-300 hover:-translate-y-[5px]"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[20px] border-[3px] border-rapier-tertiary bg-rapier-tertiary">
                  <div className="relative bg-[#111] after:block after:pb-[66%]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-8 pb-8 pt-6">
                    <div className="mb-6 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
                    <h3 className="m-0 text-[1.5rem] font-bold leading-[1.2] text-white lg:text-[1.856rem]">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}

          {extraItems.map((item) => (
            <div key={item.slug}>
              <Link
                href={`/portfolio/${item.slug}`}
                className="block h-full no-underline transition-transform duration-300 hover:-translate-y-[5px]"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[20px] border-[3px] border-rapier-tertiary bg-rapier-tertiary">
                  <div className="relative bg-[#111] after:block after:pb-[66%]">
                    <Image
                      src={item.cardImage}
                      alt={item.cardAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-8 pb-8 pt-6">
                    <div className="mb-6 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
                    <h3 className="m-0 text-[1.5rem] font-bold leading-[1.2] text-white lg:text-[1.856rem]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {isRelated && hasLoadMore && !exhausted && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              id="load-more-button"
              onClick={handleLoadMore}
              className="cursor-pointer rounded-full border border-white px-8 py-3 text-white transition-colors hover:bg-white hover:text-black"
            >
              More case studies
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
