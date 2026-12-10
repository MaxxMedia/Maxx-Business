import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';

export const metadata: Metadata = {
  title: 'UK Based Automotive Events Agency',
  description: 'Maxx Business Media  are the UK’s leading Automotive Event Agency, helping car manufacturers increase their value in Conferences and Exhibitions in London and the UK',
};

export default function OurWorkAutomotivePage() {
  return (
    <main>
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
      <ServiceGridBlock
        id="block-69ba84042fa07"
        heading="Automotive events, experiences and exhibitions that move people"
        headingColor="#ffffff"
        intro={
          <>
            <p>From model launches and press drives to dealer conferences and sponsorship activations, we design and deliver integrated live experiences that put your brand in the driving seat. Our teams combine audience insight, creative direction and meticulous operations to create moments that inform, inspire and convert on the stand, on stage and out on the road. We create powerful human experiences that turn interest into lasting advocacy.</p>
          </>
        }
        items={[
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>What we deliver</span></strong></span></h5>
                <ul>
                  <li><p>Product launches, experiential campaigns, press & media activations, ride & drive programmes</p></li>
                  <li><p>Dealer network conferences, leadership summits, and training</p></li>
                  <li><p>Exhibitions, sponsorship activations, and hospitality environments</p></li>
                  <li><p>Integrated digital solutions – registration, apps, live content and test-drive management</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>How we work</span></strong></span></h5>
                <ul>
                  <li><p>Simple, human and results-driven agency with a delivery built on clear strategy, confident creative and operational excellence</p></li>
                  <li><p>Sustainability embedded throughout, from circular build choices to measurable carbon reduction</p></li>
                  <li><p>Supported by audited ISO standards and our EcoVadis Silver rating</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>Outcomes that matter</span></strong></span></h5>
                <ul>
                  <li><p>Sharper launches and media coverage</p></li>
                  <li><p>Higher dealer engagement and learning retention</p></li>
                  <li><p>Better qualified leads, clearer ROI, and post‑event insight</p></li>
                </ul>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-696e663bd202b"
        backgroundColor="#05010f"
        heading="Automotive Event Agency"
        description={
          <>
            <p>Our work in the automotive sector spans product launches, dealer engagement, exhibition programmes and brand‑building experiences across global markets. These projects show how we help automotive brands showcase innovation, deepen customer connection, and bring their stories to life with clarity and impact.</p>
          </>
        }
        initialCategory="all"
        filterSectors={['38']}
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
            slug: 'denza-flash-charging-showcase',
            title: 'DENZA Flash Charging Showcase',
            cardImage: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
            cardAlt: 'DENZA cars and a FLASH charger outside',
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
            slug: 'denza-rpo-80th-anniversary-gala',
            title: 'Denza Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
            cardAlt: 'Denza launch event',
          },
          {
            slug: 'motability-scheme-live',
            title: 'Motability Scheme Live',
            cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
            cardAlt: 'Motability Scheme Live event',
          },
          {
            slug: 'renault-group-uk-dealer-conference',
            title: 'Renault Group Dealer Conference',
            cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
            cardAlt: 'Renault Group Dealer Conference',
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
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What automotive events does Maxx Business Media  deliver?',
            answer: (
              <>
                <p>We deliver product launches, media events, press drives, dealer conferences, exhibitions, ride and drive programmes, training events and sponsorship activations.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage vehicle launch events?',
            answer: (
              <>
                <p>Yes. We deliver automotive product launches, media experiences and customer engagement programmes across the UK and internationally.</p>
              </>
            ),
          },
          {
            question: 'Do you provide test drive and ride and drive event management?',
            answer: (
              <>
                <p>Yes. We manage route planning, vehicle logistics, registration, safety procedures, guest management and event operations for ride and drive programmes.</p>
              </>
            ),
          },
          {
            question: 'How do you manage safety and risk at automotive events?',
            answer: (
              <>
                <p>We incorporate detailed planning, route assessment, vehicle logistics, guest communications, operational procedures and on-site coordination into automotive event delivery. Requirements are agreed with each client and adapted to the vehicles, venue, audience and event format.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  support automotive brands?',
            answer: (
              <>
                <p>We help automotive brands engage media, dealers, customers and stakeholders through strategic events, exhibitions, experiential campaigns and integrated digital solutions.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage media, dealer and customer registration for automotive events?',
            answer: (
              <>
                <p>Yes. We can create tailored registration and communication journeys for different audience groups, supporting invitations, attendance management, schedules, guest information and on-site check-in for media, dealers, customers and internal stakeholders.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  deliver automotive exhibitions and trade show activations?',
            answer: (
              <>
                <p>Yes. We design and manage exhibition stands, hospitality environments, sponsorship activations and visitor engagement programmes at leading automotive events.</p>
              </>
            ),
          },
          {
            question: 'Do you have experience working with automotive manufacturers?',
            answer: (
              <>
                <p>Yes. Our experience includes supporting automotive brands with launches, dealer engagement, exhibitions, conference programmes and experiential events.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  as an automotive event agency?',
            answer: (
              <>
                <p>We combine automotive sector experience with creative expertise, event technology and specialist delivery to create experiences that drive awareness, engagement and advocacy.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach improve automotive events?',
            answer: (
              <>
                <p>Our Human First approach designs the experience around the needs of drivers, customers, retailers, media and other audience groups. From registration and communications to vehicle interactions, route planning and on-site support, we make each touchpoint clear, accessible and relevant while helping people connect with the vehicle and the brand.</p>
              </>
            ),
          },
        ]}
      />
    </main>
  );
}
