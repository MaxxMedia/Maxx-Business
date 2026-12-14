'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { FullWidthMediaBlockProps } from '@/lib/block-types';

export default function FullWidthMediaBlock({
  id,
  backgroundColor,
  minHeight,
  whiteBorders,
  innerBorder,
  caption,
  mediaType,
  src,
  alt = '',
  width,
  height,
  srcSet,
  sizes,
  parallaxSpeed,
  poster,
  embedUrl,
  embedUrlAutoplay,
}: FullWidthMediaBlockProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [embedMounted, setEmbedMounted] = useState(Boolean(embedUrlAutoplay));
  const [playing, setPlaying] = useState(false);

  const isEmbed = mediaType === 'embed' || Boolean(embedUrl || embedUrlAutoplay);
  const isVideo = mediaType === 'video' && !isEmbed;

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = false;
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${minHeight ? 'min-h-[60vh]' : ''} ${
        whiteBorders ? 'border-y border-white' : ''
      }`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {innerBorder && (
        <div className="pointer-events-none absolute inset-[15px] z-[2] rounded-[2rem] border border-white md:inset-[30px]" />
      )}

      {caption && (
        <div className="absolute bottom-[15px] left-[15px] z-[3] max-w-[85%] text-[1rem] font-bold leading-[1.3] text-white md:bottom-[30px] md:left-[30px] md:max-w-[70%] md:text-[1.85rem]">
          {caption}
        </div>
      )}

      <div
        className={`${minHeight ? 'absolute inset-0' : 'relative w-full'} ${
          isVideo || isEmbed ? 'overflow-hidden' : ''
        } ${isEmbed ? 'aspect-video cursor-pointer' : ''}`}
        onClick={isEmbed ? () => setEmbedMounted(true) : isVideo ? toggleVideo : undefined}
      >
        {isEmbed && (
          <>
            {embedMounted ? (
              <iframe
                src={embedUrlAutoplay || embedUrl}
                className="absolute inset-0 h-full w-full border-0 object-cover"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                {poster && (
                  <div
                    className="absolute inset-0 bg-[#111] bg-cover bg-center"
                    style={{ backgroundImage: `url('${poster}')` }}
                  />
                )}
                <button
                  type="button"
                  aria-label="Play video"
                  className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 transition-opacity duration-200 hover:opacity-90"
                >
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="39" fill="rgba(5,1,15,0.65)" stroke="white" strokeWidth="2" />
                    <path d="M33 26L56 40L33 54V26Z" fill="white" />
                  </svg>
                </button>
              </>
            )}
          </>
        )}

        {isVideo && src && (
          <>
            <video
              ref={videoRef}
              playsInline
              poster={poster}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className={`block w-full object-cover object-center ${
                minHeight ? 'absolute inset-0 h-full' : 'h-auto'
              }`}
            >
              <source src={src} type="video/mp4" />
            </video>
            <button
              type="button"
              aria-label={playing ? 'Pause video' : 'Play video'}
              onClick={(e) => {
                e.stopPropagation();
                toggleVideo();
              }}
              className={`absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 transition-opacity duration-200 hover:opacity-90 ${
                playing ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="39" fill="rgba(5,1,15,0.65)" stroke="white" strokeWidth="2" />
                <path d="M33 26L56 40L33 54V26Z" fill="white" />
              </svg>
            </button>
          </>
        )}

        {mediaType === 'image' && src && (
          minHeight ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes || '100vw'}
              data-speed={parallaxSpeed}
              className={`object-cover ${parallaxSpeed ? 'parallax-img' : ''}`}
            />
          ) : (
            <Image
              src={src}
              alt={alt}
              width={Number(width) || 2048}
              height={Number(height) || 745}
              sizes={sizes || '100vw'}
              data-speed={parallaxSpeed}
              className="block h-auto w-full"
            />
          )
        )}
      </div>
    </section>
  );
}
