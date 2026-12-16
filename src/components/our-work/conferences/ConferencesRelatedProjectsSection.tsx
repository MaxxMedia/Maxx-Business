import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_CONFERENCE_PROJECTS = [
  {
    slug: 'fitness-fest-conference-wellness-forum',
    title: 'Fitness Fest Conference – Wellness, Strength & Industry Forum',
    image: '/images/casestudy/Conference/Casestudy1.jpg',
    alt: 'Fitness Fest Conference stage and audience',
  },
  {
    slug: 'diemex-technical-conference-precision-tooling',
    title: 'DIEMEX Technical Conference – Precision Tooling & Die Engineering',
    image: '/images/casestudy/Conference/Casestudy2.jpg',
    alt: 'DIEMEX Technical Conference stage and engineering delegates',
  },
  {
    slug: 'diemex-industry-summit-oems-toolmakers-buyer-meet',
    title: 'DIEMEX Industry Summit – OEMs, Toolmakers & Buyer Meet',
    image: '/images/casestudy/Conference/Casestudy3.jpg',
    alt: 'DIEMEX Industry Summit keynote and OEM buyer-supplier forum',
  },
];

/** Related conference projects grid section for `/our-work/conferences`. */
export default function ConferencesRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="Explore how Maxx Business Media connects industry leaders, technical speakers, and decision-makers across DIEMEX, IndiaMetExpo, Fitness Fest, and specialised B2B forums."
      cards={RELATED_CONFERENCE_PROJECTS}
    />
  );
}
