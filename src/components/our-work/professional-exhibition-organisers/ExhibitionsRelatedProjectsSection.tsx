import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_EXHIBITION_PROJECTS = [
  {
    slug: 'diemex-international-die-mould-exhibition',
    title: 'DIEMEX – International Die & Mould Exhibition',
    image: '/images/casestudy/Exhibition/Casestudy1.jpg',
    alt: 'DIEMEX International Die and Mould Exhibition stage presentation',
  },
  {
    slug: 'indiametexpo-precision-metrology-measurement-expo',
    title: 'IndiaMetExpo – Precision Metrology & Measurement Expo',
    image: '/images/casestudy/Exhibition/Casestudy2.jpg',
    alt: 'IndiaMetExpo precision metrology, coordinate measurement and calibration showcase',
  },
  {
    slug: 'diemex-smart-manufacturing-automation-showcase',
    title: 'DIEMEX Smart Manufacturing & Automation Showcase',
    image: '/images/casestudy/Exhibition/Casestudy3.jpg',
    alt: 'DIEMEX Smart Manufacturing and CNC Automation Showcase',
  },
];

/** Related exhibition projects grid section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="Explore how Maxx Business Media connects industries, buyers, and brands across DIEMEX, IndiaMetExpo, and our flagship B2B trade exhibitions."
      cards={RELATED_EXHIBITION_PROJECTS}
    />
  );
}
