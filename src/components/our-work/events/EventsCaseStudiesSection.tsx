import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EVENTS_FILTERS = [{ label: 'Events', value: 'events' }];

const EVENTS_CASE_STUDIES = [
  {
    slug: 'mid-year-executive-seminar',
    title: 'Mid-Year Executive Seminar',
    cardImage: '/images/casestudy/Events/Casestudy1.jpg',
    cardAlt: '',
  },
  {
    slug: 'denza-flash-charging-showcase',
    title: 'DENZA Flash Charging Showcase',
    cardImage: '/images/casestudy/Events/Casestudy2.jpg',
    cardAlt: 'DENZA cars and a FLASH charger outside',
  },
  {
    slug: 'bae-systems-agm',
    title: 'BAE Systems AGM',
    cardImage: '/images/casestudy/Events/Casestudy3.jpg',
    cardAlt: '',
  },
  {
    slug: 'motability-scheme-live-digital-event-ecosystem',
    title: 'Motability Scheme Live – Digital Event Ecosystem',
    cardImage:
      '/images/casestudy/Events/Casestudy4.jpg',
    cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
  },
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Expo – Community & Brand Festival',
    cardImage: '/images/casestudy/Events/Casestudy5.jpg',
    cardAlt: 'Fitness Fest Expo Community and Brand Festival',
  },
  {
    slug: 'sibos-food-hall-closing-event',
    title: 'Sibos Food Hall & Closing Event',
    cardImage: '/images/casestudy/Events/Casestudy6.jpg',
    cardAlt: 'Sibos closing event',
  },
  {
    slug: 'austral-uk-press-launch',
    title: 'Renault Group Press Launch',
    cardImage: '/images/casestudy/Events/Casestudy7.jpg',
    cardAlt: 'Renault Group Press Launch',
  },
  {
    slug: 'audi-pro-track-and-graduation',
    title: 'Audi Pro Track and Graduation',
    cardImage: '/images/casestudy/Events/Casestudy8.jpg',
    cardAlt: 'Audi Pro Track and Graduation',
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
