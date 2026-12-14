import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner and display heading section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveHeroSection() {
  return (
    <>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
          alt: 'Exhibition stands at Cisco World of Solutions',
          width: '2072',
          height: '1596',
          srcSet:
            '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg 2072w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-2048x1578.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Industrial Media & Publishing' }}
      />
      <DisplayText id="block-6a68c8b54a0d0">
        <p>Industrial Media &amp; Publishing</p>
      </DisplayText>
    </>
  );
}
