import React from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

const BORDER_COLOR_MAP: Record<string, string> = {
  'border-maxx-primary': 'border-2 border-maxx-primary',
  'border-maxx-secondary': 'border-2 border-maxx-secondary',
  'border-maxx-tertiary': 'border-2 border-maxx-tertiary',
  'border-maxx-quaternary': 'border-2 border-maxx-quaternary',
  'border-maxx-quinary': 'border-2 border-maxx-quinary',
  'border-maxx-sepia': 'border-2 border-maxx-sepia',
  'border-maxx-whitish': 'border-2 border-maxx-whitish',
  'border-maxx-white': 'border-2 border-white',
  'border-maxx-light-white': 'border-2 border-maxx-light-white',
  'border-maxx-black': 'border-2 border-black',
  'border-maxx-purple': 'border-2 border-maxx-purple',
  'border-maxx-warm-yellow': 'border-2 border-maxx-warm-yellow',
  'border-maxx-light-teal': 'border-2 border-maxx-light-teal',
  'border-maxx-pink': 'border-2 border-maxx-pink',
  'border-maxx-blue': 'border-2 border-maxx-blue',
  'border-maxx-dark-blue': 'border-2 border-maxx-dark-blue',
  'border-maxx-teal': 'border-2 border-maxx-teal',
  'border-maxx-light-pink': 'border-2 border-maxx-light-pink',
  'border-maxx-lighter-pink': 'border-2 border-maxx-lighter-pink',
  'border-maxx-dark-purple': 'border-2 border-maxx-dark-purple',
};

export interface CompanyTimelineCard {
  year: string;
  color?: string;
  description: RichSlot;
}

export interface CompanyHistoryCard {
  borderClass?: string;
  isGradientBorder?: boolean;
  bgSecondary?: boolean;
  flexWithBtn?: boolean;
  content: RichSlot;
}

export interface CompanyHistoryBlockProps {
  id?: string;
  backgroundColor?: string;
  variant?: 'py4' | 'pb3' | 'default';
  timelineCards?: CompanyTimelineCard[];
  sections?: CompanyHistoryCard[];
  textColumns?: RichSlot[];
}

export default function CompanyHistoryBlock({
  id,
  backgroundColor,
  variant = 'default',
  timelineCards = [],
  sections = [],
  textColumns = [],
}: CompanyHistoryBlockProps) {
  const paddingCls =
    variant === 'py4' ? 'py-16' : variant === 'pb3' ? 'pb-12' : 'py-10';

  return (
    <section
      id={id}
      className={`relative text-white ${paddingCls}`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container py-4">
        {timelineCards.length > 0 && (
          <div className="mb-12 flex flex-wrap justify-center gap-6 lg:flex-nowrap lg:items-stretch lg:justify-between lg:gap-8">
            {timelineCards.map((card, idx) => (
              <div
                key={idx}
                className="min-w-full flex-1 rounded-3xl border-2 border-[var(--card-color,#fdb913)] bg-maxx-primary p-8 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] sm:min-w-[200px] sm:flex-[1_1_calc(50%-0.75rem)] lg:flex-[1_1_0]"
                style={card.color ? ({ '--card-color': card.color } as React.CSSProperties) : undefined}
              >
                <div className="mb-4 text-[2rem] font-bold leading-[1.2] text-[var(--card-color,#fdb913)] sm:text-[clamp(1.5rem,2vw,2.32rem)]">
                  {card.year}
                </div>
                <div className="text-[clamp(1rem,2vw,1.3125rem)] leading-[1.6] text-white">
                  <RichText nodes={card.description} />
                </div>
              </div>
            ))}
          </div>
        )}

        {sections.length > 0 && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {sections.map((sec, idx) => {
              const borderTw = sec.isGradientBorder
                ? 'border-gradient-mask-company'
                : sec.borderClass
                  ? BORDER_COLOR_MAP[sec.borderClass] || ''
                  : '';

              return (
                <div
                  key={idx}
                  className={`relative z-[1] rounded-[1.25rem] p-8 sm:p-10 ${
                    sec.bgSecondary ? 'bg-maxx-secondary' : 'bg-transparent'
                  } ${borderTw}`}
                >
                  <div
                    className={`relative z-[1] text-white maxx-prose [&_p:last-child]:mb-0 ${
                      sec.flexWithBtn ? 'flex flex-wrap items-center justify-start gap-4' : ''
                    }`}
                  >
                    <RichText nodes={sec.content} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {textColumns.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 rounded-[1.25rem] border border-maxx-gray-border p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-6">
            {textColumns.map((col, idx) => (
              <div
                key={idx}
                className="text-[1rem] leading-[1.8] text-white maxx-prose [&_p:last-child]:mb-0"
              >
                <RichText nodes={col} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
