import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/defence-and-aerospace`. */
export default function DefenceHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg',
        alt: 'Aerospace and defence events',
        width: '2048',
        height: '1352',
        srcSet: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg 2048w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 1, text: 'Aerospace & Defence Events Agency' }}
    />
  );
}
