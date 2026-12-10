import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import ScrollAnimatedServices from '@/components/blocks/ScrollAnimatedServices';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';

export const metadata: Metadata = {
  title: 'Global Event Management & Brand Experience Services | Maxx Business Media ',
  description: 'Maxx Business Media  delivers end-to-end event and experience solutions, including consultancy, design, digital content and exhibition management worldwide.',
};

export default function WhatWeDoPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a2dc3c9ab9"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        videoSrc="/wp-content/uploads/2026/01/new_video-LOOP.mp4"
        wideCol
        heading={{ level: 2, text: 'Making Every Detail Count' }}
        cta={{ label: 'Explore our work', href: '/our-work' }}
      />
      <TwoColumnsBlock
        id="block-696a3c2fc7e6f"
        backgroundColor="#1e1a27"
        showDivider
        leftChildren={
          <>
            <h1><span style={{ color: '#ffffff' }}><strong>Bringing strategy,creativity and precision together across every event</strong></span></h1>
          </>
        }
        rightChildren={
          <>
            <p><strong><span style={{ color: '#e6e6e7' }}>Our service offerings are very diverse, but with an agile approach we are always able to craft the right team of skills and personalities to meet the individual needs of any client, brief or project.</span>{' '}</strong></p>
            <p><span style={{ color: '#e6e6e7' }}>We take a consultative approach with our clients, developing strategies and creative concepts resulting in the right connections that meet clear objectives. Measurable results guaranteed.</span></p>
            <p><span style={{ color: '#e6e6e7' }}>Our experienced project management team produces exceptional events, experiences and exhibitions around the globe. We love what we do, and pride ourselves on our honesty and the authenticity of our work, and we’re a fun bunch too!</span></p>
          </>
        }
      />
      <ScrollAnimatedServices
        id="block-6995afbc11b92"
        backgroundColor="#1e1a27"
        heading=""
        cards={[
          {
            title: 'Integrated live experiences',
            href: '/our-work/integrated-live-experiences',
            description: (
              <>
                <p>Complex, multi‑venue, multi‑day and global, this is where we excel. We bring together show management, technical direction, stage and environment design, multimedia, registration and engagement to create coherent journeys across conferences, exhibitions, and social programmes. The result is a smooth production ecosystem: creative clarity up front, operational precision behind the scenes, and performance tracked through accurate analytics and reporting.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/integrated-live-experiences',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
            imageAlt: 'Exhibition stands at Cisco World of Solutions',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Conferences',
            href: '/our-work/conferences',
            description: (
              <>
                <p>Turn pivotal moments into meaningful outcomes. Maxx Business Media  designs and delivers conferences end-to-end, blending strategy, content, creative, and seamless production so your audience gains clarity, energy and direction. With integrated capabilities across event production (from speaker support to programme design and hybrid streaming), logistics (venue, travel, accommodation), digital registration and onsite technology, plus ISO/GDPR‑aligned governance, we remove complexity and show impact through attendee tracking and outcomes‑focused reporting.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/conferences',
            imageSrc: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
            imageAlt: 'RCOG World Congress Event',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Exhibitions',
            href: '/our-work/professional-exhibition-organisers',
            description: (
              <>
                <p>Make every square metre work harder. From content development and design & build to staff preparation, live show management and experiential engagement, Maxx Business Media  creates exhibition environments that attract, involve and convert. Programme management, data and analytics and actionable insights ensure your presence aligns with commercial goals, helping you capture attention on the day and long‑term value.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/professional-exhibition-organisers',
            imageSrc: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
            imageAlt: 'BCI exhibition stand',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Events',
            href: '/our-work/events',
            description: (
              <>
                <p>When you need a moment to deliver more; gala dinners, celebrations, media launches, building openings, hospitality or hybrid formats – we craft experiences that connect audiences to your story and your objectives. Our multidisciplinary team leads production, logistics, creative and design, and digital technology, supported by rigorous project management and clear measurement (from audience insights to event impact and sustainability reporting) to demonstrate ROI on every brief.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/events',
            imageSrc: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-2.jpg',
            imageAlt: 'Audi Pro Track and Graduation',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Sponsorship & Activations',
            href: '/our-work/sponsorship-activation',
            description: (
              <>
                <p>Unlock new revenue and amplify reach. From income planning and forecasting to stakeholder management and end‑to‑end activation and fulfilment, Maxx Business Media  builds sponsorship programmes that add value for partners and audiences. Integrated project management, strategy and data & analytics ensure clear deliverables, transparent performance, and measurable return on every package.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/sponsorship-activation',
            imageSrc: '/wp-content/uploads/2026/03/Sponsorship3.jpg',
            imageAlt: 'Sibos sponsorship',
            imageWidth: '1063',
            imageHeight: '707',
          },
        ]}
      />
      <LogoCarouselBlock
        id="block-69b0339b376de"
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
