import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';

export const metadata: Metadata = {
  title: 'Pharma Conference Organiser',
  description: 'Pharma Conference Organiser delivering medical and pharmaceutical conferences, seminars and events for global life sciences organisations.',
};

export default function OurWorkPharmaceuticalPage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/RCOG.jpg',
          alt: 'RCOG',
          width: '2000',
          height: '1334',
          srcSet: '/wp-content/uploads/2026/03/RCOG.jpg 2000w',
          sizes: '100vw',
        }}
        overlayOpacity={0.5}
        wideCol
        heading={{ level: 2, text: 'Pharmaceutical & Healthcare' }}
      />
      <ServiceGridBlock
        id="block-69ba84042fa07"
        heading="Pharmaceutical and healthcare congress experiences that put people first"
        headingColor="#ffffff"
        intro={
          <>
            <p>Whether it’s a global congress, symposia, exhibition or brand activations, we bring scientific accuracy, compliance discipline and human design together. We shape clear content pathways, accessible environments and efficient operations, so HCPs, patients and partners get exactly what they need, without friction.</p>
          </>
        }
        items={[
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>What we deliver</span></strong></span></h5>
                <ul>
                  <li><p>Exhibitions and global congress programmes</p></li>
                  <li><p>Exhibition stand feature areas and brand events</p></li>
                  <li><p>Event technology, data capture and compliant journeys (HCP/non‑HCP)</p></li>
                  <li><p>Sustainability planning and circular build strategies</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>How we work</span></strong></span></h5>
                <ul>
                  <li><p>Simplifying complexity through cohesive visitor journeys tailored to scientific, clinical and patient audiences</p></li>
                  <li><p>Evidence-led content pathways delivered with ISO-aligned processes and strict compliance standards</p></li>
                  <li><p>Sustainability reporting and transparent governance built in from the outset</p></li>
                  <li><p>A commitment to accuracy, accessibility and seamless delivery across every stage of event planning</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>Outcomes that matter</span></strong></span></h5>
                <ul>
                  <li><p>Clearer knowledge transfer that helps scientific and clinical audiences engage with confidence</p></li>
                  <li><p>More qualified interactions and stronger post-event insight through structured data capture and analysis</p></li>
                  <li><p>Reduced environmental impact supported by carbon measurement, sustainable design and consistent compliance</p></li>
                </ul>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-696e663bd202b"
        backgroundColor="#05010f"
        heading="Pharmaceutical Event Agency"
        description={
          <>
            <p>Our work in the pharmaceutical and healthcare sector blends scientific accuracy, compliance, accessibility and clear audience journeys. These case studies show how we support HCPs, patients and partners with carefully crafted congress experiences, exhibitions and medical events that put people first.</p>
          </>
        }
        initialCategory="all"
        filterSectors={['33']}
        filters={[
          { label: 'All categories', value: 'all' },
          { label: 'Exhibitions', value: 'exhibitions' },
          { label: 'Integrated Live Experiences', value: 'integrated-live-experiences' },
        ]}
        initialItems={[
          {
            slug: 'alk-at-eaaci-2026',
            title: 'ALK at EAACI',
            cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
            cardAlt: 'ALK Eaaci Rapier Group',
          },
          {
            slug: 'rcog-world-congress-2025',
            title: 'RCOG World Congress 2025',
            cardImage: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1-1024x576.jpg',
            cardAlt: 'RCOG World Congress',
          },
          {
            slug: 'alk-at-eaaci-2025',
            title: 'ALK at EAACI',
            cardImage: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
            cardAlt: 'ALK exhibition stand',
          },
        ]}
      />
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What pharmaceutical conferences and events does Maxx Business Media  organise?',
            answer: (
              <>
                <p>Maxx Business Media  organises pharmaceutical conferences, healthcare congresses, advisory boards, investigator meetings, product launches, medical education programmes, internal meetings and stakeholder engagement events for organisations operating across the life sciences sector.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage pharmaceutical events in compliance with industry regulations?',
            answer: (
              <>
                <p>Yes. We understand the importance of governance, transparency and compliance within the pharmaceutical sector. Our teams work closely with clients to agree the requirements for each programme and incorporate them into event planning, delegate management, communications, supplier coordination and on-site delivery.</p>
              </>
            ),
          },
          {
            question: 'Do you organise healthcare professional (HCP) meetings and congresses?',
            answer: (
              <>
                <p>Yes. We support the planning and delivery of conferences, congresses and educational meetings that bring together healthcare professionals, researchers, clinicians and industry stakeholders to share knowledge and best practice.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  deliver international pharmaceutical conferences?',
            answer: (
              <>
                <p>Yes. We manage pharmaceutical and healthcare events across multiple countries, coordinating venues, registration, suppliers, production teams and delegate experiences to support clear, coordinated delivery.</p>
              </>
            ),
          },
          {
            question: 'How do you manage delegate registration for pharmaceutical conferences?',
            answer: (
              <>
                <p>We provide secure registration platforms, attendee communications, accommodation management, reporting and delegate support services that help streamline the participant journey from invitation through to attendance.</p>
              </>
            ),
          },
          {
            question: 'What event technology solutions are available for pharmaceutical events?',
            answer: (
              <>
                <p>Our event technology solutions include registration systems, event apps, audience engagement tools, abstract management support, live polling, hybrid meeting platforms and reporting dashboards designed to improve engagement and event performance.</p>
              </>
            ),
          },
          {
            question: 'Can you support pharmaceutical product launch events?',
            answer: (
              <>
                <p>Yes. We help life sciences organisations deliver product launch meetings, internal communications events, stakeholder briefings and customer engagement programmes that communicate key messages clearly and support business objectives.</p>
              </>
            ),
          },
          {
            question: 'How do you ensure pharmaceutical conferences are engaging?',
            answer: (
              <>
                <p>We combine strategic content design, audience engagement technology, creative production and carefully planned attendee journeys to ensure delegates remain informed, involved and connected throughout the event.</p>
              </>
            ),
          },
          {
            question: 'How do you measure the success of a pharmaceutical conference?',
            answer: (
              <>
                <p>Success is measured using attendance data, audience engagement, educational outcomes, stakeholder feedback, event participation, content performance and achievement of strategic objectives.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  as a pharmaceutical conference organiser?',
            answer: (
              <>
                <p>Maxx Business Media  combines conference expertise, audience engagement, event technology and robust project management to deliver high-quality pharmaceutical and healthcare events that support learning, collaboration and meaningful stakeholder engagement.</p>
              </>
            ),
          },
          {
            question: 'What should pharmaceutical companies look for in a conference organiser?',
            answer: (
              <>
                <p>Pharmaceutical organisations should look for proven event expertise, strong governance, experience managing complex stakeholder groups, effective event technology, international delivery capability and a clear focus on measurable outcomes. Maxx Business Media  brings all of these capabilities together within a single integrated delivery team.</p>
              </>
            ),
          },
          {
            question: 'How do pharmaceutical events improve stakeholder engagement?',
            answer: (
              <>
                <p>Pharmaceutical conferences and meetings provide opportunities to share research, communicate developments, support education, encourage collaboration and strengthen relationships between healthcare professionals, researchers, industry experts and wider stakeholder communities.<strong><br />{' '}</strong></p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach support pharmaceutical and healthcare events?',
            answer: (
              <>
                <p>Our Human First approach puts the needs of delegates, healthcare professionals and wider stakeholder groups at the centre of every decision. We combine clear communication, thoughtful attendee journeys, accessible experiences and appropriate technology to help people engage with complex information while maintaining the governance and professionalism these events require.</p>
              </>
            ),
          },
        ]}
      />
    </main>
  );
}
