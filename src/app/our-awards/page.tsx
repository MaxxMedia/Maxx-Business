import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import AwardsTimelineBlock from '@/components/blocks/AwardsTimelineBlock';

export const metadata: Metadata = {
  title: 'Our awards | Maxx Business Media ',
  description: 'We\'re delighted to have been recognised on behalf of our team and our clients for several leading global industry awards.',
};

export default function OurAwardsPage() {
  return (
    <main>
      <HeroBanner
        id="block-697a5095a2a9b"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Awards.jpg',
          alt: 'Awards shelf in Maxx Business Media  office',
          width: '2072',
          height: '1000',
          srcSet: '/wp-content/uploads/2026/03/Awards.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.6}
        wideCol
        heading={{ level: 1, text: 'Our awards' }}
        description="We’re delighted to have been recognised on behalf of our team and our clients for several leading global industry awards."
      />
      <AwardsTimelineBlock
        id="block-697a5095a30c4"
        backgroundColor="#1e1a27"
        leftSideImages={[
          { src: '/wp-content/uploads/2026/03/Swift-5.jpg', alt: 'Swift Stand at Sibos' },
          {
            src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
            alt: 'Exhibition stands at Cisco World of Solutions',
          },
          {
            src: '/wp-content/uploads/2026/03/Later-Life-Lending-Summit-1.jpg',
            alt: 'Later Life Lending Summit',
          },
        ]}
        rightSideImages={[
          { src: '/wp-content/uploads/2026/03/Motability-4.jpg', alt: 'Motability Scheme Live' },
          { src: '/wp-content/uploads/2026/03/PRI-in-Person-4.jpg', alt: 'PRI in Person' },
        ]}
        brackets={[
          {
            year: '2026',
            color: '#ce2fcb',
            side: 'right',
            hasYearConnection: true,
            cards: [
              {
                tierVariant: 'silver',
                tierLabel: 'SILVER',
                hasBadgeIcon: true,
                title: 'EcoVadis 2026',
                subtitle: 'Maxx Business Media ',
              },
              {
                specialBadgeVariant: 'finalist',
                specialBadgeText: 'FINALIST',
                title: 'ABPCO Excellence Awards 2026',
                subtitle: 'Best Digital & Technology Provider',
                description: 'Motability Scheme Live',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: 'Eventex Awards 2026',
                subtitle: 'Best Stand Design',
                description: 'Swift Stand at Sibos 2025',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: 'Eventex Awards 2026',
                subtitle: 'Best Attendee Journey',
                description: 'Sibos 2025',
              },
              {
                tierVariant: 'silver',
                tierLabel: 'SILVER',
                hasBadgeIcon: true,
                title: 'Conference & Events Awards 2026',
                subtitle: 'Best event by an agency',
                description: 'Sibos 2025',
              },
              {
                specialBadgeVariant: 'finalist',
                specialBadgeText: 'FINALIST',
                title: 'CN Agency Awards',
                subtitle: 'Event of the Year – Public & Charity',
                description: 'Motability Scheme Live',
              },
              {
                specialBadgeVariant: 'finalist',
                specialBadgeText: 'FINALIST',
                title: 'CN Agency Awards',
                subtitle: 'Event of the Year – Professional Services',
                description: 'Sibos 2025',
              },
              {
                specialBadgeVariant: 'finalist',
                specialBadgeText: 'FINALIST',
                title: 'CN Agency Awards',
                subtitle: 'Event of the Year – Association',
                description: 'PRI in Person 2025',
              },
            ],
          },
          {
            year: '2025',
            color: '#c6d22d',
            side: 'left',
            hasYearConnection: true,
            cards: [
              {
                specialBadgeVariant: 'shortlisted',
                specialBadgeText: 'SHORTLISTED',
                title: 'Memcom Excellence Awards 2025',
                subtitle: 'Best Event (Non Celebratory) – Under £100k',
                description: 'Later Life Lending Summit',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: 'PRI in Person',
                subtitle: 'Eventex 2025',
                description: 'Green Event',
              },
            ],
          },
          {
            year: '2024',
            color: '#f2c418',
            side: 'right',
            hasYearConnection: true,
            cards: [
              {
                tierVariant: 'silver',
                tierLabel: 'SILVER',
                hasBadgeIcon: true,
                title: 'EcoVadis 2024',
                subtitle: 'Maxx Business Media ',
              },
              {
                specialLabelText: 'Top 100 Agency',
                specialLabelColor: '#f2c418',
                title: '',
                subtitle: 'Event Index',
              },
              {
                specialLabelText: 'Position: 21',
                specialLabelColor: '#f2c418',
                title: '',
                subtitle: 'C&IT Top 50 Agency 2024',
              },
              {
                tierVariant: 'gold',
                tierLabel: 'GOLD',
                hasBadgeIcon: true,
                title: 'Eventex Awards 2024',
                subtitle: 'Gold Agency',
              },
              {
                tierVariant: 'gold',
                tierLabel: 'GOLD',
                hasBadgeIcon: true,
                title: 'Eventex Awards 2024',
                subtitle: 'Cisco Live Amsterdam, World of Solutions',
                description: 'B2B Event',
              },
            ],
          },
          {
            year: '2023',
            color: '#e28430',
            side: 'left',
            hasYearConnection: true,
            cards: [
              {
                tierVariant: 'platinum',
                tierLabel: 'PLATINUM',
                hasBadgeIcon: true,
                title: '13th Global Eventex Awards 2023',
                subtitle: 'Brand Experience (Financial Services)',
                description: 'Swift – Sibos 2022',
              },
              {
                tierVariant: 'gold',
                tierLabel: 'GOLD',
                hasBadgeIcon: true,
                title: '13th Global Eventex Awards 2023',
                subtitle: 'Networking Event',
                description: 'Swift – Sibos 2022',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: '13th Global Eventex Awards 2023',
                subtitle: 'B2B Event',
                description: 'Swift – Sibos 2022',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: '13th Global Eventex Awards 2023',
                subtitle: 'Partner Engagement Event',
                description: 'Swift – Sibos 2022',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: '13th Global Eventex Awards 2023',
                subtitle: 'Exhibition Experience',
                description: 'Swift – Sibos 2022',
              },
            ],
          },
          {
            year: '2020',
            color: '#ac3c73',
            side: 'right',
            hasYearConnection: true,
            cards: [
              {
                tierVariant: 'diamond',
                tierLabel: 'DIAMOND',
                hasBadgeIcon: true,
                title: 'World Exhibition Stand Awards 2020',
                subtitle: 'Best Feature Area',
                description: 'SWIFT – Discover zone at Sibos',
              },
              {
                tierVariant: 'platinum',
                tierLabel: 'PLATINUM',
                hasBadgeIcon: true,
                title: 'World Exhibition Stand Awards 2020',
                subtitle: 'Best Stand – 1,000 sqm+',
                description: 'SWIFT – Discover zone at Sibos',
              },
              {
                tierVariant: 'platinum',
                tierLabel: 'PLATINUM',
                hasBadgeIcon: true,
                title: 'World Exhibition Stand Awards 2020',
                subtitle: 'Best Stand at a Finance Event',
                description: 'SWIFT stand at Sibos',
              },
              {
                tierVariant: 'gold',
                tierLabel: 'GOLD',
                hasBadgeIcon: true,
                title: 'World Exhibition Stand Awards 2020',
                subtitle: 'Best Stand 49 – 100sqm',
                description: 'Mastercard at Sibos',
              },
              {
                tierVariant: 'gold',
                tierLabel: 'GOLD',
                hasBadgeIcon: true,
                title: 'Global Eventex Awards 2020',
                subtitle: 'Association meeting',
                description: 'RCOG World Congress 2019',
              },
              {
                tierVariant: 'bronze',
                tierLabel: 'BRONZE',
                hasBadgeIcon: true,
                title: 'Global Eventex Awards 2020',
                subtitle: 'Medical Congress',
                description: 'RCOG World Congress 2019',
              },
              {
                specialBadgeVariant: 'finalist',
                specialBadgeText: 'FINALIST',
                title: 'Global Eventex Awards 2020',
                subtitle: 'Brand Experience – Financial Services',
                description: 'Sibos',
              },
            ],
          },
          {
            year: '2019',
            color: '#a97cca',
            side: 'left',
            hasEndMarker: true,
            cards: [
              {
                specialBadgeVariant: 'winner',
                specialBadgeText: 'WINNER',
                title: 'EventsAir Client Innovation Awards',
                subtitle: 'Best Attendee App – EMEA Region',
              },
              {
                specialLabelText: 'Top 20 Employer',
                specialLabelColor: '#a97cca',
                title: 'C&IT Awards',
                subtitle: 'Best Places to Work 2019',
              },
            ],
          },
        ]}
      />
    </main>
  );
}
