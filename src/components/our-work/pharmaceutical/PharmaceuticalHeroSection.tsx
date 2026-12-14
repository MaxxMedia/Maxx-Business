import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/wp-content/uploads/2026/03/RCOG.jpg',
        alt: 'RCOG',
        width: '2000',
        height: '1334',
        srcSet: '/wp-content/uploads/2026/03/RCOG.jpg 2000w',
        sizes: '100vw',
      }}
      overlayOpacity={0.5}
      wideCol
      heading={{ level: 2, text: 'Pharmaceutical & Healthcare' }}
    />
  );
}
