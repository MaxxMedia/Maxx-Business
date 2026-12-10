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
  title: 'Integrated Live Experiences | Maxx Business Media ',
  description: 'Discover how Maxx Business Media  creates integrated experiences that connect brands with audiences through seamless, multi-channel marketing and communications.',
};

export default function OurWorkIntegratedLiveExperiencesPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
          alt: 'Exhibition stands at Cisco World of Solutions',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg 2072w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-2048x1578.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Integrated Live Experiences' }}
      />
      <DisplayText
        id="block-6a68c8b54a0d0"
      >
        <p>{' '}Integrated Live Experiences</p>
      </DisplayText>
      <TwoColumnsBlock
        id="block-696a6f1c11e3e"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}>Where multi-disciplinary thinking drives flawless execution.</span></h2>
          </>
        }
        rightChildren={
          <>
            <p><strong>Integrated Live Experiences are where creative ambition meets operational rigour.</strong></p>
            <p>Maxx Business Media  specialises in turning complex, multi‑venue, multi‑day and global briefs into connected, high‑impact experiences that engage audiences and deliver measurable results.</p>
          </>
        }
      />
      <StackedCardsBlock
        id="block-69cce372b50b9"
        backgroundColor="#05010f"
        panels={[
          {
            title: 'Holistic, attendee‑led journeys',
            imageSrc: '/wp-content/uploads/2025/08/RCOG-World-Congress-7-1024x789.jpg',
            imageAlt: 'RCOG World Congress',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2025/08/RCOG-World-Congress-7-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>Our approach is fully end-to-end. We work with you from the first strategic conversation through creative thinking, technical planning, onsite delivery and post‑event review. Every project follows a proven process, supported by ISO‑accredited quality standards and a clear focus on your objectives.</p>
              </>
            ),
          },
          {
            title: 'Creative strategy and experience design',
            imageSrc: '/wp-content/uploads/2026/03/Swift-2-1024x789.jpg',
            imageAlt: 'Swift Stand at Sibos',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Swift-2-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Concept to Reality:</strong>{' '}Our creative team develops compelling narratives, intelligently designed environments and clear staging that bring your brand to life. We combine architectural, set and spatial design with digital and multimedia elements to create experiences that resonate.<br />{' '}<strong>Content & Messaging:</strong>{' '}We craft simple, effective messaging so every touchpoint, physical or digital, supports your objectives and encourages engagement.</p>
              </>
            ),
          },
          {
            title: 'Technical production and show management',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
            imageAlt: 'Exhibition stands at Cisco World of Solutions',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-2048x1578.jpg 2048w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Production Expertise:</strong>{' '}Our technical directors, stage managers and production specialists manage every detail; AV, lighting, multimedia, broadcast and talent. We deliver a smooth production environment built on creative clarity and operational discipline.<br />{' '}<strong>Hybrid & Digital Integration:</strong>{' '}We connect digital platforms, apps and interactive tools to extend reach and support participation online and onsite.</p>
              </>
            ),
          },
          {
            title: 'Seamless logistics and project management',
            imageSrc: '/wp-content/uploads/2026/03/Sibos_Sibos_08-1024x789.jpg',
            imageAlt: 'Theatre at Sibos event',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Sibos_Sibos_08-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Global Delivery:</strong>{' '}With a UK‑based core team and a global network, we scale to deliver anywhere. We coordinate venues, travel, accommodation, catering and suppliers to ensure every detail is planned and delivered with care.<br />{' '}<strong>Risk & Safety:</strong>{' '}Safety and compliance underpin every project. We work to robust risk management frameworks and ISO standards (20121/14001/45001). Our IOSH and NEBOSH‑trained team applies these standards across our supply chain.</p>
              </>
            ),
          },
          {
            title: 'Data, measurement and continuous improvement',
            imageSrc: '/wp-content/uploads/2026/03/PRI-in-Person-5-1024x789.jpg',
            imageAlt: 'PRI in Person',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/PRI-in-Person-5-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Analytics & Reporting:</strong>{' '}We embed measurement into every project, including real‑time sustainability reporting through TRACE. Post‑event reviews provide clear insights and shape future strategy.<br />{' '}<strong>Sustainability by Design:</strong>{' '}Sustainability is built in from the start. We use circular design principles, prioritise local sourcing, and track carbon reduction.</p>
              </>
            ),
          },
          {
            title: 'Partnership, agility and innovation',
            imageSrc: '/wp-content/uploads/2026/03/Sibos-Foodhall-1024x576.jpg',
            imageAlt: 'Sibos foodhall',
            imageWidth: '1024',
            imageHeight: '576',
            imageSrcSet: '/wp-content/uploads/2026/03/Sibos-Foodhall-1024x576.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Agile Collaboration:</strong>{' '}We work as part of your team, adapting quickly and scaling as needed. Transparent processes and open‑book pricing build trust throughout delivery.<br />{' '}<strong>Award‑Winning Delivery:</strong>{' '}Our work includes major international conferences, exhibitions and experiences in the technology, finance, automotive, and not-for-profit sectors, and is recognised for creativity, innovation, and responsible delivery.</p>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-69c5273eaa30a"
        backgroundColor="#05010f"
        initialCategory="integrated-live-experiences"
        filterSectors={[]}
        filters={[
          { label: 'Integrated Live Experiences', value: 'integrated-live-experiences' },
        ]}
        initialItems={[
          {
            slug: 'sibos',
            title: 'Sibos',
            cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
            cardAlt: '',
          },
          {
            slug: 'swift-stand-at-sibos',
            title: 'Swift Stand at Sibos',
            cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
            cardAlt: 'Swift stand at Sibos',
          },
          {
            slug: 'sibos-frankfurt',
            title: 'Sibos',
            cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
            cardAlt: 'Sibos exhibitor stage',
          },
          {
            slug: 'cisco-live-world-of-solutions',
            title: 'Cisco Live World of Solutions',
            cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
            cardAlt: 'Exhibition stands at Cisco World of Solutions',
          },
          {
            slug: 'motability-scheme-live',
            title: 'Motability Scheme Live',
            cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
            cardAlt: 'Motability Scheme Live event',
          },
          {
            slug: 'pri-in-person',
            title: 'PRI in Person',
            cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
            cardAlt: 'PRI in Person',
          },
          {
            slug: 'rcog-world-congress-2025',
            title: 'RCOG World Congress 2025',
            cardImage: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1-1024x576.jpg',
            cardAlt: 'RCOG World Congress',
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
            <p className="text-center">Our core team of UK-based specialists is supported by a global network of associates, enabling us to scale and adapt to complex, multi-stream programmes anywhere in the world.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Trusted Partnership</span></h4>
            <p className="text-center">We work as an extension of your team with transparent processes, open-book pricing options, and governance aligned to ISO/GDPR standards so you have confidence at every stage.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Innovation & Impact</span></h4>
            <p className="text-center">We combine creative leadership with technical delivery, digital integration, and measurement (including sustainability reporting) to create joined-up attendee journeys and prove value against your KPIs.</p>
          </>,
        ]}
      />
      <ButtonBlock
        id="block-69ba98eba317c"
        backgroundColor="#1e1a27"
        paddingTop="0px"
        paddingBottom="50px"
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
          parallaxSpeed: '.8',
        }}
      >
        <h3><span style={{ color: '#ffffff' }}>Service highlights</span></h3>
        <ul>
          <li><p>Strategic event consultancy and programme design</p></li>
          <li><p>Creative direction, environment and set design, content development</p></li>
          <li><p>Full technical production (AV, staging, multimedia, hybrid/digital)</p></li>
          <li><p>Exhibition management, health & safety, supply chain management</p></li>
          <li><p>Delegate logistics, registration and guest management</p></li>
          <li><p>Data analytics, sustainability measurement, post‑event reporting</p></li>
          <li><p>End‑to‑end project management, ISO‑accredited quality and safety</p></li>
        </ul>
      </TwoColumnContentMedia>
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What is an integrated live experience?',
            answer: (
              <>
                <p>An integrated live experience combines strategy, creative, production, technology and event delivery into a single connected programme. By bringing these disciplines together, organisations can create seamless attendee journeys that deliver stronger engagement and measurable business outcomes.</p>
              </>
            ),
          },
          {
            question: 'What services are included in integrated live experience delivery?',
            answer: (
              <>
                <p>Our integrated live experience services include event strategy, creative design, production, registration, event technology, delegate communications, exhibition management, logistics, sustainability reporting and post-event analysis.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage large-scale international live experiences?',
            answer: (
              <>
                <p>Yes. We deliver complex multi-day, multi-venue and international programmes, supported by a global supplier network and experienced project teams.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  measure the success of a live experience?',
            answer: (
              <>
                <p>We measure attendee engagement, participation, lead generation, sustainability performance, audience satisfaction and business outcomes, providing detailed post-event reporting and recommendations.</p>
              </>
            ),
          },
          {
            question: 'Can integrated live experiences include digital and hybrid elements?',
            answer: (
              <>
                <p>Yes. We combine physical events with digital platforms, event apps, live streaming, audience engagement tools and data analytics to extend reach and support engagement.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  for integrated live experiences?',
            answer: (
              <>
                <p>Clients choose Maxx Business Media  because we bring strategy, creativity, technology and delivery together under one team, ensuring consistency, efficiency and measurable results.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  manage an integrated live experience from brief to delivery?',
            answer: (
              <>
                <p>We bring strategy, creative, production, technology and logistics together within one coordinated project team. This creates clear accountability, consistent decision-making and a connected attendee journey from initial planning through to post-event evaluation.</p>
              </>
            ),
          },
          {
            question: 'How do integrated live experiences improve audience engagement?',
            answer: (
              <>
                <p>Integrated live experiences create connected journeys across every touchpoint, helping audiences engage more deeply with content, brands and experiences before, during and after the event.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach shape integrated live experiences?',
            answer: (
              <>
                <p>Our Human First approach starts with what audiences need to think, feel and do, then connects strategy, creative, production, technology and delivery around that journey. This ensures every touchpoint works together with purpose, creating experiences that feel coherent, intuitive and relevant rather than simply combining multiple services.</p>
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
            title: 'Sibos',
            image: '/wp-content/uploads/2026/11/Sibos26_7-2048x1578.jpg',
            alt: '',
          },
          {
            slug: '',
            title: 'Swift Stand at Sibos',
            image: '/wp-content/uploads/2026/03/SS03-2048x1578.jpg',
            alt: 'Swift stand at Sibos',
          },
          {
            slug: '',
            title: 'Sibos',
            image: '/wp-content/uploads/2026/03/EXStage-2048x1578.jpg',
            alt: 'Sibos exhibitor stage',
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
