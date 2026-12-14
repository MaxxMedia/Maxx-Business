import Image from 'next/image';
import RichText from '@/components/RichText';
import type { SingleColumnBlockProps } from '@/lib/block-types';

export default function SingleColumnBlock({
  id,
  backgroundColor,
  bgSecondary,
  noPadding,
  pb24,
  whiteBorder,
  alignFull,
  maxWidth620,
  colWidth = 'full',
  justifyCenter,
  textCenter,
  showDivider,
  backgroundImage,
  overlayOpacity,
  content,
  children,
}: SingleColumnBlockProps) {
  const colWidthClass =
    colWidth === '8' ? 'lg:w-2/3' : colWidth === '10' ? 'lg:w-5/6' : 'w-full';

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${
        noPadding ? 'p-0' : 'py-8 lg:py-16 xl:py-20'
      } ${pb24 ? '!pb-6' : ''} ${
        whiteBorder ? 'border-t border-b-2 border-rapier-muted-border' : ''
      } ${bgSecondary ? 'bg-rapier-secondary' : ''} ${
        alignFull ? 'mx-[calc(50%-50vw)] w-screen max-w-[100vw]' : ''
      }`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {backgroundImage && (
        <div className="absolute left-0 top-0 z-0 h-full w-full">
          <Image
            src={backgroundImage.src}
            alt={backgroundImage.alt ?? ''}
            fill
            sizes="100vw"
            className="object-cover"
          />
          {overlayOpacity !== undefined && (
            <div
              className="absolute left-0 top-0 h-full w-full bg-black"
              style={{ opacity: overlayOpacity }}
            />
          )}
        </div>
      )}

      <div className="site-container">
        {showDivider && (
          <div className="mb-8 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
        )}
        <div className={`flex flex-wrap ${justifyCenter ? 'justify-center' : ''}`}>
          <div className={`relative z-[1] mb-[30px] w-full md:mb-0 ${colWidthClass}`}>
            <div
              className={`rapier-prose [&_p+p]:mt-4 ${
                maxWidth620 ? '[&>div]:max-w-[620px]' : ''
              } ${textCenter ? 'text-center' : ''}`}
            >
              {content ? <RichText nodes={content} /> : children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
