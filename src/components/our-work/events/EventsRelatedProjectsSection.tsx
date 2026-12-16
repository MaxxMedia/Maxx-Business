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
      introDescription="Explore how Maxx Business Media brings communities, athletes, and corporate audiences together through Fitness Fest Expo, executive programmes, and live brand experiences."
      cards={RELATED_EVENTS_PROJECTS}
    />
  );
}
