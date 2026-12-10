import HeroBanner from '@/components/blocks/HeroBanner';
import DisplayText from '@/components/blocks/DisplayText';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import StackedCardsBlock from '@/components/blocks/StackedCardsBlock';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';
import ButtonBlock from '@/components/blocks/ButtonBlock';
import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';
import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';
import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import type { WorkServicePageData } from '@/data/work-services';

/** Reusable template for `/our-work/<service>` capability pages. */
export default function WorkServicePageTemplate({ data }: { data: WorkServicePageData }) {
  return (
    <main>
      <HeroBanner {...data.hero} />
      <DisplayText {...data.displayText} />
      <TwoColumnsBlock {...data.introColumns} />
      <StackedCardsBlock {...data.stackedCards} />
      <WorkGridBlock {...data.workGrid} />
      <SingleColumnBlock {...data.whyChooseHeading} />
      <ThreeColumnsBlock {...data.whyChooseColumns} />
      <ButtonBlock {...data.whyChooseCta} />
      <TwoColumnContentMedia {...data.highlights} />
      <FaqAccordionBlock {...data.faq} />
      <ProjectGridBlock {...data.relatedProjects} />
      <LogoCarouselBlock {...data.logoCarousel} />
    </main>
  );
}
