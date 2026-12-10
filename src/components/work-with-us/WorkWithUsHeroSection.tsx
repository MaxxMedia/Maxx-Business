import HeroBanner from '@/components/blocks/HeroBanner';
import { WORK_WITH_US_HERO } from '@/data/work-with-us';

/** Hero banner introducing careers and working life at Maxx Business Media. */
export default function WorkWithUsHeroSection() {
  return <HeroBanner {...WORK_WITH_US_HERO} />;
}
