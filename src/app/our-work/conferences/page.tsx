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
  title: 'UK\'s leading Professional Conference Organiser',
  description: 'As the UK\'s leading Professional Conference Organiser we help businesses, organisations and non-profit organisations increase the value and legacy of their conferences.',
};

export default function OurWorkConferencesPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
          alt: 'RCOG World Congress Event',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Conferences' }}
      />
      <DisplayText
        id="block-6a68c5d3c5a45"
      >
        <p>{' '}Professional Conference Organisers</p>
      </DisplayText>
      <TwoColumnsBlock
        id="block-696a6f1c11e3e"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}>Turning pivotal moments into high-performance outcomes.</span></h2>
          </>
        }
        rightChildren={
          <>
            <p><span style={{ color: '#e6e6e7' }}><strong>Conferences shape strategy, build alignment and inspire action.</strong></span></p>
            <p>With more than three decades of experience, Maxx Business Media  delivers conferences that combine creative clarity, operational expertise and measurable impact.</p>
          </>
        }
      />
      <StackedCardsBlock
        id="block-69cce47f0f1aa"
        backgroundColor="#05010f"
        panels={[
          {
            title: 'End-to-end conference management',
            imageSrc: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
            imageAlt: 'PRI-in-Person Conference',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg 1024w, /wp-content/uploads/2026/03/PRI-in-Person-Conference7-768x592.jpg 768w, /wp-content/uploads/2026/03/PRI-in-Person-Conference7-2048x1578.jpg 2048w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>Our Conference organisation service covers{' '}strategy, content development, creative, production, logistics and post‑event analysis. Whether an AGM, leadership forum, product launch or global summit, we manage every detail with care.</p>
              </>
            ),
          },
          {
            title: 'Strategic, creative, and operational excellence',
            imageSrc: '/wp-content/uploads/2026/03/PRI-in-Person-6-1024x789.jpg',
            imageAlt: 'PRI in Person',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/PRI-in-Person-6-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Strategic Planning:</strong>{' '}We build a conference strategy around your objectives, audience and brand, informed by insight and responsible practice.<br />{' '}<strong>Content & Programme Design:</strong>{' '}We craft clear stories, build logical agendas and prepare speakers. Our programmes support engagement across both in‑person and hybrid formats.<br />{' '}<strong>Creative & Design:</strong>{' '}Our creative team shapes themes, environments and digital elements that deliver your message with clarity and consistency.</p>
              </>
            ),
          },
          {
            title: 'Seamless logistics and guest experience',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Theatres-4-1024x789.jpg',
            imageAlt: 'Cisco Event Theatres',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Cisco-Theatres-4-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Event Logistics:</strong>{' '}We manage venues, travel, accommodation, catering, registration and suppliers, ensuring a smooth, supported guest experience from start to finish.<br />{' '}<strong>Onsite Management:</strong>{' '}Our team manages build, live show delivery, health and safety and guest services, ensuring accessibility and ease for all participants.</p>
              </>
            ),
          },
          {
            title: 'Data, measurement and ROI',
            imageSrc: '/wp-content/uploads/2026/03/PRI-in-Person-4-1024x789.jpg',
            imageAlt: 'PRI in Person',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/PRI-in-Person-4-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Data & Analytics:</strong>{' '}We track engagement, impact and sustainability using established tools. Reports provide clear insight and help shape future planning.<br />{' '}<strong>Continuous Improvement:</strong>{' '}We review every project with you to identify strengths and opportunities for evolution.</p>
              </>
            ),
          },
          {
            title: 'Sustainability at the core',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Theatres-3-1024x789.jpg',
            imageAlt: 'Cisco Event Theatres',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Cisco-Theatres-3-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We prioritise local suppliers, circular design, and measurable carbon reduction. TRACE supports real‑time sustainability reporting, and our ISO standards and EcoVadis Silver rating reinforce our commitment to responsible practice.</p>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-69c13664a184d"
        backgroundColor="#05010f"
        description={
          <>
            <h2 className="text-center"><strong><span style={{ color: '#f2c418' }}>Case studies</span></strong></h2>
          </>
        }
        initialCategory="conferences"
        filterSectors={[]}
        filters={[
          { label: 'Conferences', value: 'conferences' },
        ]}
        initialItems={[
          {
            slug: 'renault-pro-conference',
            title: 'Renault Pro+ Conference',
            cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
            cardAlt: 'Renault Pro Conference',
          },
          {
            slug: 'pri-in-person-conference',
            title: 'PRI in Person – Conference',
            cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
            cardAlt: 'PRI-in-Person Conference',
          },
          {
            slug: 'renault-group-uk-dealer-conference',
            title: 'Renault Group Dealer Conference',
            cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
            cardAlt: 'Renault Group Dealer Conference',
          },
          {
            slug: 'cisco-world-of-solutions-live-theatres',
            title: 'Cisco World of Solutions – Live Theatres',
            cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
            cardAlt: 'Cisco Event Theatres',
          },
          {
            slug: 'later-life-lending-summit',
            title: 'Later Life Lending Summit',
            cardImage: '/wp-content/uploads/2026/03/LLLS-Sheffield-1024x789.jpg',
            cardAlt: 'Later Life Lending Summit stage',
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
            <p className="text-center">Our core team of UK-based conference specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Trusted Partnership</span></h4>
            <p className="text-center">We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Innovation & Impact</span></h4>
            <p className="text-center">We harness the latest technology, creative thinking, and sustainability practices to ensure your conference stands out and delivers lasting value.</p>
          </>,
        ]}
      />
      <ButtonBlock
        id="block-69ba850ee019e"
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
          <li><p>Strategic conference organisation, consultancy and programme design</p></li>
          <li><p>Content development, speaker coaching, and agenda curation</p></li>
          <li><p>Creative direction, environment and stage design, digital experiences</p></li>
          <li><p>Full production management (technical, staging, AV, hybrid)</p></li>
          <li><p>Delegate logistics, registration, guest management</p></li>
          <li><p>Data analytics, reporting, sustainability measurement</p></li>
          <li><p>End-to-end project management, ISO-accredited quality and safety</p></li>
        </ul>
      </TwoColumnContentMedia>
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What does a Professional Conference Organiser (PCO) do?',
            answer: (
              <>
                <p>A professional conference organiser manages every aspect of conference planning and delivery, including strategy, venue sourcing, delegate registration, speaker management, production, logistics and post-event reporting.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  organise international conferences?',
            answer: (
              <>
                <p>Yes. We deliver conferences across the UK, Europe and internationally, managing logistics, suppliers, speakers, delegates and production teams worldwide.</p>
              </>
            ),
          },
          {
            question: 'What types of conferences does Maxx Business Media  deliver?',
            answer: (
              <>
                <p>We organise leadership conferences, association congresses, annual meetings, dealer conferences, product launches, customer conferences and global summits.</p>
              </>
            ),
          },
          {
            question: 'How far in advance should a conference be planned?',
            answer: (
              <>
                <p>Most conferences benefit from six to twelve months of planning, although larger international conferences may require a longer lead time.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage hybrid and virtual conferences?',
            answer: (
              <>
                <p>Yes. We integrate virtual and hybrid event solutions including live streaming, audience interaction, on-demand content and event platforms.</p>
              </>
            ),
          },
          {
            question: 'What factors affect the cost of organising a conference?',
            answer: (
              <>
                <p>Conference costs depend on the number of delegates, location, venue, duration, production requirements, content programme, event technology, accommodation and level of support required. We develop tailored recommendations around the objectives, audience and available budget rather than offering a fixed package.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  support conference content and speaker management?',
            answer: (
              <>
                <p>Yes. We can support agenda development, speaker liaison, presentation management, rehearsals, production planning and content delivery, helping create a coherent programme that keeps delegates informed and engaged.</p>
              </>
            ),
          },
          {
            question: 'How do you measure conference ROI?',
            answer: (
              <>
                <p>We measure attendance, engagement, learning outcomes, delegate satisfaction, sustainability metrics, lead generation and overall business impact.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  as your conference organiser?',
            answer: (
              <>
                <p>With more than three decades of experience, ISO-accredited processes and specialist delivery, we help organisations deliver conferences that support engagement and measurable outcomes.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach improve conferences?',
            answer: (
              <>
                <p>Our Human First approach begins with the people attending, speaking and contributing. We shape content, communications, technology and the delegate journey around their needs, removing unnecessary friction and creating opportunities for meaningful participation, connection and learning throughout the conference.</p>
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
            title: 'Renault Pro+ Conference',
            image: '/wp-content/uploads/2026/06/Renault-Pro-Conference1.jpg',
            alt: 'Renault Pro Conference',
          },
          {
            slug: '',
            title: 'PRI in Person – Conference',
            image: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-2048x1578.jpg',
            alt: 'PRI-in-Person Conference',
          },
          {
            slug: '',
            title: 'Renault Group Dealer Conference',
            image: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-2048x1578.jpg',
            alt: 'Renault Group Dealer Conference',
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
