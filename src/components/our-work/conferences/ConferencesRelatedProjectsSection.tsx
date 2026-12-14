import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_CONFERENCE_PROJECTS = [
  {
    slug: '',
    title: 'Renault Pro+ Conference',
    image: '/wp-content/uploads/2026/06/Renault-Pro-Conference1.jpg',
    alt: 'Renault Pro Conference',
  },
  {
    slug: '',
    title: 'PRI in Person – Conference',
    image: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-2048x1578.jpg',
    alt: 'PRI-in-Person Conference',
  },
  {
    slug: '',
    title: 'Renault Group Dealer Conference',
    image: '/wp-content/uploads/2023/06/Renault-Group-Dealer-Conference-6-2048x1578.jpg',
    alt: 'Renault Group Dealer Conference',
  },
];

/** Related conference projects grid section for `/our-work/conferences`. */
export default function ConferencesRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_CONFERENCE_PROJECTS}
    />
  );
}
