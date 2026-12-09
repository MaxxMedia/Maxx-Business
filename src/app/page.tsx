import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import ScrollAnimatedServices from '@/components/blocks/ScrollAnimatedServices';
import ImageGalleryBlock from '@/components/blocks/ImageGalleryBlock';
import ButtonBlock from '@/components/blocks/ButtonBlock';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import AwardsCarouselBlock from '@/components/blocks/AwardsCarouselBlock';
import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';

export const metadata: Metadata = {
  title: 'Rapiergroup | Creating Powerful Human Experiences',
  description: 'Rapiergroup creates powerful human experiences by connecting people and brands. We deliver events, exhibitions, virtual events and more.',
};

export default function HomePage() {
  return (
    <main>
      <HeroBanner
        id="block-6966266a4d053"
        fullHeight
        borderBottomWhite
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        videoSrc="/wp-content/uploads/2026/03/Website-1920x1080-All-Stock-LOOP-Creative-CL.mp4"
        wideCol
        heading={{ level: 1, text: 'Creating Powerful Human Experiences' }}
        description="Rapiergroup brings people together and moves brands forward. We’re an award-winning agency delivering integrated events, experiences and exhibitions across the globe."
        cta={{ label: 'Explore our work', href: '/our-work' }}
      />
      <TwoColumnsBlock
        id="block-69663a243c5c2"
        backgroundColor="#1e1a27"
        pt5
        showDivider
        leftChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}><strong>Connecting People and Brands</strong></span></h2>
          </>
        }
        rightChildren={
          <>
            <p>Everything we do is designed to connect people and brands in meaningful ways. We work in partnership with our clients, taking a consultative, human-first approach to strategy and creativity. The result is experiences that engage audiences, strengthen relationships and deliver measurable impact.</p>
            <p>&nbsp;</p>
            <p><strong>Our services bring together strategy, creative design and event delivery to create impactful brand experiences. Explore how we support clients across every stage of the journey.</strong></p>
          </>
        }
        rightNoMarginBottom
      />
      <ScrollAnimatedServices
        id="block-6995afbc11b92"
        backgroundColor="#1e1a27"
        heading="Our services"
        cards={[
          {
            title: 'Integrated live experiences',
            href: '/our-work/integrated-live-experiences',
            description: (
              <>
                <p>Complex, multi-venue, multi-day and global, this is where we excel. We unite show management, technical direction, stage and environment design, multimedia, registration and engagement to create seamless journeys across conferences, exhibitions and social programmes. The result: a smooth production ecosystem with creative clarity, operational precision and performance tracked through accurate analytics and reporting.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/integrated-live-experiences',
            imageSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
            imageAlt: 'Exhibition stands at Cisco World of Solutions',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Conferences',
            href: '/our-work/conferences',
            description: (
              <>
                <p>Turn pivotal moments into outcomes. Rapiergroup designs and delivers conferences end to end, blending strategy, content, creative and seamless production so audiences gain clarity and direction. With integrated event production, logistics, digital registration and onsite technology, plus ISO/GDPR-aligned governance, we remove complexity and demonstrate impact through attendee tracking and outcomes-focused reporting.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/conferences',
            imageSrc: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
            imageAlt: 'RCOG World Congress Event',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Exhibitions',
            href: '/our-work/professional-exhibition-organisers',
            description: (
              <>
                <p>Make every square metre work harder. From content and design & build to staff preparation, live management and engagement, Rapiergroup creates exhibition environments that attract and convert. Programme management, data, analytics and insights ensure alignment with commercial goals, helping you capture attention and long-term value.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/professional-exhibition-organisers',
            imageSrc: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
            imageAlt: 'BCI exhibition stand',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Events',
            href: '/our-work/events',
            description: (
              <>
                <p>When you need a moment to deliver more, whether that’s gala dinners, celebrations, media launches, building openings, hospitality or hybrid formats, we craft experiences that connect audiences to your story and objectives. Our multidisciplinary team leads production, logistics, creative, design and digital technology, backed by rigorous project management and clear ROI measurement.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/events',
            imageSrc: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-2.jpg',
            imageAlt: 'Audi Pro Track and Graduation',
            imageWidth: '2072',
            imageHeight: '1596',
          },
          {
            title: 'Sponsorship & Activation',
            href: '/our-work/sponsorship-activation',
            description: (
              <>
                <p>Unlock revenue and amplify reach. From planning to activation, Rapiergroup builds sponsorship programmes that deliver value for partners and audiences. Integrated project management, strategy and analytics ensure clear deliverables, transparent performance and measurable return on every package.</p>
              </>
            ),
            ctaLabel: 'Learn more',
            ctaHref: '/our-work/sponsorship-activation',
            imageSrc: '/wp-content/uploads/2026/03/Sponsorship3.jpg',
            imageAlt: 'Sibos sponsorship',
            imageWidth: '1063',
            imageHeight: '707',
          },
        ]}
      />
      <ImageGalleryBlock
        id="block-69724b5c621a1"
        backgroundColor="#05010f"
        title="Case studies"
        subtitle="It's our simple passion and purpose, and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
        items={[
          {
            src: '/wp-content/uploads/2026/11/Sibos26_7.jpg',
            alt: '',
            width: '2072',
            height: '1596',
            caption: 'Sibos',
          },
          {
            src: '/wp-content/uploads/2026/03/SS03.jpg',
            alt: 'Swift stand at Sibos',
            width: '2072',
            height: '1596',
            caption: 'Swift stand at Sibos',
          },
          {
            src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
            alt: 'Exhibition stands at Cisco World of Solutions',
            width: '2072',
            height: '1596',
            caption: 'Cisco Live World of Solutions',
          },
          {
            src: '/wp-content/uploads/2026/03/PRI-in-Person-1.jpg',
            alt: 'PRI in Person',
            width: '2072',
            height: '1596',
            caption: 'PRI in Person',
          },
          {
            src: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1.jpg',
            alt: 'RCOG World Congress',
            width: '1920',
            height: '1080',
            caption: 'RCOG World Congress',
          },
        ]}
      />
      <ButtonBlock
        id="block-69b810351a2f4"
        backgroundColor="#05010f"
        paddingTop="15px"
        paddingBottom="60px"
        buttons={[
          {
            href: '/our-work',
            label: 'View more of our work',
            variant: 'outline-light',
            className: 'min-w-[200px]',
          },
        ]}
      />
      <LogoCarouselBlock
        id="block-696666e05458f"
        topBorderWhite
        title="Trusted by global brands"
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
      <SingleColumnBlock
        id="home-single-col"
        whiteBorder
      >
        <h3 className="text-center">We’re an award-winning agency delivering integrated events, experiences and exhibitions across the globe.</h3>
        <h3 className="text-center"><span style={{ color: '#f2c418' }}>We create Powerful Human Experiences, Connecting People and Brands.</span></h3>
      </SingleColumnBlock>
      <AwardsCarouselBlock
        id="block-69666f4d8cf5d"
        backgroundColor="#05010f"
        headerChildren={
          <>
            <h2><span style={{ color: '#ffffff' }}><strong>Awards & Recognition</strong></span></h2>
            <p>We’re delighted to have been recognised on behalf of our team<br />{' '}and our clients for several leading global industry awards.</p>
          </>
        }
        awards={[
          {
            level: 'silver',
            colorClass: 'color-silver',
            iconUrl: '/wp-content/themes/rapier-theme/assets/img/icons/award-icon.png',
            title: 'EcoVadis 2026',
            subtitle: 'Rapiergroup',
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
            subtitle: 'Rapiergroup',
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
      <FullWidthMediaBlock
        id="block-6aec8bc6799ca"
        innerBorder
        mediaType="image"
        src="/wp-content/uploads/2026/03/Rapiergroup-team.jpg"
        alt="Rapiergroup team members"
        width="2048"
        height="745"
        srcSet="/wp-content/uploads/2026/03/Rapiergroup-team.jpg 2048w"
        sizes="auto, (max-width: 2048px) 100vw, 2048px"
      />
      <SingleColumnBlock
        id="block-69667186cfee4"
        backgroundColor="#1e1a27"
        pb24
      >
        <h2 className="text-center"><strong><span style={{ color: '#ffffff' }}>Why Rapiergroup</span></strong></h2>
        <p className="text-center">Rapiergroup brings together the{' '}<strong>most talented</strong>, driven individuals in the event industry, pulling together to achieve{' '}<strong>excellence</strong>. Here, employee culture means everything. By actively and sincerely nurturing the talent that comes through our door, we foster creativity and collaboration that exceeds our clients’ expectations on the smallest and largest projects.</p>
      </SingleColumnBlock>
      <ButtonBlock
        id="block-69ba83f05f551"
        backgroundColor="#1e1a27"
        paddingTop="8px"
        paddingBottom="50px"
        buttons={[
          {
            href: '/our-approach',
            label: 'Our approach',
            variant: 'light',
            className: 'min-w-[200px]',
          },
        ]}
      />
    </main>
  );
}
