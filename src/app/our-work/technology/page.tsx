import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';

export const metadata: Metadata = {
  title: 'Tech Event Agency',
  description: 'Technology Event Agency delivering conferences, seminars and exhibitions for global tech brands. We create engaging events that drive impact and results.',
};

export default function OurWorkTechnologyPage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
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
        heading={{ level: 2, text: 'Technology' }}
      />
      <ServiceGridBlock
        id="block-69ba84042fa07"
        heading="Technology conferences and events that turn adoption into advocacy"
        headingColor="#ffffff"
        intro={
          <>
            <p>For developer conferences, partner ecosystems, product demos and showcase labs, we translate complex technology into experiences people can grasp, enjoy and champion. We plan the content architecture, design intuitive spaces, and integrate digital tools into sessions, demos and data flow as one. We create powerful human experiences that help communities learn, connect and build.</p>
          </>
        }
        items={[
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>What we deliver</span></strong></span></h5>
                <ul>
                  <li><p>Developer and partner conferences, tech forums, summits and roadshows</p></li>
                  <li><p>Demo zones, hands‑on labs, sandboxes and certification hubs</p></li>
                  <li><p>Keynote stagecraft, content design and live/broadcast production</p></li>
                  <li><p>Event tech stack includes registration, apps, personal schedules, real‑time analytics</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>How we work</span></strong></span></h5>
                <ul>
                  <li><p>Clarity over jargon</p></li>
                  <li><p>Fast decisions, solid governance</p></li>
                  <li><p>Sustainable choices measured and reported</p></li>
                  <li><p>Global associate network gives you scale without complexity</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>Outcomes that matter</span></strong></span></h5>
                <ul>
                  <li><p>Higher session satisfaction and dwell time</p></li>
                  <li><p>Stronger community engagement and NPS</p></li>
                  <li><p>Clear product education metrics that support adoption</p></li>
                </ul>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-696e663bd202b"
        backgroundColor="#05010f"
        heading="Technology Events Agency"
        description={
          <>
            <p>Our work in the technology sector turns complex products, ecosystems and communities into human-first experiences that inform, energise and scale. These projects demonstrate how we help tech brands connect with developers, partners and customers through clear storytelling and seamless digital integration.</p>
          </>
        }
        initialCategory="all"
        filterSectors={['36']}
        filters={[
          { label: 'All categories', value: 'all' },
          { label: 'Conferences', value: 'conferences' },
          { label: 'Exhibitions', value: 'exhibitions' },
          { label: 'Integrated Live Experiences', value: 'integrated-live-experiences' },
          { label: 'Sponsorship & Activations', value: 'sponsorship-activation' },
        ]}
        initialItems={[
          {
            slug: 'cisco-live-world-of-solutions',
            title: 'Cisco Live World of Solutions',
            cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
            cardAlt: 'Exhibition stands at Cisco World of Solutions',
          },
          {
            slug: 'jabra-at-integrated-systems-europe-ise',
            title: 'Jabra at Integrated Systems Europe (ISE)',
            cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
            cardAlt: 'Jabra exhibition stand',
          },
          {
            slug: 'cisco-world-of-solutions-live-theatres',
            title: 'Cisco World of Solutions – Live Theatres',
            cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
            cardAlt: 'Cisco Event Theatres',
          },
          {
            slug: 'cisco-world-of-solutions-sponsorship',
            title: 'Cisco World of Solutions – Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
            cardAlt: 'Cisco sponsorship',
          },
        ]}
      />
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What types of technology events does Maxx Business Media  deliver?',
            answer: (
              <>
                <p>Maxx Business Media  delivers technology conferences, user events, partner summits, product launches, industry forums, exhibitions, customer events and experiential brand activations. We help technology organisations bring complex innovations to life through engaging experiences that connect with customers, partners and stakeholders.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage global technology conferences and events?',
            answer: (
              <>
                <p>Yes. We manage technology events across the UK and internationally, supporting clients with event strategy, venue sourcing, registration, production, content delivery, audience engagement and logistics for programmes of all sizes</p>
              </>
            ),
          },
          {
            question: 'How do you help technology companies launch new products?',
            answer: (
              <>
                <p>We create launch experiences that showcase innovation, build excitement and generate engagement. From launch strategy and creative concepts to live production, demonstrations and audience engagement, we help technology brands make product announcements clear, engaging and relevant.</p>
              </>
            ),
          },
          {
            question: 'What event technology solutions do you provide?',
            answer: (
              <>
                <p>We provide registration platforms, event apps, audience engagement tools, lead capture systems, reporting dashboards, hybrid event technology and data analytics solutions that enhance attendee experiences and provide valuable event insights.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  deliver hybrid and virtual technology events?',
            answer: (
              <>
                <p>Yes. We combine physical events with digital experiences including live streaming, virtual content delivery, networking tools and on-demand access, helping technology organisations reach global audiences.</p>
              </>
            ),
          },
          {
            question: 'How do you simplify complex technology topics for event audiences?',
            answer: (
              <>
                <p>Our creative, content and production teams help translate complex products, services and technical concepts into engaging presentations, demonstrations and experiences that are easy for audiences to understand and remember.</p>
              </>
            ),
          },
          {
            question: 'Do you organise technology exhibitions and trade show activations?',
            answer: (
              <>
                <p>Yes. We design and deliver exhibition stands, interactive demonstrations, experiential activations and engagement programmes that help technology brands attract visitors and generate meaningful business conversations.</p>
              </>
            ),
          },
          {
            question: 'How do you measure the success of a technology event?',
            answer: (
              <>
                <p>Success is measured through attendance, audience engagement, lead generation, content participation, networking activity, sponsor performance and post-event feedback, ensuring events deliver against business objectives.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  as a technology event agency?',
            answer: (
              <>
                <p>Maxx Business Media  combines strategic thinking, creative expertise, event technology and specialist delivery to help technology brands engage audiences, demonstrate innovation and achieve measurable business outcomes.</p>
              </>
            ),
          },
          {
            question: 'How should I choose an event agency for a technology conference or product launch?',
            answer: (
              <>
                <p>Look for an agency with relevant sector experience, strong creative and technical capabilities, robust project management and evidence that it can deliver the required format and scale. Maxx Business Media  brings these disciplines together to create technology conferences, exhibitions and launch events focused on audience engagement and measurable business outcomes.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach shape technology events?',
            answer: (
              <>
                <p>Our Human First approach ensures technology supports the experience rather than becoming the experience. We start with the needs, behaviours and expectations of the audience, then use creative thinking, content and technology to make complex ideas easier to understand, interactions more intuitive and every touchpoint more meaningful.</p>
              </>
            ),
          },
        ]}
      />
    </main>
  );
}
