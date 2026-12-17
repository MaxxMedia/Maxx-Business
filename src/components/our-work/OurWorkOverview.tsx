import HeroBanner from '@/components/blocks/HeroBanner';
import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import {
  OUR_WORK_GRID,
  OUR_WORK_HERO,
  OUR_WORK_LOGO_CAROUSEL,
  OUR_WORK_PAST_EVENTS_GRID,
} from '@/data/our-work';

/** Main portfolio overview page showcasing filterable work and global exhibitor logos. */
export default function OurWorkOverview() {
  return (
    <main>
      <HeroBanner {...OUR_WORK_HERO} />
      <WorkGridBlock {...OUR_WORK_GRID} />
      <WorkGridBlock {...OUR_WORK_PAST_EVENTS_GRID} />
      <LogoCarouselBlock {...OUR_WORK_LOGO_CAROUSEL} />
    </main>
  );
}
