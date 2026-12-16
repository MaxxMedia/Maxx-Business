'use client';

import { useState, type ReactNode } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface VacancyCard {
  employmentType?: string;
  content: RichSlot;
  applyButton?: ReactNode;
  applyHref?: string;
  applyLabel?: string;
  onApply?: () => void;
}

export interface VacanciesBlockProps {
  id?: string;
  title: string;
  description: RichSlot;
  hasToggle?: boolean;
  initiallyHidden?: boolean;
  filterOptions?: { value: string; label: string }[];
  cards: VacancyCard[];
}

export default function VacanciesBlock({
  id = 'vacancies',
  title,
  description,
  hasToggle = false,
  initiallyHidden = false,
  filterOptions = [],
  cards,
}: VacanciesBlockProps) {
  const [isHidden, setIsHidden] = useState(initiallyHidden);
  const [selectedType, setSelectedType] = useState('');

  const visibleCards = cards.filter(
    (card) => !selectedType || (card.employmentType || '') === selectedType
  );

  return (
    <section id={id} className="relative bg-maxx-blue text-white">
      <div className="site-container py-20">
        <div className="mb-8 text-center">
          <h2 className="m-0 mb-4 font-bold text-maxx-warm-yellow">{title}</h2>
          <div className="mx-auto mb-6 max-w-[42rem] text-white">
            <RichText nodes={description} />
          </div>
          {hasToggle && (
            <button
              type="button"
              aria-expanded={!isHidden}
              onClick={() => setIsHidden((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[1.5rem] border border-white bg-maxx-dark-blue px-8 py-[0.6rem] text-white transition-colors duration-200 hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxx-warm-yellow"
            >
              <span>{isHidden ? 'Show all vacancies' : 'Hide vacancies'}</span>
              <span className={`inline-flex transition-transform duration-200 ${isHidden ? 'rotate-180' : ''}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 15l-6-6-6 6" />
                </svg>
              </span>
            </button>
          )}
        </div>

        {filterOptions.length > 0 && !isHidden && (
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <label htmlFor="vacancies-filter" className="m-0 text-[1rem] font-medium text-white">
              Filter by employment type:
            </label>
            <select
              id="vacancies-filter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="cursor-pointer rounded-lg border border-white/40 bg-maxx-dark-blue py-2 pr-8 pl-3 text-[1rem] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxx-warm-yellow"
            >
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {!isHidden && (
          <div className="flex flex-col gap-5 transition-opacity duration-250">
            {visibleCards.map((card, idx) => (
              <article
                key={idx}
                className="overflow-hidden rounded-[1.1rem] border border-maxx-quaternary bg-maxx-dark-blue"
              >
                <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 md:flex-row md:items-end md:px-7 md:py-6">
                  <div className="w-full min-w-0 flex-1">
                    <div className="maxx-prose text-center md:text-left">
                      <RichText nodes={card.content} />
                    </div>
                  </div>
                  {card.applyButton ? (
                    card.applyButton
                  ) : card.onApply && card.applyLabel ? (
                    <button
                      type="button"
                      onClick={card.onApply}
                      className="inline-block cursor-pointer whitespace-nowrap rounded-[1.5rem] border-0 bg-white px-8 py-[0.6rem] text-[1rem] font-semibold text-maxx-blue transition-colors duration-200 hover:bg-maxx-light-white hover:text-[#1e1a42]"
                    >
                      {card.applyLabel}
                    </button>
                  ) : card.applyHref && card.applyLabel ? (
                    <a
                      href={card.applyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block whitespace-nowrap rounded-[1.5rem] bg-white px-8 py-[0.6rem] text-[1rem] font-semibold text-maxx-blue no-underline transition-colors duration-200 hover:bg-maxx-light-white hover:text-[#1e1a42]"
                    >
                      {card.applyLabel}
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
