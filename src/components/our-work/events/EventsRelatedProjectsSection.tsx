import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EVENTS_PROJECTS = [
  {
    slug: '',
    title: 'Fitness Fest – Event',
    image: '/images/casestudy/Events/Casestudy1.jpg',
    alt: 'Fitness Fest – Event',
  },
  {
    slug: '',
    title: 'Diemex – Exhibition',
    image: '/images/casestudy/Events/Casestudy2.jpg',
    alt: 'Diemex – Exhibition',
  },
  {
    slug: '',
    title: 'Indiamet – Exhibition',
    image: '/images/casestudy/Events/Casestudy3.jpg',
    alt: 'Indiamet – Exhibition',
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
