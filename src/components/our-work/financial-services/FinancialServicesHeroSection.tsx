import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/financial-services`. */
export default function FinancialServicesHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/images/headder/ourwork.jpg',
        alt: 'Industrial Business Forums and Executive Leadership Summits by Maxx Business Media',
        width: '2072',
        height: '1000',
        srcSet: '/images/headder/ourwork.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 1, text: 'Industrial Business Forums' }}
    />
  );
}
