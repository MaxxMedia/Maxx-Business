import React from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

const BORDER_COLOR_MAP: Record<string, string> = {
  'border-rapier-primary': 'border-2 border-rapier-primary',
  'border-rapier-secondary': 'border-2 border-rapier-secondary',
  'border-rapier-tertiary': 'border-2 border-rapier-tertiary',
  'border-rapier-quaternary': 'border-2 border-rapier-quaternary',
  'border-rapier-quinary': 'border-2 border-rapier-quinary',
  'border-rapier-sepia': 'border-2 border-rapier-sepia',
  'border-rapier-whitish': 'border-2 border-rapier-whitish',
  'border-rapier-white': 'border-2 border-white',
  'border-rapier-light-white': 'border-2 border-rapier-light-white',
  'border-rapier-black': 'border-2 border-black',
  'border-rapier-purple': 'border-2 border-rapier-purple',
  'border-rapier-warm-yellow': 'border-2 border-rapier-warm-yellow',
  'border-rapier-light-teal': 'border-2 border-rapier-light-teal',
  'border-rapier-pink': 'border-2 border-rapier-pink',
  'border-rapier-blue': 'border-2 border-rapier-blue',
  'border-rapier-dark-blue': 'border-2 border-rapier-dark-blue',
  'border-rapier-teal': 'border-2 border-rapier-teal',
  'border-rapier-light-pink': 'border-2 border-rapier-light-pink',
  'border-rapier-lighter-pink': 'border-2 border-rapier-lighter-pink',
  'border-rapier-dark-purple': 'border-2 border-rapier-dark-purple',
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
                className="min-w-full flex-1 rounded-3xl border-2 border-[var(--card-color,#fdb913)] bg-rapier-primary p-8 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] sm:min-w-[200px] sm:flex-[1_1_calc(50%-0.75rem)] lg:flex-[1_1_0]"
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
              const borderTw = sec.borderClass
                ? BORDER_COLOR_MAP[sec.borderClass] || ''
                : sec.isGradientBorder
                  ? 'border-gradient-mask-company'
                  : '';

              return (
                <div
                  key={idx}
                  className={`relative z-[1] rounded-[1.25rem] p-8 sm:p-10 ${
                    sec.bgSecondary ? 'bg-rapier-secondary' : 'bg-transparent'
                  } ${borderTw}`}
                >
                  <div
                    className={`relative z-[1] text-white rapier-prose [&_p:last-child]:mb-0 ${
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
          <div className="mt-10 grid grid-cols-1 gap-8 rounded-[1.25rem] border border-rapier-gray-border p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-6">
            {textColumns.map((col, idx) => (
              <div
                key={idx}
                className="text-[1rem] leading-[1.8] text-white rapier-prose [&_p:last-child]:mb-0"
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
