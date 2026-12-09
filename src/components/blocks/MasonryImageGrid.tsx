import RichText from '@/components/RichText';
import type { MasonryImageGridProps, MasonryItem } from '@/lib/block-types';

function renderColumn(items: MasonryItem[], side: 'left' | 'right') {
  return items.map((item, idx) => {
    const offsetClass =
      side === 'left' && item.breakout
        ? idx === 0
          ? 'lg:max-xl:-mt-[25rem] xl:-mt-[20rem]'
          : ''
        : side === 'right'
          ? item.breakout
            ? 'lg:-mt-20 lg:pb-12 last:lg:pb-0'
            : 'lg:-mt-12 lg:pb-12 last:lg:pb-0'
          : '';

    const breakoutMediaClass = item.breakout
      ? side === 'left'
        ? 'lg:ml-[calc(-30vw+50%-24px)] lg:rounded-l-none'
        : 'lg:mr-[calc(-30vw+50%-24px)] lg:rounded-r-none'
      : '';

    return (
      <div
        key={idx}
        className={`relative mb-4 last:mb-0 ${item.breakout ? 'z-0' : 'z-[1]'} ${offsetClass}`}
        style={item.offsetTop ? { marginTop: item.offsetTop } : undefined}
      >
        <div className={`relative mb-4 last:mb-0 ${item.noCaption ? 'pb-10' : ''}`}>
          {item.type === 'embed' ? (
            <div className={`overflow-hidden rounded-[20px] ${breakoutMediaClass}`}>
              <div className="aspect-video w-full">
                <iframe
                  src={item.src}
                  className="h-full w-full rounded-[20px] border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ) : (
            <div
              className={`relative overflow-hidden rounded-[20px] bg-[#111] after:block after:pb-[65%] ${breakoutMediaClass}`}
            >
              <img
                src={item.src}
                alt={item.alt ?? ''}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                data-speed={item.parallaxSpeed}
                className={`absolute left-0 -top-[5%] h-[120%] w-full object-cover will-change-transform ${
                  item.parallaxSpeed ? 'parallax-img' : ''
                }`}
              />
            </div>
          )}

          {item.caption && (!Array.isArray(item.caption) || item.caption.length > 0) && (
            <div className="mt-4 pb-4 text-rapier-light-teal">
              <RichText nodes={item.caption} />
            </div>
          )}
        </div>
      </div>
    );
  });
}

export default function MasonryImageGrid({
  id,
  backgroundColor,
  heading,
  introTitle,
  introTagline,
  introBody,
  items,
}: MasonryImageGridProps) {
  const leftItems = items.filter((i) => i.side === 'left');
  const rightItems = items.filter((i) => i.side === 'right');

  return (
    <section
      id={id}
      className="relative overflow-hidden p-0"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container pt-20">
        {heading && (
          <h2 className="mb-0 text-center text-[2.25rem] font-bold leading-[1.1] text-rapier-warm-yellow lg:text-[clamp(2rem,5vw,3.5rem)]">
            {heading}
          </h2>
        )}

        {(introTitle || introTagline || introBody) && (
          <div className="grid grid-cols-1 gap-8 pb-8 lg:grid-cols-2">
            <div>
              {introTitle && <h4 className="text-rapier-warm-yellow">{introTitle}</h4>}
              {introTagline && (
                <p className="mb-8 text-[clamp(1.75rem,4.5vw,3.125rem)] font-medium leading-[1.2]">
                  {introTagline}
                </p>
              )}
            </div>
            {introBody && (
              <div className="rapier-prose">
                <RichText nodes={introBody} />
              </div>
            )}
          </div>
        )}

        <div className={heading ? 'mt-10 lg:max-xl:mt-[25rem] xl:mt-[20rem]' : 'mt-10 lg:mt-16'}>
          <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-2">
            <div>{renderColumn(leftItems, 'left')}</div>
            <div className="flex flex-col">{renderColumn(rightItems, 'right')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
