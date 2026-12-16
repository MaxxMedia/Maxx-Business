import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EVENTS_PROJECTS = [
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest Expo – Community & Brand Festival',
    image: '/images/casestudy/Events/Casestudy1.jpg',
    alt: 'Athletes competing in the Fitness Fest functional fitness arena',
  },
  {
    slug: 'fitness-fest-strength-endurance-showcase',
    title: 'Fitness Fest Live – Strength, Endurance & Brand Showcase',
    image: '/images/casestudy/Events/Casestudy2.jpg',
    alt: 'Fitness Fest Live strength, endurance and sponsor brand activation showcase',
  },
  {
    slug: 'diemex-vip-exhibitor-networking-evening',
    title: 'DIEMEX VIP & Exhibitor Networking Evening',
    image: '/images/casestudy/Events/Casestudy3.jpg',
    alt: 'DIEMEX VIP and exhibitor evening networking programme',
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
