import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EVENTS_FILTERS = [{ label: 'Events', value: 'events' }];

const EVENTS_CASE_STUDIES = [
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Expo – Community & Brand Festival',
    cardImage: '/images/casestudy/Events/Casestudy1.jpg',
    cardAlt: 'Athletes competing in the Fitness Fest functional fitness arena',
  },
  {
    slug: 'fitness-fest-strength-endurance-showcase',
    title: 'Fitness Fest Live – Strength, Endurance & Brand Showcase',
    cardImage: '/images/casestudy/Events/Casestudy2.jpg',
    cardAlt: 'Fitness Fest Live strength, endurance and sponsor brand activation showcase',
  },
  {
    slug: 'diemex-vip-exhibitor-networking-evening',
    title: 'DIEMEX VIP & Exhibitor Networking Evening',
    cardImage: '/images/casestudy/Events/Casestudy3.jpg',
    cardAlt: 'DIEMEX VIP and exhibitor evening networking programme',
  },
  {
    slug: 'maxx-digital-event-ecosystem-visitor-platform',
    title: 'Maxx Business Media – Digital Event Ecosystem & Visitor Platform',
    cardImage: '/images/casestudy/Events/Casestudy4.jpg',
    cardAlt: 'Maxx Business Media unified digital registration and visitor platform',
  },
  {
    slug: 'indiametexpo-diemex-executive-industry-seminar',
    title: 'IndiaMetExpo & DIEMEX Executive Industry Seminar',
    cardImage: '/images/casestudy/Events/Casestudy5.jpg',
    cardAlt: 'Industry leaders attending an executive seminar at IndiaMetExpo and DIEMEX',
  },
  {
    slug: 'maxx-awards-gala-industry-networking',
    title: 'Maxx Business Media Awards, Gala & Industry Networking',
    cardImage: '/images/casestudy/Events/Casestudy6.jpg',
    cardAlt: 'Maxx Business Media awards ceremony and industry networking gala',
  },
  {
    slug: 'fitness-fest-challenge-competitions-activation',
    title: 'Fitness Fest Challenge – Live Competitions & Brand Activation',
    cardImage: '/images/casestudy/Events/Casestudy7.jpg',
    cardAlt: 'Fitness Fest live competitions and interactive sponsor challenges',
  },
  {
    slug: 'indiametexpo-product-launch-technical-live-demo',
    title: 'IndiaMetExpo Product Launch & Technical Live Demo',
    cardImage: '/images/casestudy/Events/Casestudy8.jpg',
    cardAlt: 'IndiaMetExpo product unveiling, media briefing and live technical demo',
  },
];

/** Filterable event case studies grid section for `/our-work/events`. */
export default function EventsCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-69c527cf9e83c"
      backgroundColor="#05010f"
      initialCategory="events"
      filterSectors={[]}
      filters={EVENTS_FILTERS}
      initialItems={EVENTS_CASE_STUDIES}
    />
  );
}
