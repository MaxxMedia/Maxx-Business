import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';

export const metadata: Metadata = {
  title: 'Financial Services Event Management',
  description: 'Expert Financial Services Event Management for conferences, seminars and exhibitions. We help financial firms of all sizes deliver high-impact events.',
};

export default function OurWorkFinancialServicesPage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg',
          alt: 'Swift stand at Sibos',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2026/03/Swift_Sibos_012.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Financial Services' }}
      />
      <ServiceGridBlock
        id="block-69ba84042fa07"
        heading="Financial services event management, conferences and forums that build trust"
        headingColor="#ffffff"
        intro={
          <>
            <p>We help{' '}global{' '}banks,{' '}payment companies{' '}and fintechs{' '}convene{' '}their most important conversations,{' '}securely, accessibly and at scale. From C‑suite forums and investor summits to global industry conferences, we design content‑rich{' '}programmes, craft environments that invite dialogue, and orchestrate seamless production across{' '}exhibitions,{' '}conferences{' '}and events. Our approach is human‑first, expertly simple, and focused on measurable outcomes.{' '}</p>
          </>
        }
        items={[
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>What we deliver</span></strong></span></h5>
                <ul>
                  <li><p>Flagship forums, leadership summits and investor events</p></li>
                  <li><p>Branded environments for global exhibitions and conferences</p></li>
                  <li><p>Networking and hospitality that strengthen connections</p></li>
                  <li><p>Secure registration, data stewardship and compliant audience journeys</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>How we work</span></strong></span></h5>
                <ul>
                  <li><p>Our{' '}<Link href="/our-approach">Proven Process</Link>{' '}guides every project to success</p></li>
                  <li><p>Disciplined delivery ensures seamless, governed execution</p></li>
                  <li><p>Sustainability and accessibility run through every decision</p></li>
                  <li><p>Transparent reporting and open‑book processes</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>Outcomes that matter</span></strong></span></h5>
                <ul>
                  <li><p>Stronger stakeholder relationships and reputation</p></li>
                  <li><p>Higher quality conversations and investor confidence</p></li>
                  <li><p>Sponsor value proven by data, not just visibility</p></li>
                </ul>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-696e663bd202b"
        backgroundColor="#05010f"
        heading="Financial Services Event Management"
        description={
          <>
            <p>Our work across financial services brings complex ideas, stakeholder needs and high‑value conversations into clear, confident and well‑structured experiences. These examples highlight how we support global banks, payment companies and fintechs in creating secure, insight‑rich events that build trust and deliver measurable value.</p>
          </>
        }
        initialCategory="all"
        filterSectors={['35']}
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
            slug: 'wise',
            title: 'Wise',
            cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
            cardAlt: 'Wise exhibition stand st Sibos Miami',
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
          {
            slug: 'sibos-frankfurt',
            title: 'Sibos',
            cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
            cardAlt: 'Sibos exhibitor stage',
          },
          {
            slug: 'societe-generale',
            title: 'Société Générale',
            cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
            cardAlt: 'Société Générale exhibition stand',
          },
          {
            slug: 'sibos-food-hall-closing-event',
            title: 'Sibos Food Hall & Closing Event',
            cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
            cardAlt: 'Sibos closing event',
          },
          {
            slug: 'sibos-sponsorship',
            title: 'Sibos Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
            cardAlt: 'Sibos outdoor sponsorship',
          },
          {
            slug: 'pri-in-person',
            title: 'PRI in Person',
            cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
            cardAlt: 'PRI in Person',
          },
          {
            slug: 'banco-keve-bci',
            title: 'Banco KEVE & BCI',
            cardImage: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
            cardAlt: 'BCI exhibition stand',
          },
        ]}
      />
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What types of financial services events does Maxx Business Media  deliver?',
            answer: (
              <>
                <p>Maxx Business Media  delivers conferences, leadership summits, investor events, industry forums, fintech events, exhibitions, sponsorship activations and stakeholder engagement programmes for financial institutions, payment providers and fintech organisations. These events are designed to foster meaningful conversations, strengthen relationships and deliver measurable business outcomes.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage events for banks, fintechs and financial institutions?',
            answer: (
              <>
                <p>Yes. We help global banks, payment companies, fintech organisations and financial services brands create secure, engaging and professionally managed experiences. Our team delivers conferences, exhibitions and live events that balance regulatory requirements, stakeholder expectations and business objectives.</p>
              </>
            ),
          },
          {
            question: 'How do you ensure data security and compliance at financial services events?',
            answer: (
              <>
                <p>We implement secure registration processes, controlled data management practices and governed delegate journeys to support compliance requirements. Our structured delivery approach helps financial services organisations manage attendee information responsibly while keeping the attendee experience clear and well managed.</p>
              </>
            ),
          },
          {
            question: 'Do you organise investor conferences and leadership summits?',
            answer: (
              <>
                <p>Yes. Maxx Business Media  delivers investor events, executive leadership summits, board-level meetings and industry forums that bring together senior decision-makers. We create environments that encourage productive conversations, knowledge sharing and stakeholder engagement while maintaining the professionalism expected within the financial services sector.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  support large-scale financial services conferences?',
            answer: (
              <>
                <p>Yes. We have experience delivering major conferences, forums and exhibitions with complex stakeholder groups, multiple content streams and international audiences. Our integrated approach combines strategy, production, registration, logistics and event technology to support clear, coordinated delivery.</p>
              </>
            ),
          },
          {
            question: 'What event technology do you provide for financial services events?',
            answer: (
              <>
                <p>We provide registration platforms, attendee management systems, event apps, engagement technology, reporting dashboards and data analytics tools. These solutions help organisations manage audiences securely, improve attendee experiences and gain valuable insights from every event programme.</p>
              </>
            ),
          },
          {
            question: 'How do you measure the success of a financial services event?',
            answer: (
              <>
                <p>Success is measured against objectives such as audience engagement, stakeholder satisfaction, lead generation, sponsor performance, attendance, business outcomes and post-event feedback. We provide transparent reporting that demonstrates the value delivered by the event programme.</p>
              </>
            ),
          },
          {
            question: 'Can you help with sponsorship programmes at financial services events?',
            answer: (
              <>
                <p>Yes. We design and deliver sponsorship opportunities that provide clear value for partners, exhibitors and attendees. From sponsorship strategy and activation planning to reporting and fulfilment, we help improve sponsor engagement and demonstrate return on investment.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media  support fintech event programmes?',
            answer: (
              <>
                <p>We help fintech organisations create conferences, thought leadership events, exhibitions and customer engagement experiences that showcase innovation, generate industry conversations and connect businesses with target audiences. Our approach combines creativity, technology and operational expertise.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  as a financial services event management agency?',
            answer: (
              <>
                <p>Maxx Business Media  combines event expertise with an understanding of the financial services sector. We deliver conferences, forums, exhibitions and stakeholder events that are secure, accessible, strategically aligned and focused on measurable outcomes, helping organisations build trust, strengthen relationships and enhance their reputation.</p>
              </>
            ),
          },
          {
            question: 'How should financial services organisations choose an event management agency?',
            answer: (
              <>
                <p>Look for relevant sector experience, strong governance, secure audience management, creative and production capability, effective event technology and a proven approach to complex delivery. Maxx Business Media  brings these capabilities together to support banks, fintechs and financial organisations with conferences, exhibitions and stakeholder events designed to create meaningful engagement and measurable impact.</p>
              </>
            ),
          },
          {
            question: 'How do financial services events help build trust and stakeholder engagement?',
            answer: (
              <>
                <p>Financial services events create opportunities for organisations to share insights, demonstrate thought leadership, engage customers, connect investors and strengthen industry relationships. Well-designed events help organisations build credibility, improve stakeholder confidence and support long-term business growth.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach improve financial services events?',
            answer: (
              <>
                <p>Our Human First approach focuses on creating trusted, accessible and relevant experiences for customers, investors, partners and employees. We use audience insight to shape clear communications, purposeful content and intuitive event journeys, helping complex financial topics feel easier to understand while supporting the security, governance and professionalism the sector demands.</p>
              </>
            ),
          },
        ]}
      />
    </main>
  );
}
