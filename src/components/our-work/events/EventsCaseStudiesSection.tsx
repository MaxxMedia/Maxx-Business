import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EVENTS_FILTERS = [{ label: 'Events', value: 'events' }];

const EVENTS_CASE_STUDIES = [
  {
    slug: 'mid-year-executive-seminar',
    title: 'Mid-Year Executive Seminar',
    cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'denza-flash-charging-showcase',
    title: 'DENZA Flash Charging Showcase',
    cardImage: '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4-1024x676.jpg',
    cardAlt: 'DENZA cars and a FLASH charger outside',
  },
  {
    slug: 'bae-systems-agm',
    title: 'BAE Systems AGM',
    cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'motability-scheme-live-digital-event-ecosystem',
    title: 'Motability Scheme Live – Digital Event Ecosystem',
    cardImage:
      '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
    cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
  },
  {
    slug: 'motability-scheme-live',
    title: 'Motability Scheme Live',
    cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
    cardAlt: 'Motability Scheme Live event',
  },
  {
    slug: 'sibos-food-hall-closing-event',
    title: 'Sibos Food Hall & Closing Event',
    cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
    cardAlt: 'Sibos closing event',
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
