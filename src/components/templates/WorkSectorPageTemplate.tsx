import HeroBanner from '@/components/blocks/HeroBanner';
import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import MasonryImageGrid from '@/components/blocks/MasonryImageGrid';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';
import type { WorkSectorPageData } from '@/data/work-sectors';

/** Reusable template for `/our-work/<sector>` industry pages. */
export default function WorkSectorPageTemplate({ data }: { data: WorkSectorPageData }) {
  return (
    <main>
      <HeroBanner {...data.hero} />
      <ServiceGridBlock {...data.services} />
      <WorkGridBlock {...data.workGrid} />
      {data.masonryGallery && <MasonryImageGrid {...data.masonryGallery} />}
      <FaqAccordionBlock {...data.faq} />
    </main>
  );
}
