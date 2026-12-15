import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_SPONSORSHIP_PROJECTS = [
  {
    slug: '',
    title: 'Diemex - Sponsorship',
    image: '/images/casestudy/sponsorship/Casestudy1.jpg',
    alt: 'Diemex sponsorship',
  },
  {
    slug: '',
    title: 'Diemex – Outdoor Sponsorship',
    image: '/images/casestudy/sponsorship/Casestudy2.jpg',
    alt: 'Diemex outdoor sponsorship',
  },
  {
    slug: '',
    title: 'Indiamet – Sponsorship',
    image: '/images/casestudy/sponsorship/Casestudy3.jpg',
    alt: 'Indiamet sponsorship',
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
