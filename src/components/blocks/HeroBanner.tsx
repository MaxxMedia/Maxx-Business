import Link from 'next/link';
import type { HeroBannerProps } from '@/lib/block-types';

export default function HeroBanner({
  id,
  fullHeight,
  borderBottomWhite,
  aspectRatioClass = '',
  alignFull,
  backgroundColor,
  videoSrc,
  image,
  overlayOpacity,
  wideCol,
  heading,
  subheading,
  description,
  cta,
}: HeroBannerProps) {
  const HeadingTag = heading ? (`h${heading.level}` as 'h1' | 'h2' | 'h3') : null;
  const SubheadingTag = subheading ? (`h${subheading.level}` as 'h2' | 'h3') : null;

  return (
    <section
      id={id}
      className={`relative isolate flex w-full items-center overflow-hidden pt-[7.563rem] pb-12 text-white xl:pt-28 xl:pb-12 ${
        fullHeight ? 'min-h-screen' : aspectRatioClass
      } ${borderBottomWhite ? 'border-b border-rapier-muted-border' : ''} ${
        alignFull ? 'mx-[calc(50%-50vw)] w-screen max-w-[100vw]' : ''
      }`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {(videoSrc || image) && (
        <div className="hero-banner__background absolute inset-0 z-0 h-full w-full">
          {videoSrc && (
            <video autoPlay muted loop playsInline className="h-full w-full object-cover">
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
          {image && (
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              srcSet={image.srcSet}
              sizes={image.sizes}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
              style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            />
          )}
          {overlayOpacity !== undefined && (
            <div
              className="absolute left-0 top-0 z-[1] h-full w-full bg-black"
              style={{ opacity: overlayOpacity }}
            />
          )}
        </div>
      )}

      <div className="site-container relative z-[2] flex flex-col justify-center">
        <div className="flex justify-center">
          <div className={`w-full text-center ${wideCol ? 'lg:w-5/6 2xl:w-3/4' : 'lg:w-5/6'}`}>
            <div className="flex flex-col items-center justify-center gap-5 xl:gap-8">
              {HeadingTag && heading && (
                <HeadingTag
                  className={`mb-0 text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[1.1] tracking-[-0.02em] ${
                    heading.className || ''
                  }`}
                  style={heading.color ? { color: heading.color } : undefined}
                >
                  {heading.text}
                </HeadingTag>
              )}
              {SubheadingTag && subheading && (
                <SubheadingTag
                  className={`mb-0 text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[1.2] tracking-[-0.02em] ${
                    subheading.className || ''
                  }`}
                  style={subheading.color ? { color: subheading.color } : undefined}
                >
                  {subheading.text}
                </SubheadingTag>
              )}
              {description && (
                <p className="mb-0 text-[clamp(1.25rem,3vw,2.35rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
                  {description}
                </p>
              )}
              {cta && (
                <Link
                  href={cta.href}
                  className="inline-block rounded-full border border-white px-6 py-[0.375rem] text-center text-[1.1875rem] text-white no-underline transition-colors hover:bg-white hover:text-black lg:px-8"
                >
                  {cta.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
