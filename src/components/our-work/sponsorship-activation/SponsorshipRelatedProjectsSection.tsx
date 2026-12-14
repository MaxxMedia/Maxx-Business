import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_SPONSORSHIP_PROJECTS = [
  {
    slug: '',
    title: 'Denza Sponsorship',
    image: '/wp-content/uploads/2026/03/Denza3-2048x1578.jpg',
    alt: 'Denza launch event',
  },
  {
    slug: '',
    title: 'Sibos Sponsorship',
    image: '/wp-content/uploads/2026/03/Sponsorship_4-2048x1578.jpg',
    alt: 'Sibos outdoor sponsorship',
  },
  {
    slug: '',
    title: 'Cisco World of Solutions – Sponsorship',
    image: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-2048x1578.jpg',
    alt: 'Cisco sponsorship',
  },
];

/** Related sponsorship projects grid section for `/our-work/sponsorship-activation`. */
export default function SponsorshipRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_SPONSORSHIP_PROJECTS}
    />
  );
}
