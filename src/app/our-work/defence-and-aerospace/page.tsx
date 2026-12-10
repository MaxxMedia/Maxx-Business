import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import MasonryImageGrid from '@/components/blocks/MasonryImageGrid';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';

export const metadata: Metadata = {
  title: 'UK Based Aerospace & Defence Events Agency - Maxx Business Media ',
  description: 'Award-winning aerospace and defence events agency delivering conferences, exhibitions, air show activations, hospitality programmes and stakeholder engagement worldwide.',
};

export default function OurWorkDefenceAndAerospacePage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg',
          alt: 'Aerospace and defence events',
          width: '2048',
          height: '1352',
          srcSet: '/wp-content/uploads/2026/08/Aerospace-and-Defence.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 1, text: 'Aerospace & Defence Events Agency' }}
      />
      <ServiceGridBlock
        id="block-69ba84042fa07"
        heading="Aerospace & Defence Events, Exhibitions and Experiences Built for Complex Environments"
        headingColor="#ffffff"
        intro={
          <>
            <p>From international air shows and defence exhibitions to leadership conferences, VIP hospitality programmes and stakeholder engagement events, we design and deliver integrated live experiences for the aerospace, defence and aviation sectors worldwide.</p>
            <p>Our heritage is firmly rooted in aerospace and defence. Originally focused on exhibition stand design and project management, we supported industry-leading organisations at some of the world’s most respected industry events, including Farnborough International Airshow, Paris Air Show, DSEI, IDEX, AUSA and Dubai Airshow.</p>
            <p>Today, we continue to create powerful human experiences that help aerospace and defence organisations engage customers, partners, stakeholders and decision-makers.</p>
          </>
        }
        items={[
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>What we deliver</span></strong></span></h5>
                <ul>
                  <li><p>International air show activations, exhibition booth design and build, chalet & pavilion design, fit out and management</p></li>
                  <li><p>Leadership conferences, stakeholder engagement events, capability showcases and executive briefings</p></li>
                  <li><p>VIP hospitality, chalet management, hosted buyer programmes and customer engagement experiences</p></li>
                  <li><p>Integrated digital solutions including registration, event apps, lead capture, live content and audience engagement</p></li>
                </ul>
              </>
            ),
          },
          {
            content: (
              <>
                <h5><span style={{ color: '#ffffff' }}><strong><span style={{ color: '#fffff' }}>How we work</span></strong></span></h5>
                <ul>
                  <li><p>Simple, human and results-driven agency delivering strategic thinking, creative excellence and flawless execution in complex, security-conscious environments</p></li>
                  <li><p>Sustainability embedded throughout, from responsible build methodologies and material reuse to measurable carbon reduction initiatives</p></li>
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
                  <li><p>Increased engagement with government, military and industry decision-makers</p></li>
                  <li><p>Stronger brand presence at major air shows and defence exhibitions</p></li>
                  <li><p>Better qualified opportunities, measurable business outcomes and post-event intelligence</p></li>
                </ul>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-6a7ed8ce0a5cd"
        backgroundColor="#05010f"
        heading="Aerospace and Defence Event Experience"
        description={
          <>
            <p>Our aerospace and defence heritage spans more than two decades of delivering exhibitions, hospitality environments, conferences and stakeholder engagement programmes around the world. From international air shows and defence exhibitions to executive hospitality and temporary pavilion construction, we understand the unique demands of security-conscious, high-profile environments and deliver experiences that engage audiences and drive results.</p>
          </>
        }
        initialCategory="all"
        filterSectors={['37']}
        filters={[
          { label: 'All categories', value: 'all' },
          { label: 'Events', value: 'events' },
          { label: 'Exhibitions', value: 'exhibitions' },
        ]}
        initialItems={[
          {
            slug: 'bae-systems-at-dsei',
            title: 'BAE Systems at DSEI',
            cardImage: '/wp-content/uploads/2026/08/BAE-Systems-6-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'mid-year-executive-seminar',
            title: 'Mid-Year Executive Seminar',
            cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'bae-systems-farnborough',
            title: 'BAE Systems Farnborough',
            cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'bae-systems-agm',
            title: 'BAE Systems AGM',
            cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
            cardAlt: '',
          },
        ]}
      />
      <MasonryImageGrid
        id="block-6a731a3421cf5"
        backgroundColor="transparent"
        items={[
          {
            side: 'left',
            breakout: true,
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/aeroplane-office.jpg',
            width: '2528',
            height: '1696',
          },
          {
            side: 'left',
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/Aerospace-and-defence-2.jpg',
            width: '2048',
            height: '1352',
          },
          {
            side: 'left',
            breakout: true,
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/Farnboroiugh-Air-Show-2.jpg',
            width: '2048',
            height: '1352',
          },
          {
            side: 'right',
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/Aerospace-and-defence-3.jpg',
            width: '2048',
            height: '1352',
          },
          {
            side: 'right',
            breakout: true,
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/Aerospace-and-defence-1.jpg',
            width: '2048',
            height: '1352',
          },
          {
            side: 'right',
            noCaption: true,
            type: 'image',
            src: '/wp-content/uploads/2026/08/Farnborough-Air-Show-1.jpg',
            width: '2048',
            height: '1352',
          },
        ]}
      />
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What aerospace and defence events does Maxx Business Media  support?',
            answer: (
              <>
                <p>We support international air shows, defence exhibitions, stakeholder engagement programmes, leadership conferences, executive hospitality experiences and product launch events across global markets.</p>
              </>
            ),
          },
          {
            question: 'Does Maxx Business Media  provide exhibition stand design and build services?',
            answer: (
              <>
                <p>Yes. We provide complete exhibition services including strategy, creative design, project management, production, logistics, build and on-site delivery.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage hospitality programmes at international air shows?',
            answer: (
              <>
                <p>Absolutely. Our teams have extensive experience delivering executive hospitality, VIP guest management and customer engagement programmes at major aerospace and defence events.</p>
              </>
            ),
          },
          {
            question: 'Which aerospace and defence exhibitions has Maxx Business Media  worked at?',
            answer: (
              <>
                <p>Our experience includes Farnborough International Airshow, Paris Air Show, Dubai Airshow, DSEI, IDEX and AUSA, as well as numerous international aerospace and defence programmes.</p>
              </>
            ),
          },
          {
            question: 'Does Maxx Business Media  support events in high-security and regulated environments?',
            answer: (
              <>
                <p>Yes. Our teams have extensive experience delivering events within highly regulated and security-conscious environments. We understand the planning, logistics, stakeholder management and operational requirements needed to successfully deliver aerospace and defence events while maintaining exceptional attendee experiences.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage international air show and exhibition programmes?',
            answer: (
              <>
                <p>Yes. We support organisations exhibiting at major international events. Our services include exhibition stand design and build, hospitality management, delegate registration, event technology and on-site project delivery. Our extensive and trusted global supplier network ensures consistency in quality standards, value and local delivery in line with Maxx Business Media ’s sustainability strategy.</p>
              </>
            ),
          },
          {
            question: 'Do you have experience in defence industry AGM event management?',
            answer: (
              <>
                <p>Yes. Maxx Business Media  has experience in defence industry AGM event management, delivering high-profile annual general meetings and stakeholder events that require meticulous planning, secure delegate handling and seamless event execution. Our services span venue sourcing, registration, communications, production, content delivery and on-site management, ensuring a professional experience for shareholders, board members and attendees.</p>
              </>
            ),
          },
        ]}
      />
    </main>
  );
}
