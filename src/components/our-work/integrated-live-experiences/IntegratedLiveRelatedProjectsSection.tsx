import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';

const RELATED_INTEGRATED_LIVE_PROJECTS = [
  {
    slug: 'diemex-industrial-media-hub',
    title: 'DIEMEX & ToolingTrends – Industrial Media Hub',
    image: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
    alt: 'DIEMEX and ToolingTrends Industrial Media Hub',
  },
  {
    slug: 'toolingtrends-digital-platform',
    title: 'ToolingTrends.com – Global Die & Mould Media Platform',
    image: '/images/casestudy/Indusrtial Media/Casestudy3.jpg',
    alt: 'ToolingTrends.com Industrial Media Platform',
  },
  {
    slug: 'metrologyupdate-digital-platform',
    title: 'MetrologyUpdate.com – Precision Measurement & Quality Media',
    image: '/images/casestudy/Indusrtial Media/Casestudy4.jpg',
    alt: 'MetrologyUpdate.com Precision Measurement Media',
  },
];

/** Related projects grid section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveRelatedProjectsSection() {
  return (
    <ProjectGridBlock
      id="block-696a1708e55fc"
      backgroundColor="#1e1a27"
      introTitle="Related case studies"
      introDescription="It’s our simple passion and purpose and along with our niche, connecting people and brands, it keeps us focused on what we are all about."
      cards={RELATED_INTEGRATED_LIVE_PROJECTS}
    />
  );
}
