import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const EVENTS_FILTERS = [{ label: 'Events', value: 'events' }];

const EVENTS_CASE_STUDIES = [
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Live – Strength & Functional Fitness Arena',
    cardImage: '/images/casestudy/Events/Casestudy1.jpg',
    cardAlt: 'Athletes competing in the Fitness Fest functional fitness arena',
  },
  {
    slug: 'denza-flash-charging-showcase',
    title: 'DIEMEX Tooling & Die Engineering Live Showcase',
    cardImage: '/images/casestudy/Events/Casestudy2.jpg',
    cardAlt: 'DIEMEX exhibitor booth demonstrating precision press and die tooling',
  },
  {
    slug: 'bae-systems-agm',
    title: 'IndiaMetExpo 3D Laser Scanning & Calibration Demo',
    cardImage: '/images/casestudy/Events/Casestudy3.jpg',
    cardAlt: 'Engineers performing 3D laser metrology scanning on a precision part',
  },
  {
    slug: 'motability-scheme-live-digital-event-ecosystem',
    title: 'DIEMEX Press Tools & Stamping Exhibitor Showcase',
    cardImage: '/images/casestudy/Events/Casestudy4.jpg',
    cardAlt: 'DIEMEX automotive stamping and press tools exhibition booth',
  },
  {
    slug: 'mid-year-executive-seminar',
    title: 'IndiaMetExpo & DIEMEX Executive Industry Seminar',
    cardImage: '/images/casestudy/Events/Casestudy5.jpg',
    cardAlt: 'Industry leaders attending an executive seminar at IndiaMetExpo and DIEMEX',
  },
  {
    slug: 'sibos-food-hall-closing-event',
    title: 'DIEMEX & IndiaMetExpo Industry Leadership Panel',
    cardImage: '/images/casestudy/Events/Casestudy6.jpg',
    cardAlt: 'Speakers on stage during the DIEMEX and IndiaMetExpo leadership panel',
  },
  {
    slug: 'audi-pro-track-and-graduation',
    title: 'Fitness Fest Expo – Equipment, Workouts & Brand Activation',
    cardImage: '/images/casestudy/Events/Casestudy7.jpg',
    cardAlt: 'Fitness Fest exhibition hall live workout and brand activation zone',
  },
  {
    slug: 'austral-uk-press-launch',
    title: 'DIEMEX Flagship Exhibitor Launch & Networking Stage',
    cardImage: '/images/casestudy/Events/Casestudy8.jpg',
    cardAlt: 'DIEMEX central pavilion stage and exhibitor networking lounge',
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
