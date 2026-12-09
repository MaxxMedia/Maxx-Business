'use client';

import { useState } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface FaqItem {
  question: string;
  answer: RichSlot;
}

export interface FaqAccordionBlockProps {
  id?: string;
  heading?: string;
  items: FaqItem[];
}

export default function FaqAccordionBlock({
  id,
  heading = 'Frequently Asked Questions',
  items,
}: FaqAccordionBlockProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={id} className="site-container my-20">
      {heading && (
        <div className="mb-8 w-full">
          <h2 className="mb-8 text-center font-bold text-white">{heading}</h2>
        </div>
      )}

      <div className="mx-auto w-full md:w-5/6">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="mb-8 overflow-hidden rounded-[1em] border border-transparent bg-[linear-gradient(#000,#000),linear-gradient(135deg,#cc208e,#6713d2)] bg-origin-border py-6 [background-clip:padding-box,border-box]"
            >
              <h5 className="mb-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between border-0 bg-black px-8 py-0 text-left font-semibold text-white outline-none"
                >
                  <span className="w-full pr-4 text-left">{item.question}</span>
                  <span className="inline-flex h-[47px] w-[47px] shrink-0 items-center justify-center rounded-full border border-transparent bg-[linear-gradient(#000,#000),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border [background-clip:padding-box,border-box]">
                    <svg
                      width="47"
                      height="47"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    >
                      <path
                        d="M8 10L12 14L16 10"
                        stroke="white"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </h5>

              {isOpen && (
                <div className="mt-4 bg-black px-8 py-0 text-[0.875em] text-rapier-whitish [&_p:last-child]:mb-0">
                  <RichText nodes={item.answer} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
