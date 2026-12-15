'use client';

import Image from 'next/image';
import { useState } from 'react';
import RichText from '@/components/RichText';
import type { TwoColumnContentMediaProps } from '@/lib/block-types';

export default function TwoColumnContentMedia({
  id,
  backgroundColor,
  contentBackgroundColor,
  containedSplit,
  mediaLeft,
  media,
  content,
  children,
}: TwoColumnContentMediaProps) {
  const [embedActive, setEmbedActive] = useState(false);

  const contentOrder = mediaLeft ? 'lg:order-2' : 'lg:order-1';
  const mediaOrder = mediaLeft ? 'lg:order-1' : 'lg:order-2';

  const mediaElement = (
    <div
      className={`relative bg-black ${
        containedSplit
          ? 'min-h-[320px] overflow-hidden rounded-3xl md:h-[520px]'
          : 'h-full min-h-[400px] lg:min-h-full'
      }`}
    >
      {media.type === 'video-embed' && media.embedUrl ? (
        <div
          className={`relative h-full w-full cursor-pointer ${containedSplit ? 'overflow-hidden rounded-[inherit]' : ''}`}
          onClick={() => setEmbedActive(true)}
        >
          {embedActive ? (
            <iframe
              src={media.embedUrl}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              {media.src && (
                <Image
                  src={media.src}
                  alt={media.alt ?? ''}
                  fill
                  sizes={media.sizes || '(max-width: 991px) 100vw, 50vw'}
                  className="object-cover"
                />
              )}
              <button
                type="button"
                aria-label="Play video"
                className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 transition-transform duration-300 hover:scale-110"
              >
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="rgba(5,1,15,0.65)" stroke="white" strokeWidth="2" />
                  <path d="M33 26L56 40L33 54V26Z" fill="white" />
                </svg>
              </button>
            </>
          )}
        </div>
      ) : (
        <Image
          src={media.src}
          alt={media.alt ?? ''}
          fill
          sizes={media.sizes || '(max-width: 991px) 100vw, 50vw'}
          className={`object-cover ${
            media.parallaxSpeed ? 'parallax-img' : ''
          }`}
          data-speed={media.parallaxSpeed}
          suppressHydrationWarning={Boolean(media.parallaxSpeed)}
        />
      )}
    </div>
  );

  const contentElement = (
    <div
      className={`transition-colors duration-300 ${contentOrder}`}
      style={contentBackgroundColor ? { backgroundColor: contentBackgroundColor } : undefined}
    >
      <div
        className={
          containedSplit
            ? 'p-0'
            : mediaLeft
              ? 'px-6 py-8 lg:py-24 lg:pr-3 lg:pl-[6.875rem]'
              : 'px-6 py-8 sm:px-[calc((100%-518px)/2)] md:px-[calc((100%-698px)/2)] lg:px-[calc((100%-938px)/2)] lg:py-24 xl:py-24 xl:pr-3 xl:pl-[calc((100%-1118px)/2)] 2xl:pl-[calc((100%-1370px)/2)]'
        }
      >
        <div className="rapier-prose [&_h3:first-of-type]:mb-6 lg:[&_h3:first-of-type]:mb-8 [&_h3]:font-semibold [&_ul]:pl-6 [&_ul]:font-semibold">
          {content ? <RichText nodes={content} /> : children}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id={id}
      className="overflow-hidden"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {containedSplit ? (
        <div className="site-container py-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {contentElement}
            <div className={mediaOrder}>{mediaElement}</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {contentElement}
          <div className={mediaOrder}>{mediaElement}</div>
        </div>
      )}
    </section>
  );
}
