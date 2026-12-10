import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock, { CommitmentBlock } from '@/components/blocks/TwoColumnsBlock';
import ProcessStepsBlock from '@/components/blocks/ProcessStepsBlock';
import CoreValuesBlock from '@/components/blocks/CoreValuesBlock';
import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import CompanyHistoryBlock from '@/components/blocks/CompanyHistoryBlock';
import AwardsCarouselBlock from '@/components/blocks/AwardsCarouselBlock';
import TestimonialBlock from '@/components/blocks/TestimonialBlock';

export const metadata: Metadata = {
  title: 'Our Approach | Maxx Business Media  - What makes us unique?',
  description: 'Explore how Maxx Business Media  delivers measurable results through honest, agile strategy and proven event delivery processes.',
};

export default function OurApproachPage() {
  return (
    <main>
      <HeroBanner
        id="block-6970c47f6701a"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/02/image-9.png',
          alt: 'Maxx Business Media  team at an event',
          width: '1728',
          height: '901',
          srcSet: '/wp-content/uploads/2026/02/image-9.png 1728w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 2, text: 'Measurable results guaranteed' }}
        cta={{ label: 'Explore our work', href: '/our-work' }}
      />
      <SingleColumnBlock
        id="block-6970c47f6749d"
        backgroundColor="#05010f"
        pb24
      >
        <h4><span style={{ color: '#f2c418' }}>Our approach</span></h4>
        <h1><span style={{ color: '#ffffff' }}><strong>What makes us unique?</strong></span></h1>
      </SingleColumnBlock>
      <CommitmentBlock
        id="block-6996ff6cb61b2"
        backgroundColor="#05010f"
        subheading=""
        heading=""
        body={
          <>
            <p>We are<span style={{ color: '#f2c418' }}>{' '}honest, transparent, curious</span>{' '}– always asking how conferences, events and exhibits can be delivered at the next level. Paired with our creative insight, strategic experience and faultless agility and execution, the result is event excellence every time, built around you.</p>
            <p>These are the three things that we feel make us unique, along with our promise to all of our clients.</p>
            <p>We are not just about doing what we have been asked to do. Our clients value us for our honesty and passion for doing what is right.</p>
            <p>They like that we question and challenge. That is how we get the right results, and we guarantee that they are measurable.</p>
            <p><span style={{ color: '#f2c418' }}>It’s all backed up by our promise to our clients, measurable results guaranteed.</span></p>
          </>
        }
        cardTitle=""
        cardGlowing={false}
        commitments={[
          {
            iconSrc: '/wp-content/uploads/2026/03/Do-the-Right-Thing-Thumb.png',
            iconAlt: 'Do-the-Right-Thing Thumb',
            content: (
              <>
                <p>Ensure you do the right thing</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Honest-Trusted-Authentic.png',
            iconAlt: 'Honest-Trusted-Authentic',
            content: (
              <>
                <p>Honest, trusted and authentic</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Agile-Aligned-skills-1.png',
            iconAlt: 'Agile icon',
            content: (
              <>
                <p>Agile, aligned skills</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Measurable-Results.png',
            iconAlt: 'Measurable Results icon',
            content: (
              <>
                <p><span style={{ color: '#f2c418' }}>Measurable results guaranteed</span></p>
              </>
            ),
          },
        ]}
      />
      <SingleColumnBlock
        id="block-6970c47f67910"
        backgroundColor="#262154"
      >
        <h2 className="text-center"><strong><span style={{ color: '#f2c418' }}>Our proven process</span></strong></h2>
        <p className="text-center">This is our proven process. It’s how we work and applies to everything we do. This is what you would experience from working with us. We pride ourselves on our professionalism, it’s what reassures our clients and allows them to focus on their jobs, without worrying whether their agency is going deliver to expectation. Our aim is to always deliver above expectations, and any surprises are ones that will delight!</p>
      </SingleColumnBlock>
      <ProcessStepsBlock
        backgroundColor="#262154"
        steps={[
          {
            number: '1.',
            title: 'Discovery',
            iconSrc: '/wp-content/uploads/2026/03/Discover_HD.png',
            iconAlt: 'Discover icon',
            bullets: [
              'Aims',
              'Objectives',
              'Sustainability goals',
              'Strategy',
              'Pleasure and pain points',
              'What is the problem we are solving?',
            ],
          },
          {
            number: '2.',
            title: 'Analysis',
            iconSrc: '/wp-content/uploads/2026/03/Analytics_HD.png',
            iconAlt: 'Analytics icon',
            bullets: [
              'Measurable results',
              'Audience personas',
              'Skills required',
              'Success factors',
              'Sustainability targets',
              'Insights',
            ],
          },
          {
            number: '3.',
            title: 'Ideation',
            iconSrc: '/wp-content/uploads/2026/03/Ideation_HD.png',
            iconAlt: 'Ideation icon',
            bullets: [
              'Framestorming',
              'Brainstorming',
              'Journey mapping',
              'Sustainability review',
              'Concept development',
              'Prototyping and testing',
            ],
          },
          {
            number: '4.',
            title: 'Delivery',
            iconSrc: '/wp-content/uploads/2026/03/Delivery_HD.png',
            iconAlt: 'Delivery icon',
            bullets: [
              'Quality assurance',
              'Project Management',
              'Supplier management',
              'Compliance management',
              'Financial control',
              'Sustainability data',
            ],
          },
          {
            number: '5.',
            title: 'Review',
            iconSrc: '/wp-content/uploads/2026/03/Review_HD.png',
            iconAlt: 'Review icon',
            bullets: [
              'Qualitative research',
              'Social listening',
              'Impact and measurement',
              'Competitor analysis',
              'Sustainability measurement',
            ],
          },
          {
            number: '6.',
            title: 'Learnings',
            iconSrc: '/wp-content/uploads/2026/03/Learnings_HD.png',
            iconAlt: 'Learnings icon',
            bullets: ['Debrief reporting', 'Spend analysis', 'Sustainability report', 'KPIs'],
          },
          {
            number: '',
            title: '',
            iconSrc: '',
            iconAlt: '',
            bullets: [],
          },
        ]}
      />
      <SingleColumnBlock
        id="block-697202b7d7771"
        backgroundColor="#05010f"
        pb24
      >
        <h2 className="text-center"><span style={{ color: '#ffffff' }}>We understand what’s important to you</span></h2>
      </SingleColumnBlock>
      <TwoColumnsBlock
        id="block-697202b7d7d06"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <p>At Maxx Business Media , we believe that great delivery starts with understanding — not assumptions. While selecting the right talent matters, it’s our collective approach, behaviours and mindset that shape strong relationships and successful outcomes.</p>
            <p>We take the time to understand your business, your customers and the wider context of your objectives. Without this insight, it’s impossible to build teams with the skills, consistency and depth required to deliver with confidence.</p>
          </>
        }
        rightChildren={
          <>
            <p>Every client benefits from a clear account structure, transparent communication and built-in quality assurance, supported by senior oversight and proven processes.</p>
            <p>With these foundations in place, we focus on what matters most: delivering with care, clarity and momentum.</p>
          </>
        }
      />
      <CoreValuesBlock
        id="block-6980b113ee6a0"
        backgroundColor="#05010f"
        items={[
          {
            iconSrc: '/wp-content/uploads/2026/03/Inquisitive-by-nature.png',
            iconAlt: 'Inquisitive icon',
            title: 'Inquisitive by nature',
            description: (
              <>
                <p>We ask the right questions before proposing solutions.</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Clear-Accountability.png',
            iconAlt: 'Accountability icon',
            title: 'Clear accountability',
            description: (
              <>
                <p>Transparent teams and defined ownership at every stage.</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Built-In-Quality.png',
            iconAlt: 'Quality icon',
            title: 'Built-in quality',
            description: (
              <>
                <p>Senior oversight and proven processes as standard.</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Delivery-As-A-Given.png',
            iconAlt: 'Award icon',
            title: 'Delivery as a given',
            description: (
              <>
                <p>Logistics and execution are expected – not a differentiator.</p>
              </>
            ),
          },
          {
            iconSrc: '/wp-content/uploads/2026/03/Respectful-Partnership.png',
            iconAlt: 'Partnership icon',
            title: 'Respectful partnership',
            description: (
              <>
                <p>Honest, professional and committed collaboration.</p>
              </>
            ),
          },
        ]}
      />
      <FullWidthMediaBlock
        id="block-69df5020677d7"
        minHeight
        mediaType="image"
        src="/wp-content/uploads/2026/03/Sibos-Foodhall1.jpg"
        alt="Sibos foodhall"
        width="2048"
        height="1152"
        srcSet="/wp-content/uploads/2026/03/Sibos-Foodhall1.jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
        parallaxSpeed=".8"
      />
      <CompanyHistoryBlock
        id="block-6980b113eed3b"
        backgroundColor="#1e1a27"
        variant="py4"
        sections={[
          {
            borderClass: 'border-rapier-gradient-light',
            bgSecondary: true,
            flexWithBtn: true,
            content: (
              <>
                <h3>Sustainability</h3>
                <p><span style={{ color: '#cdcccf' }}>Maxx Business Media  is dedicated to a sustainable future for the events and exhibition industry. We have worked with isla, an independent body founded by events professionals and industry leaders to implement our own sustainability strategy. isla brings together expertise from across the entire events sector and empowers agencies with the confidence, knowledge, and resources needed to confidently and consistently deliver sustainable events.</span></p>
                <p><span style={{ color: '#cdcccf' }}>Maxx Business Media  is using{' '}<strong>TRACE</strong>, the definitive carbon measurement platform for sustainable events, powered by isla, the industry body driving events to a net zero future.</span></p>
              </>
            ),
          },
          {
            borderClass: 'border-rapier-gradient-light',
            bgSecondary: true,
            flexWithBtn: true,
            content: (
              <>
                <h3 className="text-left">Quality standards</h3>
                <p className="text-left"><span style={{ color: '#cdcccf' }}>Maxx Business Media  is committed to helping both our event and exhibitor clients as well as our suppliers comply with the regulations and ensure that processes are effective whilst not unnecessarily complicated.</span></p>
                <Link href="/our-approach/quality-standards" className="inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 border border-rapier-purple bg-transparent text-white hover:bg-rapier-purple min-w-[200px]">Find out more about our ISO standards ›</Link>
              </>
            ),
          },
        ]}
      />
      <AwardsCarouselBlock
        id="block-69666f4d8cf5d"
        backgroundColor="#05010f"
        headerChildren={
          <>
            <h1><span style={{ color: '#ffffff' }}>Our awards</span></h1>
            <p>We’re delighted to have been recognised on behalf of our team<br />{' '}and our clients for several leading global industry awards.<br />{' '}Find out more about the awards we’ve won.</p>
          </>
        }
        awards={[
          {
            level: 'silver',
            colorClass: 'color-silver',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'EcoVadis 2026',
            subtitle: 'Maxx Business Media ',
          },
          {
            level: 'finalist',
            colorClass: 'color-finalist',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'ABPCO Excellence Awards 2026',
            subtitle: 'Best Digital & Technology Provider Motability Scheme Live',
          },
          {
            level: 'bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Eventex Awards 2026',
            subtitle: 'Best Stand Design Swift Stand at Sibos 2025',
          },
          {
            level: 'bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Eventex Awards 2026',
            subtitle: 'Best Attendee Journey Sibos 2025',
          },
          {
            level: 'silver',
            colorClass: 'color-silver',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Conference & Events Awards 2026',
            subtitle: 'Best event by an agency Sibos 2025',
          },
          {
            level: 'Finalist',
            colorClass: 'color-finalist',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'CN Agency Awards',
            subtitle: 'Event of the Year – Public & Charity Motability Scheme Live',
          },
          {
            level: 'Finalist',
            colorClass: 'color-finalist',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'CN Agency Awards',
            subtitle: 'Event of the Year – Professional Services Sibos 2025',
          },
          {
            level: 'Finalist',
            colorClass: 'color-finalist',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'CN Agency Awards',
            subtitle: 'Event of the Year – Association PRI in Person 2025',
          },
          {
            level: 'Shortlisted',
            colorClass: 'color-shortlisted',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Memcom Excellence Awards 2025',
            subtitle: 'Best Event (Non Celebratory) – Under £100k Later Life Lending Summit',
          },
          {
            level: 'Bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'PRI in Person',
            subtitle: 'Eventex 2025 Green Event',
          },
          {
            level: 'silver',
            colorClass: 'color-silver',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'EcoVadis 2024',
            subtitle: 'Maxx Business Media ',
          },
          {
            level: 'Top 100 Agency',
            colorClass: 'color-position',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Event Index',
          },
          {
            level: 'Position: 21',
            colorClass: 'color-position',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'C&IT Top 50 Agency 2024',
          },
          {
            level: 'Gold',
            colorClass: 'color-gold',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Eventex Awards 2024',
            subtitle: 'Gold Agency',
          },
          {
            level: 'Gold',
            colorClass: 'color-gold',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Eventex Awards 2024',
            subtitle: 'Cisco Live Amsterdam, World of Solutions B2B Event',
          },
          {
            level: 'Platinum',
            colorClass: 'color-platinum',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: '13th Global Eventex Awards 2023',
            subtitle: 'Brand Experience (Financial Services) Swift – Sibos 2022',
          },
          {
            level: 'Gold',
            colorClass: 'color-gold',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: '13th Global Eventex Awards 2023',
            subtitle: 'Networking Event Swift – Sibos 2022',
          },
          {
            level: 'Bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: '13th Global Eventex Awards 2023',
            subtitle: 'B2B Event Swift – Sibos 2022',
          },
          {
            level: 'Bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: '13th Global Eventex Awards 2023',
            subtitle: 'Partner Engagement Event Swift – Sibos 2022',
          },
          {
            level: 'Bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: '13th Global Eventex Awards 2023',
            subtitle: 'Exhibition Experience Swift – Sibos 2022',
          },
          {
            level: 'Diamond',
            colorClass: 'color-diamond',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'World Exhibition Stand Awards 2020',
            subtitle: 'Best Feature Area SWIFT – Discover zone at Sibos',
          },
          {
            level: 'Platinum',
            colorClass: 'color-platinum',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'World Exhibition Stand Awards 2020',
            subtitle: 'Best Stand – 1,000 sqm+ SWIFT – Discover zone at Sibos',
          },
          {
            level: 'Platinum',
            colorClass: 'color-platinum',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'World Exhibition Stand Awards 2020',
            subtitle: 'Best Stand at a Finance Event SWIFT stand at Sibos',
          },
          {
            level: 'Gold',
            colorClass: 'color-gold',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'World Exhibition Stand Awards 2020',
            subtitle: 'Best Stand 49 – 100sqm Mastercard at Sibos',
          },
          {
            level: 'gold',
            colorClass: 'color-gold',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Global Eventex Awards 2020',
            subtitle: 'Association meeting RCOG World Congress 2019',
          },
          {
            level: 'Bronze',
            colorClass: 'color-bronze',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Global Eventex Awards 2020',
            subtitle: 'Medical Congress RCOG World Congress 2019',
          },
          {
            level: 'Finalist',
            colorClass: 'color-finalist',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'Global Eventex Awards 2020',
            subtitle: 'Brand Experience – Financial Services Sibos',
          },
          {
            level: 'Winner',
            colorClass: 'color-winner',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'EventsAir Client Innovation Awards',
            subtitle: 'Best Attendee App – EMEA Region',
          },
          {
            level: 'Top 20 Employer',
            colorClass: 'color-position',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'C&IT Awards',
            subtitle: 'Best Places to Work 2019',
          },
        ]}
        cta={{ label: 'View more awards', href: '/our-awards' }}
      />
      <TestimonialBlock
        id="block-6980b39533deb"
        backgroundColor="#262154"
        heading="What our clients say"
        testimonials={[
          {
            photoSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
            photoAlt: 'Exhibition stands at Cisco World of Solutions',
            quote: 'The strength of the Maxx Business Media  team not only lies in their creativity but also on the work ethic and professionalism. I strongly recommend them to anyone who is looking to take their event to the next level.',
            clientName: 'Marketing Manager',
            clientCompany: 'Cisco Live World of Solutions​',
          },
          {
            photoSrc: '/wp-content/uploads/2026/03/PRI-in-Person-3.jpg',
            photoAlt: 'PRI in Person',
            quote: 'You really get a sense of being in safe hands when working with Maxx Business Media  and I would not hesitate in recommending them to any event planner.',
            clientName: 'Event Director',
            clientTitle: 'Principles for Responsible Investment',
          },
          {
            photoSrc: '/wp-content/uploads/2026/03/Motability-2.jpg',
            photoAlt: 'Motability Scheme Live',
            quote: 'Working with Maxx Business Media  has elevated our programme through organised, engaging events, professional attention to detail, and proactive partnership that creates meaningful, accessible experiences.',
            clientName: 'Events and Marketing Manager',
            clientTitle: 'Motability Operations',
          },
        ]}
      />
    </main>
  );
}
