import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/financial-services`. */
export default function FinancialServicesHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg',
        alt: 'Swift stand at Sibos',
        width: '2072',
        height: '1596',
        srcSet: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 2, text: 'Financial Services' }}
    />
  );
}
