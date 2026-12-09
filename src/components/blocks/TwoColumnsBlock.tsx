import RichText from '@/components/RichText';
import type {
  CommitmentBlockProps,
  FullwidthSplitBlockProps,
  TwoColumnsBlockProps,
} from '@/lib/block-types';

export function CommitmentBlock({
  id,
  backgroundColor,
  iconWide,
  subheading,
  heading,
  body,
  cardTitle,
  cardGlowing = true,
  commitments,
}: CommitmentBlockProps) {
  return (
    <section
      id={id}
      className="overflow-hidden py-6 md:py-8 lg:py-12"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        {subheading && (
          <h4 className="heading-4 mb-6 font-semibold tracking-[0.02em] text-rapier-warm-yellow">
            {subheading}
          </h4>
        )}
        <div className="grid grid-cols-1 items-stretch gap-y-6 lg:grid-cols-2 lg:gap-x-10">
          <div className="relative z-[2] flex">
            <div>
              <h1 className="mb-6 font-bold leading-[1.2] text-white lg:mb-8">{heading}</h1>
              <div className="rapier-prose">
                <RichText nodes={body} />
              </div>
            </div>
          </div>

          <div className="relative flex items-start">
            <div
              className={`relative z-[1] w-full rounded-2xl p-5 md:rounded-[1.2rem] md:p-6 lg:rounded-[1.275rem] lg:p-8 ${
                cardGlowing
                  ? 'border-2 border-transparent bg-[linear-gradient(#000,#000),linear-gradient(to_bottom_right,rgba(232,77,155,0.9),rgba(124,58,237,0.6))] bg-origin-border [background-clip:padding-box,border-box]'
                  : 'bg-rapier-secondary'
              }`}
            >
              <h3 className="heading-3 mb-4 font-semibold text-rapier-teal md:mb-5">
                {cardTitle}
              </h3>
              <ul className="m-0 list-none p-0">
                {commitments.map((item, idx) => (
                  <li
                    key={idx}
                    className="mb-4 flex items-center gap-3 text-rapier-whitish last:mb-0 md:mb-5 md:gap-4"
                  >
                    <div className={`shrink-0 ${iconWide ? 'w-[80px] sm:w-[120px]' : 'w-[80px]'}`}>
                      <img
                        src={item.iconSrc}
                        alt={item.iconAlt}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1 rapier-prose [&_p:last-child]:mb-0">
                      <RichText nodes={item.content} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FullwidthSplitBlock({
  id,
  backgroundColor,
  image,
  heading,
  body,
}: FullwidthSplitBlockProps) {
  return (
    <section
      id={id}
      className="w-full max-w-full overflow-hidden p-0"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="grid min-h-0 grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[300px] max-h-[min(60vh,700px)] overflow-hidden bg-black lg:min-h-full lg:max-h-none">
          <img
            src={image.src}
            alt={image.alt}
            srcSet={image.srcSet}
            sizes={image.sizes}
            loading="lazy"
            decoding="async"
            className={`block h-full min-h-[300px] w-full object-cover lg:min-h-full ${
              image.parallaxSpeed ? 'parallax-img' : 'max-h-[min(60vh,700px)] lg:max-h-none'
            }`}
            data-speed={image.parallaxSpeed}
          />
        </div>

        <div className="flex items-center py-10 pr-6 pl-10 md:pr-[calc(50vw-360px)] lg:pr-[calc(50vw-480px)] xl:pr-[calc(50vw-570px)] 2xl:pr-[calc(50vw-696px)]">
          <div className="w-full">
            {heading && (!Array.isArray(heading) || heading.length > 0) && (
              <div className="mb-4">
                <RichText nodes={heading} />
              </div>
            )}
            <div className="rapier-prose leading-[1.6] text-white [&_a]:font-semibold [&_a]:text-rapier-warm-yellow [&_a:hover]:underline [&_p:last-child]:mb-0">
              <RichText nodes={body} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TwoColumnsBlock({
  id,
  backgroundColor,
  whiteBorder,
  pt5,
  pb3,
  alignFull,
  showDivider,
  leftContent,
  rightContent,
  leftNoMarginBottom,
  rightNoMarginBottom,
  leftChildren,
  rightChildren,
}: TwoColumnsBlockProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${pt5 ? 'pt-20 pb-5' : 'py-5'} ${
        pb3 ? 'pb-12' : ''
      } ${whiteBorder ? 'border-t border-b-2 border-rapier-muted-border' : ''} ${
        alignFull ? 'mx-[calc(50%-50vw)] w-screen max-w-[100vw]' : ''
      }`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        {showDivider && (
          <div className="mb-8 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
        )}
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
          <div className="relative z-[1] mb-[30px] md:mb-0">
            <div className={`rapier-prose ${leftNoMarginBottom ? '[&_p]:mb-0' : ''}`}>
              {leftContent ? <RichText nodes={leftContent} /> : leftChildren}
            </div>
          </div>
          <div className="relative z-[1] mb-[30px] md:mb-0">
            <div className={`rapier-prose ${rightNoMarginBottom ? '[&_p]:mb-0' : ''}`}>
              {rightContent ? <RichText nodes={rightContent} /> : rightChildren}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
