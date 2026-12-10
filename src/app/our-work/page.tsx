import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';

export const metadata: Metadata = {
  title: 'Our Work | Maxx Business Media  - See Our Work Around The World',
  description: 'See examples of our work from around the world. From major exhibitions to corporate conferences, in various industries. Learn more about our work here.',
};

export default function OurWorkPage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg',
          alt: 'Sibos closing event',
          width: '2072',
          height: '1000',
          srcSet: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'We create powerful human experiences', color: '#f2c418' }}
        description="It’s our simple passion and purpose, and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      />
      <WorkGridBlock
        id="block-696e663bd202b"
        backgroundColor="#05010f"
        heading="Our Work"
        description={
          <>
            <p>We’re a full-service agency with a talented multi-skilled team covering all aspects of event, experiential, content and exhibition design, underpinned by very strong operational delivery and creative teams. Our work may vary in type, scale and budget, but it’s all driven by the same passion, purpose, and clearly defined niche.</p>
          </>
        }
        initialCategory="all"
        filterSectors={[]}
        filters={[
          { label: 'All categories', value: 'all' },
          { label: 'Conferences', value: 'conferences' },
          { label: 'Events', value: 'events' },
          { label: 'Exhibitions', value: 'exhibitions' },
          { label: 'Integrated Live Experiences', value: 'integrated-live-experiences' },
          { label: 'Sponsorship & Activations', value: 'sponsorship-activation' },
        ]}
        initialItems={[
          {
            slug: 'sibos',
            title: 'Sibos',
            cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
            cardAlt: '',
          },
          {
            slug: 'denza-flash-charging-showcase',
            title: 'DENZA Flash Charging Showcase',
            cardImage: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
            cardAlt: 'DENZA cars and a FLASH charger outside',
          },
          {
            slug: 'alk-at-eaaci-2026',
            title: 'ALK at EAACI',
            cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
            cardAlt: 'ALK Eaaci Rapier Group',
          },
          {
            slug: 'motability-scheme-live-digital-event-ecosystem',
            title: 'Motability Scheme Live – Digital Event Ecosystem',
            cardImage: '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
            cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
          },
          {
            slug: 'renault-pro-conference',
            title: 'Renault Pro+ Conference',
            cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
            cardAlt: 'Renault Pro Conference',
          },
          {
            slug: 'renault-at-commercial-vehicle-show',
            title: 'Renault at Commercial Vehicle Show',
            cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
            cardAlt: 'A van at the CV show in Birmigham',
          },
          {
            slug: 'wise',
            title: 'Wise',
            cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
            cardAlt: 'Wise exhibition stand st Sibos Miami',
          },
          {
            slug: 'denza-rpo-80th-anniversary-gala',
            title: 'Denza Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
            cardAlt: 'Denza launch event',
          },
          {
            slug: 'swift-stand-at-sibos',
            title: 'Swift Stand at Sibos',
            cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
            cardAlt: 'Swift stand at Sibos',
          },
          {
            slug: 'pri-in-person-conference',
            title: 'PRI in Person – Conference',
            cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
            cardAlt: 'PRI-in-Person Conference',
          },
        ]}
      />
      <LogoCarouselBlock
        id="block-69b034da12524"
        topBorderWhite
        title="Brands we've worked with"
        logos={[
          { src: '/wp-content/uploads/2026/03/024.png', alt: 'BCI logo' },
          { src: '/wp-content/uploads/2026/03/023.png', alt: 'Keve logo' },
          { src: '/wp-content/uploads/2026/03/022.png', alt: 'Equity Release Council logo' },
          { src: '/wp-content/uploads/2026/03/021.png', alt: 'Alpine logo' },
          { src: '/wp-content/uploads/2026/03/020.png', alt: 'Dacia logo' },
          { src: '/wp-content/uploads/2026/03/019.png', alt: 'ALK logo' },
          { src: '/wp-content/uploads/2026/03/018.png', alt: 'RCOG logo' },
          { src: '/wp-content/uploads/2026/03/017.png', alt: 'BAE Systems logo' },
          { src: '/wp-content/uploads/2026/03/016.png', alt: 'HKEX logo' },
          { src: '/wp-content/uploads/2026/03/015.png', alt: 'Jabra logo' },
          { src: '/wp-content/uploads/2026/03/014.png', alt: 'Motability Operations logo' },
          { src: '/wp-content/uploads/2026/03/013.png', alt: 'Cisco logo' },
          { src: '/wp-content/uploads/2026/03/012.png', alt: 'Ford logo' },
          { src: '/wp-content/uploads/2026/03/011.png', alt: 'Quantexa logo' },
          { src: '/wp-content/uploads/2026/03/010.png', alt: 'Mashreq logo' },
          { src: '/wp-content/uploads/2026/03/09.png', alt: 'RBC logo' },
          { src: '/wp-content/uploads/2026/03/08.png', alt: 'Societe Generale logo' },
          { src: '/wp-content/uploads/2026/03/07.png', alt: 'PRI logo' },
          { src: '/wp-content/uploads/2026/03/06.png', alt: 'Denza logo' },
          { src: '/wp-content/uploads/2026/03/05.png', alt: 'MBDA logo' },
          { src: '/wp-content/uploads/2026/03/04.png', alt: 'Daiichi-Sankyo logo' },
          { src: '/wp-content/uploads/2026/03/03.png', alt: 'Novo Nordisk logo' },
          { src: '/wp-content/uploads/2026/03/02.png', alt: 'Renault logo' },
          { src: '/wp-content/uploads/2026/03/01.png', alt: 'Swift logo' },
        ]}
      />
    </main>
  );
}
