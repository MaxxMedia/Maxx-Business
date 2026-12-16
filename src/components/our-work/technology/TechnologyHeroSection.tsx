import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/technology`. */
export default function TechnologyHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/images/headder/Industral.jpg',
        alt: 'Industrial technology, precision metrology, robotics and digital media by Maxx Business Media',
        width: '2072',
        height: '1596',
        srcSet: '/images/headder/Industral.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 1, text: 'Industrial Technology & Metrology' }}
    />
  );
}
