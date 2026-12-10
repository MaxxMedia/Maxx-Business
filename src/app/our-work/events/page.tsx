import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import DisplayText from '@/components/blocks/DisplayText';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import StackedCardsBlock from '@/components/blocks/StackedCardsBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';
import ButtonBlock from '@/components/blocks/ButtonBlock';
import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';
import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';

export const metadata: Metadata = {
  title: 'Professional Events Organisers',
  description: 'The UK\'s leading Professional Event Organisers and Event Management team that allows you to focus on your business. Allow Maxx Business Media  to manage your events in London and across the UK',
};

export default function OurWorkEventsPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg',
          alt: 'Audi Pro Track and Graduation',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5.jpg 2072w, /wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg 1024w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Events' }}
      />
      <DisplayText
        id="block-6a68c7b26d550"
      >
        <p>{' '}Professional Event Management</p>
      </DisplayText>
      <TwoColumnsBlock
        id="block-696a6f1c11e3e"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}>End-to-end excellence in experience creation.</span></h2>
          </>
        }
        rightChildren={
          <>
            <p><strong>Events are opportunities to create meaningful human experiences, moments that connect, celebrate and communicate.</strong></p>
            <p>With decades of experience, Maxx Business Media  designs and delivers events that are clear, engaging and strategically aligned.</p>
          </>
        }
      />
      <StackedCardsBlock
        id="block-69cce629d1452"
        backgroundColor="#05010f"
        panels={[
          {
            title: 'Turnkey event solutions',
            imageSrc: '/wp-content/uploads/2026/03/Sibos_Food_Hall_4-1024x676.jpg',
            imageAlt: 'Sibos Restaurant',
            imageWidth: '1024',
            imageHeight: '676',
            imageSrcSet: '/wp-content/uploads/2026/03/Sibos_Food_Hall_4-1024x676.jpg 1024w, /wp-content/uploads/2026/03/Sibos_Food_Hall_4.jpg 2048w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>Our Events service covers every stage: strategy, concept development, creative, production, logistics and post‑event analysis. From gala dinners and product launches to awards ceremonies, media events, hospitality programmes and hybrid experiences, we manage every detail.</p>
              </>
            ),
          },
          {
            title: 'Strategic, creative, and operational excellence',
            imageSrc: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg',
            imageAlt: 'Audi Pro Track and Graduation',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-5-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Strategic Planning:</strong>{' '}We build event strategies aligned with your objectives, audience and brand.<br />{' '}<strong>Creative & Design:</strong>{' '}Our creative team develops themes, environments, staging and content that present your story simply and effectively.<br />{' '}<strong>Production & Technology:</strong>{' '}We manage technical direction, staging, multimedia, digital platforms and hybrid solutions to extend reach and support engagement.</p>
              </>
            ),
          },
          {
            title: 'Seamless logistics and guest experience',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-6-1024x789.jpg',
            imageAlt: 'Cisco Live World of Solutions',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-6-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Event Logistics:</strong>{' '}We coordinate venues, travel, accommodation, catering, registration and suppliers for a smooth guest journey.<br />{' '}<strong>Onsite Management:</strong>{' '}We manage every element onsite, build, live delivery, safety and guest services, ensuring accessibility and ease.</p>
              </>
            ),
          },
          {
            title: 'Data, measurement and ROI',
            imageSrc: '/wp-content/uploads/2026/03/Motability-3-1024x789.jpg',
            imageAlt: 'Motability Scheme Live',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Motability-3-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Data & Analytics:</strong>{' '}We track engagement, impact and sustainability using industry tools.<br />{' '}<strong>Continuous Improvement:</strong>{' '}We review each event to understand outcomes and identify future opportunities.</p>
              </>
            ),
          },
          {
            title: 'Sustainability at the core',
            imageSrc: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-1-1024x789.jpg',
            imageAlt: 'Audi Pro Track and Graduation',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-1-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We use circular design principles, prioritise local sourcing and track measurable carbon reduction. TRACE provides real‑time sustainability data, supported by ISO processes and our EcoVadis Silver rating.</p>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-69c527cf9e83c"
        backgroundColor="#05010f"
        initialCategory="events"
        filterSectors={[]}
        filters={[
          { label: 'Events', value: 'events' },
        ]}
        initialItems={[
          {
            slug: 'mid-year-executive-seminar',
            title: 'Mid-Year Executive Seminar',
            cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'denza-flash-charging-showcase',
            title: 'DENZA Flash Charging Showcase',
            cardImage: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
            cardAlt: 'DENZA cars and a FLASH charger outside',
          },
          {
            slug: 'bae-systems-agm',
            title: 'BAE Systems AGM',
            cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'motability-scheme-live-digital-event-ecosystem',
            title: 'Motability Scheme Live – Digital Event Ecosystem',
            cardImage: '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
            cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
          },
          {
            slug: 'motability-scheme-live',
            title: 'Motability Scheme Live',
            cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
            cardAlt: 'Motability Scheme Live event',
          },
          {
            slug: 'sibos-food-hall-closing-event',
            title: 'Sibos Food Hall & Closing Event',
            cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
            cardAlt: 'Sibos closing event',
          },
          {
            slug: 'austral-uk-press-launch',
            title: 'Renault Group Press Launch',
            cardImage: '/wp-content/uploads/2023/07/Renault-Group-Press-Launch-7-1024x789.jpg',
            cardAlt: 'Renault Group Press Launch',
          },
          {
            slug: 'audi-pro-track-and-graduation',
            title: 'Audi Pro Track and Graduation',
            cardImage: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-3-1024x789.jpg',
            cardAlt: 'Audi Pro Track and Graduation',
          },
        ]}
      />
      <SingleColumnBlock
        id="block-6989aee90018d"
        backgroundColor="#1e1a27"
      >
        <h2 className="text-center"><span style={{ color: '#ffffff' }}>Why choose Maxx Business Media ?</span></h2>
      </SingleColumnBlock>
      <ThreeColumnsBlock
        id="block-6967cd52f073c"
        backgroundColor="#1e1a27"
        columns={[
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Agility & Scale</span></h4>
            <p className="text-center">Our core team of UK-based event specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Trusted Partnership</span></h4>
            <p className="text-center">We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Innovation & Impact</span></h4>
            <p className="text-center">We harness the latest technology, creative thinking, and sustainability practices to ensure your event stands out and delivers lasting value.</p>
          </>,
        ]}
      />
      <ButtonBlock
        id="block-69ba992cd5203"
        backgroundColor="#1e1a27"
        paddingTop="0px"
        paddingBottom="100px"
        buttons={[
          { href: '#main-footer', label: 'Contact us', variant: 'light', className: 'min-w-[200px]' },
        ]}
      />
      <TwoColumnContentMedia
        id="block-696f960594e01"
        contentBackgroundColor="#262154"
        media={{
          type: 'image',
          src: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg',
          alt: 'Renault Dealer Conference',
          srcSet: '/wp-content/uploads/2026/01/Rectangle-18-1024x681.jpg 1024w',
          sizes: 'auto, (min-width: 992px) 50vw, 100vw',
        }}
      >
        <h3><span style={{ color: '#ffffff' }}>Service highlights</span></h3>
        <ul>
          <li><p>Strategic event consultancy and programme design</p></li>
          <li><p>Creative direction, content development, experiential design</p></li>
          <li><p>Full production management (technical, staging, AV, hybrid/digital)</p></li>
          <li><p>Delegate logistics, registration, and guest management</p></li>
          <li><p>Sponsorship and income generation</p></li>
          <li><p>Data analytics, reporting, sustainability measurement</p></li>
          <li><p>End-to-end project management, ISO-accredited quality and safety</p></li>
        </ul>
      </TwoColumnContentMedia>
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What event management services does Maxx Business Media  provide?',
            answer: (
              <>
                <p>We provide end-to-end event management services including strategy, creative development, venue sourcing, production, registration, logistics, delegate communications and on-site delivery.</p>
              </>
            ),
          },
          {
            question: 'What types of corporate events can Maxx Business Media  organise?',
            answer: (
              <>
                <p>We deliver conferences, product launches, awards ceremonies, hospitality programmes, employee engagement events, leadership meetings, customer events and experiential activations.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage events across the UK and internationally?',
            answer: (
              <>
                <p>Yes. We manage events throughout the UK and globally, coordinating venues, suppliers, production teams and delegate experiences.</p>
              </>
            ),
          },
          {
            question: 'How do you ensure events are delivered successfully?',
            answer: (
              <>
                <p>Every project follows a proven delivery process supported by experienced event professionals, detailed planning, risk management and ISO-accredited quality systems.</p>
              </>
            ),
          },
          {
            question: 'How far in advance should I appoint an event management agency?',
            answer: (
              <>
                <p>The ideal lead time depends on the scale, location and complexity of the event. Appointing an agency early creates more time for venue sourcing, creative development, production planning, delegate communications and supplier coordination, although we can also support projects with shorter timelines where feasible.</p>
              </>
            ),
          },
          {
            question: 'Do you provide event technology and registration platforms?',
            answer: (
              <>
                <p>Yes. We provide registration systems, event apps, audience engagement tools, lead capture solutions and data reporting platforms.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  support more sustainable events?',
            answer: (
              <>
                <p>We consider sustainability across venue selection, travel, production, materials, catering, waste and supplier choices. Where required, we can also support measurement and reporting to help clients understand performance and identify opportunities for improvement.</p>
              </>
            ),
          },
          {
            question: 'How do you measure event success?',
            answer: (
              <>
                <p>Success is measured through attendance, audience engagement, satisfaction scores, sustainability performance and achievement of business objectives.</p>
              </>
            ),
          },
          {
            question: 'Why work with Maxx Business Media  for event management?',
            answer: (
              <>
                <p>Our combination of creative thinking, specialist delivery and measurable outcomes helps organisations create events that deliver clear value.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  make events more accessible and inclusive?',
            answer: (
              <>
                <p>Accessibility is considered throughout planning, from venue selection and registration to communications, content, production and the on-site experience. We work with clients to understand audience requirements and identify appropriate adjustments for each event.</p>
              </>
            ),
          },
          {
            question: 'What information should I provide when briefing Maxx Business Media  about an event?',
            answer: (
              <>
                <p>A useful initial brief includes the event objectives, target audience, preferred location or format, approximate timings, anticipated attendance, available budget and any known creative, production, technology or reporting requirements. If some details are still undecided, we can help shape the brief and identify the questions that need to be answered.</p>
              </>
            ),
          },
          {
            question: 'What does Maxx Business Media ’s Human First approach mean for event management?',
            answer: (
              <>
                <p>It means designing every event around the people who will experience it. We consider audience needs, accessibility, communications, content and every practical touchpoint from the outset, using insight, creativity and technology to remove friction and create experiences that feel relevant, inclusive and worthwhile.</p>
              </>
            ),
          },
        ]}
      />
      <ProjectGridBlock
        id="block-696a1708e55fc"
        backgroundColor="#1e1a27"
        introTitle="Related case studies"
        introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
        cards={[
          {
            slug: '',
            title: 'Mid-Year Executive Seminar',
            image: '/wp-content/uploads/2026/08/Executive-summit-2.jpg',
            alt: '',
          },
          {
            slug: '',
            title: 'DENZA Flash Charging Showcase',
            image: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4.jpg',
            alt: 'DENZA cars and a FLASH charger outside',
          },
          {
            slug: '',
            title: 'BAE Systems AGM',
            image: '/wp-content/uploads/2026/08/BAE-AGM-2.jpg',
            alt: '',
          },
        ]}
      />
      <LogoCarouselBlock
        id="block-696666e05458f"
        topBorderWhite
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
