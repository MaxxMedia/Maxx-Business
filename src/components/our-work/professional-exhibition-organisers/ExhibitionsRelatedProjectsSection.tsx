import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EXHIBITION_PROJECTS = [
  {
    slug: '',
    title: 'Diemex – Exhibition',
    image: '/images/casestudy/Exhibition/Casestudy1.jpg',
    alt: 'Diemex – Exhibition',
  },
  {
    slug: '',
    title: 'Indiamet – Exhibition',
    image: '/images/casestudy/Exhibition/Casestudy2.jpg',
    alt: '',
  },
  {
    slug: '',
    title: 'Indiamet – Exhibition',
    image: '/images/casestudy/Exhibition/Casestudy3.jpg',
    alt: 'Indiamet – Exhibition',
  },
];

/** Related exhibition projects grid section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_EXHIBITION_PROJECTS}
    />
  );
}
