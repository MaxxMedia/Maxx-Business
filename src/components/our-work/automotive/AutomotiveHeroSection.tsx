import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner section for `/our-work/automotive`. */
export default function AutomotiveHeroSection() {
  return (
    <HeroBanner
      id="block-696e663bd1ea1"
      aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
      image={{
        src: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-2.jpg',
        alt: 'Renault Group Dealer Conference',
        width: '2072',
        height: '1596',
        srcSet: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-2.jpg 2072w',
        sizes: '100vw',
      }}
      overlayOpacity={0.7}
      wideCol
      heading={{ level: 1, text: 'Automotive' }}
    />
  );
}
