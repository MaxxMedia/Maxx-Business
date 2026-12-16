import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';

const AUTOMOTIVE_CASE_STUDIES = [
  {
    slug: 'denza-flash-charging-showcase',
    title: 'DENZA Flash Charging Showcase',
    cardImage: '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4-1024x676.jpg',
    cardAlt: 'DENZA cars and a FLASH charger outside',
  },
  {
    slug: 'motability-scheme-live-digital-event-ecosystem',
    title: 'Motability Scheme Live – Digital Event Ecosystem',
    cardImage:
      '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
    cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
  },
  {
    slug: 'renault-pro-conference',
    title: 'Renault Pro+ Conference',
    cardImage: '/images/casestudy/Events/Casestudy2.jpg',
    cardAlt: 'Renault Pro Conference',
  },
  {
    slug: 'renault-at-commercial-vehicle-show',
    title: 'Renault at Commercial Vehicle Show',
    cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
    cardAlt: 'A van at the CV show in Birmigham',
  },
  {
    slug: 'diemex-title-sponsorship',
    title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
    cardAlt: 'DIEMEX Title and Presenting Sponsorship',
  },
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Expo – Community & Brand Festival',
    cardImage: '/images/casestudy/Events/Casestudy5.jpg',
    cardAlt: 'Fitness Fest Expo Community and Brand Festival',
  },
  {
    slug: 'renault-group-uk-dealer-conference',
    title: 'Renault Group Dealer Conference',
    cardImage: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-1024x789.jpg',
    cardAlt: 'Renault Group Dealer Conference',
  },
  {
    slug: 'austral-uk-press-launch',
    title: 'Renault Group Press Launch',
    cardImage: '/wp-content/uploads/2023/07/Renault-Group-Press-Launch-7-1024x789.jpg',
    cardAlt: 'Renault Group Press Launch',
  },
  {
    slug: 'audi-pro-track-and-graduation',
    title: 'Audi Pro Track and Graduation',
    cardImage: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-3-1024x789.jpg',
    cardAlt: 'Audi Pro Track and Graduation',
  },
];

/** Filterable automotive case studies grid section for `/our-work/automotive`. */
export default function AutomotiveCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Automotive Event Agency"
      description={
        <p>
          Our work in the automotive sector spans product launches, dealer engagement, exhibition
          programmes and brand‑building experiences across global markets. These projects show how
          we help automotive brands showcase innovation, deepen customer connection, and bring their
          stories to life with clarity and impact.
        </p>
      }
      initialCategory="all"
      filterSectors={['38']}
      filters={WORK_CATEGORY_FILTERS}
      initialItems={AUTOMOTIVE_CASE_STUDIES}
    />
  );
}
