import React from 'react';
import RichText from '@/components/RichText';
import type { ServiceGridBlockProps } from '@/lib/block-types';

export default function ServiceGridBlock({
  id,
  backgroundColor,
  heading,
  headingColor,
  intro,
  itemBg = '#000',
  sectionPaddingTop,
  sectionPaddingBottom,
  containerPaddingTopLg,
  items,
}: ServiceGridBlockProps) {
  const sectionVars = {
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(sectionPaddingTop ? { '--section-padding-top': sectionPaddingTop } : {}),
    ...(sectionPaddingBottom ? { '--section-padding-bottom': sectionPaddingBottom } : {}),
    ...(containerPaddingTopLg ? { '--container-padding-top-lg': containerPaddingTopLg } : {}),
    ...(headingColor ? { '--heading-color': headingColor } : {}),
    '--item-bg': itemBg,
  } as React.CSSProperties;

  return (
    <section
      id={id}
      className="pt-[var(--section-padding-top,2rem)] pb-[var(--section-padding-bottom,2rem)]"
      style={sectionVars}
    >
      <div className="site-container lg:pt-[var(--container-padding-top-lg,3rem)]">
        {heading && (
          <h2 className="mb-12 text-center font-bold text-[var(--heading-color,inherit)]">
            {heading}
          </h2>
        )}
        {intro && (!Array.isArray(intro) || intro.length > 0) && (
          <div className="mb-10 text-center [&_p:last-of-type]:mb-0">
            <RichText nodes={intro} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="relative h-full rounded-[12px] border-2 border-transparent bg-[linear-gradient(var(--item-bg,#000),var(--item-bg,#000)),linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] bg-origin-border px-4 py-6 transition-all duration-300 [background-clip:padding-box,border-box] hover:-translate-y-[5px]"
            >
              <div className="m-0 rapier-prose [&_h1]:mb-4 [&_h2]:mb-4 [&_h3]:mb-4 [&_h4]:mb-4 [&_h5]:mb-4 [&_h6]:mb-4">
                <RichText nodes={item.content} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
