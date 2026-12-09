import HeroBanner from '@/components/blocks/HeroBanner';
import BannerStats from '@/components/blocks/BannerStats';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';
import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';
import IconTextGrid from '@/components/blocks/IconTextGrid';
import MasonryImageGrid from '@/components/blocks/MasonryImageGrid';
import CaseStudyMetaBlock from '@/components/blocks/CaseStudyMetaBlock';
import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';
import type { PortfolioEntry } from '@/lib/site-data';

export default function PortfolioDetailTemplate({ item }: { item: PortfolioEntry }) {
  return (
    <main>
      {item.sections.map((section, idx) => {
        switch (section.kind) {
          case 'hero-banner': {
            const { kind: _, ...props } = section;
            return <HeroBanner key={idx} {...props} />;
          }
          case 'banner-stats': {
            const { kind: _, ...props } = section;
            return <BannerStats key={idx} {...props} />;
          }
          case 'single-column': {
            const { kind: _, ...props } = section;
            return <SingleColumnBlock key={idx} {...props} />;
          }
          case 'two-columns': {
            const { kind: _, ...props } = section;
            return <TwoColumnsBlock key={idx} {...props} />;
          }
          case 'three-columns': {
            const { kind: _, ...props } = section;
            return <ThreeColumnsBlock key={idx} {...props} />;
          }
          case 'two-column-content-media': {
            const { kind: _, ...props } = section;
            return <TwoColumnContentMedia key={idx} {...props} />;
          }
          case 'service-grid': {
            const { kind: _, ...props } = section;
            return <ServiceGridBlock key={idx} {...props} />;
          }
          case 'full-width-media': {
            const { kind: _, ...props } = section;
            return <FullWidthMediaBlock key={idx} {...props} />;
          }
          case 'icon-text-grid': {
            const { kind: _, ...props } = section;
            return <IconTextGrid key={idx} {...props} />;
          }
          case 'masonry-image-grid': {
            const { kind: _, ...props } = section;
            return <MasonryImageGrid key={idx} {...props} />;
          }
          case 'case-study-meta': {
            const { kind: _, ...props } = section;
            return <CaseStudyMetaBlock key={idx} {...props} />;
          }
          case 'project-grid': {
            const { kind: _, ...props } = section;
            return <ProjectGridBlock key={idx} {...props} />;
          }
        }
      })}
    </main>
  );
}
