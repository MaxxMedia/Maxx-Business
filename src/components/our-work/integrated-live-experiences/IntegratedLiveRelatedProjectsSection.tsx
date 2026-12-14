import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_INTEGRATED_LIVE_PROJECTS = [
  {
    slug: '',
    title: 'Sibos',
    image: '/wp-content/uploads/2026/11/Sibos26_7-2048x1578.jpg',
    alt: '',
  },
  {
    slug: '',
    title: 'Swift Stand at Sibos',
    image: '/wp-content/uploads/2026/03/SS03-2048x1578.jpg',
    alt: 'Swift stand at Sibos',
  },
  {
    slug: '',
    title: 'Sibos',
    image: '/wp-content/uploads/2026/03/EXStage-2048x1578.jpg',
    alt: 'Sibos exhibitor stage',
  },
];

/** Related projects grid section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_INTEGRATED_LIVE_PROJECTS}
    />
  );
}
