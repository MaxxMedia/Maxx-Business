import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_CONFERENCE_PROJECTS = [
  {
    slug: '',
    title: 'Diemex Conference',
    image: '/images/casestudy/Conference/Casestudy1.jpg',
    alt: 'Diemex Conference',
  },
  {
    slug: '',
    title: 'Indiamet – Conference',
    image: '/images/casestudy/Conference/Casestudy2.jpg',
    alt: 'Diemex Conference',
  },
  {
    slug: '',
    title: 'Fitness Fest Conference',
    image: '/images/casestudy/Conference/Casestudy3.jpg',
    alt: 'Fitness Fest Conference',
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
