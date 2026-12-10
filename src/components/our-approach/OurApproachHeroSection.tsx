import HeroBanner from '@/components/blocks/HeroBanner';
import { OUR_APPROACH_HERO } from '@/data/our-approach';

/** Hero banner introducing Maxx Business Media's measurable results promise. */
export default function OurApproachHeroSection() {
  return <HeroBanner {...OUR_APPROACH_HERO} />;
}
