import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner and display heading section for `/our-work/conferences`. */
export default function ConferencesHeroSection() {
  return (
    <>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
          alt: 'RCOG World Congress Event',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Conferences' }}
      />
      <DisplayText id="block-6a68c5d3c5a45">
        <p>Professional Conference Organisers</p>
      </DisplayText>
    </>
  );
}
