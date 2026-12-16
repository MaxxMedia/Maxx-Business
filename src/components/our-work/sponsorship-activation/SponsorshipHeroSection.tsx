import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner and display heading section for `/our-work/sponsorship-activation`. */
export default function SponsorshipHeroSection() {
  return (
    <>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/images/headder/sponsorship.jpg',
          alt: 'DIEMEX and IndiaMetExpo sponsorship activation',
          width: '2048',
          height: '1352',
          srcSet: '/images/headder/sponsorship.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Sponsorship & Brand Partnerships' }}
      />
      <DisplayText id="block-6a68c9afea12a">
        <p>Sponsorship &amp; Brand Partnerships</p>
      </DisplayText>
    </>
  );
}
