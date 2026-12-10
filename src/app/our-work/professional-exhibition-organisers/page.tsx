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
  title: 'UK based Professional Exhibition Organisers',
  description: 'Professional Exhibition Management with a wealth of experience in managing corporate exhibitions with innovative design, seamless delivery and global expertise across major events.',
};

export default function OurWorkProfessionalExhibitionOrganisersPage() {
  return (
    <main>
      <HeroBanner
        id="block-696a6f1c11873"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
          alt: 'BCI exhibition stand',
          width: '2072',
          height: '1596',
          srcSet: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg 2072w, /wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg 1024w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Exhibitions' }}
      />
      <DisplayText
        id="block-6a68c70cde934"
      >
        <p>{' '}Professional Exhibition Organisers</p>
      </DisplayText>
      <TwoColumnsBlock
        id="block-696a6f1c11e3e"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}>Transforming spaces, amplifying brands.</span></h2>
          </>
        }
        rightChildren={
          <>
            <p><strong>Exhibitions are dynamic spaces where brands connect with audiences and achieve commercial objectives.</strong></p>
            <p>With more than 30 years’ experience, Maxx Business Media  delivers exhibition solutions that attract, engage and convert.</p>
          </>
        }
      />
      <StackedCardsBlock
        id="block-69cce565cf0dc"
        backgroundColor="#05010f"
        panels={[
          {
            title: 'End-to-end exhibition organisation and management',
            imageSrc: '/wp-content/uploads/2025/10/Societe-Generale-5-1024x789.jpg',
            imageAlt: 'Société Générale exhibition stand',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2025/10/Societe-Generale-5-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We manage every part of your exhibition presence: strategy, design, build, logistics, live management, and post‑event insight. From single stands to global programmes and show features, we deliver with precision.</p>
              </>
            ),
          },
          {
            title: 'Strategic, creative, and operational excellence',
            imageSrc: '/wp-content/uploads/2026/03/Swift-6-1024x789.jpg',
            imageAlt: 'Swift Stand at Sibos',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Swift-6-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Strategic Planning:</strong>{' '}We shape exhibition strategies aligned with your objectives and audience.<br />{' '}<strong>Creative & Design:</strong>{' '}Our creative team develops content, environments and experiential elements that draw people in and support meaningful interaction.<br />{' '}<strong>Design & Production:</strong>{' '}We deliver modular and bespoke builds that are visually strong, functional and responsible.</p>
              </>
            ),
          },
          {
            title: 'Seamless logistics and live show management',
            imageSrc: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
            imageAlt: 'ALK exhibition stand',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Programme Management:</strong>{' '}We oversee scheduling, logistics and supplier coordination across single or multi‑show calendars.<br />{' '}<strong>Live Show Management:</strong>{' '}Our team manages build, breakdown, exhibitor support, floorplan management, safety, and visitor flow.<br />{' '}<strong>Staff Training & Engagement:</strong>{' '}We train teams to improve engagement and ensure consistent audience experience.</p>
              </>
            ),
          },
          {
            title: 'Data, measurement and ROI',
            imageSrc: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
            imageAlt: 'BCI exhibition stand',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p><strong>Data & Analytics:</strong>{' '}We track engagement, impact and sustainability using industry tools.<br />{' '}<strong>Continuous Improvement:</strong>{' '}Post‑event reviews provide insights and opportunities for refinement.</p>
              </>
            ),
          },
          {
            title: 'Sustainability at the core',
            imageSrc: '/wp-content/uploads/2026/03/Swift-A-1024x789.jpg',
            imageAlt: 'Swift stand render',
            imageWidth: '1024',
            imageHeight: '789',
            imageSrcSet: '/wp-content/uploads/2026/03/Swift-A-1024x789.jpg 1024w',
            imageSizes: 'auto, (min-width: 992px) 66vw, 100vw',
            content: (
              <>
                <p>We focus on local sourcing, circular design, and measurable carbon reduction, supported by TRACE and ISO‑accredited processes.</p>
              </>
            ),
          },
        ]}
      />
      <WorkGridBlock
        id="block-69c5278b79a46"
        backgroundColor="#05010f"
        initialCategory="exhibitions"
        filterSectors={[]}
        filters={[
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
            slug: 'bae-systems-farnborough',
            title: 'BAE Systems Farnborough',
            cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
            cardAlt: '',
          },
          {
            slug: 'alk-at-eaaci-2026',
            title: 'ALK at EAACI',
            cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
            cardAlt: 'ALK Eaaci Rapier Group',
          },
          {
            slug: 'renault-at-commercial-vehicle-show',
            title: 'Renault at Commercial Vehicle Show',
            cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
            cardAlt: 'A van at the CV show in Birmigham',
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
            slug: 'societe-generale',
            title: 'Société Générale',
            cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
            cardAlt: 'Société Générale exhibition stand',
          },
          {
            slug: 'jabra-at-integrated-systems-europe-ise',
            title: 'Jabra at Integrated Systems Europe (ISE)',
            cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
            cardAlt: 'Jabra exhibition stand',
          },
          {
            slug: 'banco-keve-bci',
            title: 'Banco KEVE & BCI',
            cardImage: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
            cardAlt: 'BCI exhibition stand',
          },
          {
            slug: 'alk-at-eaaci-2025',
            title: 'ALK at EAACI',
            cardImage: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
            cardAlt: 'ALK exhibition stand',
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
            <p className="text-center">Our core team of UK-based exhibition specialists is supported by a global network of associates, enabling us to scale and adapt to any brief, anywhere in the world.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Trusted Partnership</span></h4>
            <p className="text-center">We are honest, authentic, and committed to doing the right thing. Our clients benefit from transparent processes, open-book pricing, and a relentless focus on measurable results.</p>
          </>,
          <>
            <h4 className="text-center"><span style={{ color: '#f2c418' }}>Innovation & Impact</span></h4>
            <p className="text-center">We harness the latest technology, creative thinking, and sustainability practices to ensure your exhibition stands out and delivers lasting value.</p>
          </>,
        ]}
      />
      <ButtonBlock
        id="block-69ba9971ad6f1"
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
          <li><p>Strategic exhibition consultancy and programme design</p></li>
          <li><p>Creative direction, content development, and experiential design</p></li>
          <li><p>Full design & build (modular, bespoke, global)</p></li>
          <li><p>Programme management, logistics, and supplier coordination</p></li>
          <li><p>Live show management and exhibitor support</p></li>
          <li><p>Data analytics, reporting, and sustainability measurement</p></li>
          <li><p>End-to-end project management, ISO-accredited quality and safety</p></li>
        </ul>
      </TwoColumnContentMedia>
      <FaqAccordionBlock
        heading="Frequently Asked Questions"
        items={[
          {
            question: 'What does a professional exhibition organiser do?',
            answer: (
              <>
                <p>A professional exhibition organiser manages every aspect of an exhibition programme, including planning, stand design, production, logistics, exhibitor management and live event delivery.</p>
              </>
            ),
          },
          {
            question: 'Does Maxx Business Media  provide exhibition stand design and build services?',
            answer: (
              <>
                <p>Yes. We provide complete exhibition design and build services, from creative concepts and project management to production, installation and on-site support.</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage international exhibition programmes?',
            answer: (
              <>
                <p>Yes. We support organisations exhibiting at trade shows, exhibitions and industry events worldwide through our experienced delivery teams and global supplier network.</p>
              </>
            ),
          },
          {
            question: 'What types of exhibition projects do you deliver?',
            answer: (
              <>
                <p>We deliver exhibition stands, pavilions, show features, experiential activations and multi-event exhibition programmes across numerous sectors</p>
              </>
            ),
          },
          {
            question: 'Can Maxx Business Media  manage a programme of exhibition stands across multiple events?',
            answer: (
              <>
                <p>Yes. We can create scalable exhibition programmes for brands attending multiple shows, coordinating design, production, storage, logistics, installation and on-site delivery to maintain consistency and improve efficiency across the programme.</p>
              </>
            ),
          },
          {
            question: 'How do you help exhibitors generate more leads?',
            answer: (
              <>
                <p>We combine visitor engagement strategies, event technology, lead capture tools and exhibition staff training to support lead generation and commercial outcomes.</p>
              </>
            ),
          },
          {
            question: 'Does Maxx Business Media  offer sustainable exhibition solutions?',
            answer: (
              <>
                <p>Yes. We incorporate sustainable materials, modular design principles, carbon reduction initiatives and sustainability reporting into exhibition programmes.</p>
              </>
            ),
          },
          {
            question: 'How much does exhibition stand design and build cost?',
            answer: (
              <>
                <p>Costs vary depending on size, location, complexity and objectives. We provide tailored solutions designed to maximise value and business outcomes.</p>
              </>
            ),
          },
          {
            question: 'How does Maxx Business Media ’s Human First approach influence exhibition design?',
            answer: (
              <>
                <p>Our Human First approach considers how people will discover, enter, navigate and interact with an exhibition space. We combine audience insight, clear storytelling and purposeful design to create environments that are welcoming, intuitive and engaging, helping brands start more meaningful conversations with visitors.</p>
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
            title: 'BAE Systems at DSEI',
            image: '/wp-content/uploads/2026/08/BAE-Systems-6.jpg',
            alt: '',
          },
          {
            slug: '',
            title: 'BAE Systems Farnborough',
            image: '/wp-content/uploads/2026/08/BAE-Systems-1.jpg',
            alt: '',
          },
          {
            slug: '',
            title: 'ALK at EAACI',
            image: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6.jpg',
            alt: 'ALK Eaaci Rapier Group',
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
