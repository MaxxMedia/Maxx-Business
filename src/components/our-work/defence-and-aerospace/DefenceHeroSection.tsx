import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/defence-and-aerospace`. */
export default function DefenceHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/images/headder/Conference.jpg',
        alt: 'Aerospace and defence precision manufacturing and metrology showcase',
        width: '2072',
        height: '1596',
        srcSet: '/images/headder/Conference.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 1, text: 'Aerospace & Defence Manufacturing' }}
    />
  );
}
