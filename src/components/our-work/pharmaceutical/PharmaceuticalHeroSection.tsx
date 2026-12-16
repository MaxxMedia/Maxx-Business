import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/images/headder/Industral.jpg',
        alt: 'Medical device tooling, pharma packaging moulds and precision metrology at DIEMEX and IndiaMetExpo',
        width: '2072',
        height: '1596',
        srcSet: '/images/headder/Industral.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.65}
      wideCol
      heading={{ level: 1, text: 'Medical & Pharma Tooling' }}
    />
  );
}
