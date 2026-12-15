import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EVENTS_PROJECTS = [
  {
    slug: '',
    title: 'Mid-Year Executive Seminar',
    image: '/images/casestudy/Events/Casestudy1.jpg',
    alt: '',
  },
  {
    slug: '',
    title: 'DENZA Flash Charging Showcase',
    image: '/images/casestudy/Events/Casestudy2.jpg',
    alt: 'DENZA cars and a FLASH charger outside',
  },
  {
    slug: '',
    title: 'BAE Systems AGM',
    image: '/images/casestudy/Events/Casestudy3.jpg',
    alt: '',
  },
];

/** Related event projects grid section for `/our-work/events`. */
export default function EventsRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_EVENTS_PROJECTS}
    />
  );
}
