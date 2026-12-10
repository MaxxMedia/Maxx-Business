import HeroBanner from '@/components/blocks/HeroBanner';
import { OUR_AWARDS_HERO } from '@/data/our-awards';

/** Hero banner introducing Maxx Business Media's industry awards recognition. */
export default function OurAwardsHeroSection() {
  return <HeroBanner {...OUR_AWARDS_HERO} />;
}
