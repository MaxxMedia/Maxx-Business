'use client';

import { useState } from 'react';

export interface ImageGalleryItem {
  src: string;
  alt: string;
  width?: string;
  height?: string;
  caption?: string;
}

export interface ImageGalleryBlockProps {
  id?: string;
  backgroundColor?: string;
  title?: string;
  subtitle?: string;
  items: ImageGalleryItem[];
}

export default function ImageGalleryBlock({
  id,
  backgroundColor,
  title,
  subtitle,
  items,
}: ImageGalleryBlockProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id={id}
      className="relative w-full py-10 md:py-[50px] lg:py-[50px]"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {(title || subtitle) && (
        <div className="site-container py-8">
          <div className="lg:w-2/3">
            {title && (
              <h2 className="mb-2 text-[1.5rem] font-bold leading-[1.2] text-white md:text-[1.75rem] lg:text-[3.62375rem]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="m-0 text-[0.8125rem] leading-[1.5] text-[#cdcdcd] md:text-[1.1875rem]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="w-full px-3">
        <div className="mx-auto block h-auto w-full gap-2 overflow-visible px-2 md:flex md:h-[300px] md:items-center md:gap-[0.375rem] md:overflow-hidden md:px-4 lg:h-[764px] lg:gap-2">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group relative mb-2 h-[200px] w-full cursor-pointer overflow-hidden rounded-lg transition-all duration-500 last:mb-0 sm:h-[250px] md:mb-0 md:h-[300px] md:flex-grow lg:h-[764px] ${
                  isActive
                    ? 'md:w-full before:bg-black/10'
                    : 'md:w-[120px] md:min-w-[80px] lg:w-[224px] before:bg-transparent'
                } before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:transition-colors before:duration-500`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.caption && (
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-[linear-gradient(0deg,rgba(0,0,0,0.85)_0,rgba(0,0,0,0.4)_70%,transparent)] px-4 py-3 text-[15px] font-semibold leading-[1.3] text-white sm:text-[18px] md:text-[22px] lg:overflow-hidden lg:whitespace-nowrap lg:text-[29.69px] ${
                        isActive ? 'block' : 'block md:hidden'
                      }`}
                    >
                      {item.caption}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
