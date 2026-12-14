import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';

/** Hero banner and display heading section for `/our-work/events`. */
export default function EventsHeroSection() {
  return (
    <>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg',
          alt: 'Audi Pro Track and Graduation',
          width: '2072',
          height: '1596',
          srcSet:
            '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg 2072w, /wp-content/uploads/2026/Events/Corporate Events.webp 1024w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Events' }}
      />
      <DisplayText id="block-6a68c7b26d550">
        <p>Professional Event Management</p>
      </DisplayText>
    </>
  );
}
