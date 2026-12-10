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
  title: 'Event Sponsorship Activation & Brand Experiences | Maxx Business Media ',
  description: 'See how Maxx Business Media  brings sponsorships to life with innovative event strategies, experiential marketing and creative content that connects brands and people.',
};

export default function OurWorkSponsorshipActivationPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/11/Visa1.jpg',
          alt: '',
          width: '2048',
          height: '1352',
          srcSet: '/wp-content/uploads/2026/11/Visa1.jpg 2048w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Sponsorship & Activations' }}
      />
      <DisplayText
        id="block-6a68c9afea12a"
      >
        <p>{' '}Sponsorship & Activations</p>
      </DisplayText>
      <TwoColumnsBlock
        id="block-696a6f1c11e3e"
        backgroundColor="#05010f"
        leftChildren={<h2><span style={{ color: '#ffffff' }}>Unlocking value, amplifying reach.</span></h2>}
        rightChildren={
          <>
            <p><strong>Strategic sponsorships designed to deliver measurable impact, not just visibility.</strong></p>
            <p>We help brands and rights holders create sponsorships that feel genuinely aligned, commercially robust and valuable to audiences. From strategy through to delivery, we turn partnership ambitions into meaningful, measurable outcomes.</p>
            <p>Our approach is built around innovation, transparency and sustainability, shaping sponsorships that deliver long‑term value for brands, partners and audiences.</p>
          </>
        }
      />
      <StackedCardsBlock
        id="block-69cce6f705fe7"
        backgroundColor="#05010f"
        panels={[
          {
            title: 'Strategic sponsorship planning aligned to brand, audience and growth goals',
            imageSrc: '/wp-content/uploads/2026/11/PWC-Sponsorship.jpg',
            imageAlt: '',
            imageWidth: '1024',
            imageHeight: '681',
            imageSrcSet: '/wp-content/uploads/2026/11/PWC-Sponsorship.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We begin by understanding your brand, audience and commercial goals, shaping sponsorship strategies that are focused, aligned, and commercially robust. Stakeholder insight and market intelligence help identify genuine value, while realistic revenue modelling supports confident growth decisions and long-term impact.</p>
              </>
            ),
          },
          {
            title: 'End‑to‑end management to simplify delivery and maximise value',
            imageSrc: '/wp-content/uploads/2026/03/Sponsorship3-1024x681.jpg',
            imageAlt: 'Sibos sponsorship',
            imageWidth: '1024',
            imageHeight: '681',
            imageSrcSet: '/wp-content/uploads/2026/03/Sponsorship3-1024x681.jpg 1024w, /wp-content/uploads/2026/03/Sponsorship3.jpg 1063w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We manage the full sponsorship journey, ensuring commitments are delivered clearly, consistently, and as part of the wider event experience. Packages are transparent and easy to understand, sponsorship is integrated naturally into the event narrative, and assets are tracked in a fair, structured way so value is clear for sponsors and audiences alike.</p>
              </>
            ),
          },
          {
            title: 'Creative activations that engage audiences and elevate the experience',
            imageSrc: '/wp-content/uploads/2026/03/Sponsorship1-1024x681.jpg',
            imageAlt: 'Sibos sponsorship',
            imageWidth: '1024',
            imageHeight: '681',
            imageSrcSet: '/wp-content/uploads/2026/03/Sponsorship1-1024x681.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We design sponsorship activations that are relevant, engaging, and aligned with brand{' '}values, creating{' '}experiences that people want to be part of.&nbsp;</p>
              </>
            ),
          },
          {
            title: 'Data, analytics and ROI measurement to support confident investment decisions',
            imageSrc: '/wp-content/uploads/2026/11/TheClearing-House.jpg',
            imageAlt: '',
            imageWidth: '1024',
            imageHeight: '681',
            imageSrcSet: '/wp-content/uploads/2026/11/TheClearing-House.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We provide clear performance insight and measurable ROI through open, accurate and timely reporting. Engagement is tracked in real time during the event, followed by clear, actionable post‑event reporting and open‑book pricing, so value and results are always visible.</p>
              </>
            ),
          },
          {
            title: 'Responsible partnerships designed for long‑term value',
            imageSrc: '/wp-content/uploads/2026/03/Sponsorship-4-1024x681.jpg',
            imageAlt: 'Mastercard advertising',
            imageWidth: '1024',
            imageHeight: '681',
            imageSrcSet: '/wp-content/uploads/2026/03/Sponsorship-4-1024x681.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We prioritise responsible partnerships, circular design principles, and measurable sustainability outcomes. Through TRACE, every element of sponsorship is assessed, accountable, and aligned with wider event sustainability goals.</p>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-69c5283fe2838"
        backgroundColor="#05010f"
        description={
          <>
            <h2 className="text-center"><span style={{ color: '#f2c418' }}><strong>Case studies</strong></span></h2>
          </>
        }
        initialCategory="sponsorship-activation"
        filterSectors={[]}
        filters={[
          { label: 'Sponsorship & Activations', value: 'sponsorship-activation' },
        ]}
        initialItems={[
          {
            slug: 'denza-rpo-80th-anniversary-gala',
            title: 'Denza Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
            cardAlt: 'Denza launch event',
          },
          {
            slug: 'sibos-sponsorship',
            title: 'Sibos Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
            cardAlt: 'Sibos outdoor sponsorship',
          },
          {
            slug: 'cisco-world-of-solutions-sponsorship',
            title: 'Cisco World of Solutions – Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
            cardAlt: 'Cisco sponsorship',
          },
          {
            slug: 'later-life-lending-summit-sponsorship',
            title: 'Later Life Lending Summit – Sponsorship',
            cardImage: '/wp-content/uploads/2026/03/LLLS4-1024x789.jpg',
            cardAlt: 'Later Life Lending Summit',
          },
        ]}
      />
      <SingleColumnBlock
        id="block-6989aee90018d"
        backgroundColor="#1e1a27"
      >
        <h2 className="text-center"><span style={{ color: '#ffffff' }}>Why Choose Maxx Business Media  for Sponsorship?</span></h2>
      </SingleColumnBlock>
      <ThreeColumnsBlock
        id="block-6967cd52f073c"
        backgroundColor="#1e1a27"
        columns={[
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Innovation</span></h4>
            <p className="text-center">Creative, data-driven solutions that maximise value for both clients and sponsors.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Transparency</span></h4>
            <p className="text-center">Open-book pricing, clear deliverables, and honest communication at every stage.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Sustainability</span></h4>
            <p className="text-center">A proven track record of delivering responsible, impactful sponsorships that align with your values and goals.</p>
          </>,
        ]}
      />
      <ButtonBlock
        id="block-69ba97c864e58"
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
          src: '/wp-content/uploads/2026/11/SibosSA1.jpg',
          alt: '',
          srcSet: '/wp-content/uploads/2026/11/SibosSA1.jpg 1024w',
          sizes: 'auto, (min-width: 992px) 50vw, 100vw',
          parallaxSpeed: '.8',
        }}
      >
        <h3><span style={{ color: '#ffffff' }}>Service highlights</span></h3>
        <ul>
          <li><p>Clear, end to end sponsorship management</p></li>
          <li><p>Creative, brand aligned activation concepts</p></li>
          <li><p>Consistent digital and physical sponsor visibility</p></li>
          <li><p>Transparent asset tracking and communication</p></li>
          <li><p>Real time performance insight and post event ROI reporting</p></li>
          <li><p>A human-first approach that builds strong sponsor relationships</p></li>
        </ul>
      </TwoColumnContentMedia>
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What is sponsorship activation?',
            answer: (
              <>
                <p>Sponsorship activation is the process of bringing sponsorship agreements to life through engaging experiences, content and audience interactions that generate measurable value.</p>
              </>
            ),
          },
          {
            question: 'How can sponsorship activation increase event ROI?',
            answer: (
              <>
                <p>Effective sponsorship activation improves audience engagement, strengthens brand recall, increases sponsor satisfaction and delivers measurable commercial outcomes.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  help secure event sponsors?',
            answer: (
              <>
                <p>Yes. We support sponsorship strategy, package creation, prospect identification, sales support and sponsor relationship management.</p>
              </>
            ),
          },
          {
            question: 'What sponsorship activation services do you provide?',
            answer: (
              <>
                <p>Our services include sponsorship strategy, activation planning, creative concepts, sponsor fulfilment, asset management, audience engagement and ROI reporting.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage sponsorship rights and fulfilment?',
            answer: (
              <>
                <p>Yes. We can coordinate sponsorship assets, approvals, delivery deadlines, brand requirements and on-site fulfilment, helping organisers and sponsors understand what has been agreed and ensuring commitments are delivered consistently.</p>
              </>
            ),
          },
          {
            question: 'How do you measure sponsorship success?',
            answer: (
              <>
                <p>We track audience engagement, sponsor visibility, lead generation, commercial performance and brand impact through detailed reporting and analytics.</p>
              </>
            ),
          },
          {
            question: 'Can sponsorship activations be integrated into conferences and exhibitions?',
            answer: (
              <>
                <p>Yes. We create sponsorship experiences across conferences, exhibitions, live events, hospitality programmes and hybrid environments.</p>
              </>
            ),
          },
          {
            question: 'Why choose Maxx Business Media  for sponsorship activation?',
            answer: (
              <>
                <p>We combine commercial expertise, creative thinking and operational delivery to create sponsorship programmes that provide meaningful value for sponsors, organisers and audiences.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach make sponsorship activations more effective?',
            answer: (
              <>
                <p>Our Human First approach begins with the value an activation should create for the audience, not simply the exposure it should generate for the sponsor. By aligning audience needs with sponsor objectives, we create relevant interactions that people choose to engage with, helping build stronger connections, better brand recall and more meaningful results.</p>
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
            title: 'Denza Sponsorship',
            image: '/wp-content/uploads/2026/03/Denza3-2048x1578.jpg',
            alt: 'Denza launch event',
          },
          {
            slug: '',
            title: 'Sibos Sponsorship',
            image: '/wp-content/uploads/2026/03/Sponsorship_4-2048x1578.jpg',
            alt: 'Sibos outdoor sponsorship',
          },
          {
            slug: '',
            title: 'Cisco World of Solutions – Sponsorship',
            image: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-2048x1578.jpg',
            alt: 'Cisco sponsorship',
          },
        ]}
      />
      <LogoCarouselBlock
        id="block-696666e05458f"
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
