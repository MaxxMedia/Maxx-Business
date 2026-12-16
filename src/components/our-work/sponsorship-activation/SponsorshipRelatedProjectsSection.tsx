import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_SPONSORSHIP_PROJECTS = [
  {
    slug: 'diemex-title-sponsorship',
    title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
    image: '/images/casestudy/sponsorship/Casestudy1.jpg',
    alt: 'DIEMEX Title and Presenting Sponsorship',
  },
  {
    slug: 'diemex-outdoor-venue-branding',
    title: 'DIEMEX Outdoor, Registration & Venue Brand Activation',
    image: '/images/casestudy/sponsorship/Casestudy2.jpg',
    alt: 'DIEMEX Venue and Registration Brand Activation',
  },
  {
    slug: 'indiametexpo-conference-sponsorship',
    title: 'IndiaMetExpo Conference & Stage Sponsorship',
    image: '/images/casestudy/sponsorship/Casestudy3.jpg',
    alt: 'IndiaMetExpo Conference and Stage Sponsorship',
  },
];

/** Related sponsorship projects grid section for `/our-work/sponsorship-activation`. */
export default function SponsorshipRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="Explore how Maxx Business Media connects sponsors and brands with targeted audiences across DIEMEX, IndiaMetExpo, Fitness Fest, and our industrial media platforms."
      cards={RELATED_SPONSORSHIP_PROJECTS}
    />
  );
}
