import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner and display heading section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsHeroSection() {
  return (
    <>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
          alt: 'BCI exhibition stand',
          width: '2072',
          height: '1596',
          srcSet:
            '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg 2072w, /wp-content/uploads/2026/Networking/Sponsorship Development.webp 1024w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Exhibitions' }}
      />
      <DisplayText id="block-6a68c70cde934">
        <p>Professional Exhibition Organisers</p>
      </DisplayText>
    </>
  );
}
