import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EVENTS_PROJECTS = [
  {
    slug: '',
    title: 'Mid-Year Executive Seminar',
    image: '/wp-content/uploads/2026/08/Executive-summit-2.jpg',
    alt: '',
  },
  {
    slug: '',
    title: 'DENZA Flash Charging Showcase',
    image: '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4.jpg',
    alt: 'DENZA cars and a FLASH charger outside',
  },
  {
    slug: '',
    title: 'BAE Systems AGM',
    image: '/wp-content/uploads/2026/08/BAE-AGM-2.jpg',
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
