import HeroBanner from '@/components/blocks/HeroBanner';
import { SUSTAINABILITY_HERO } from '@/data/sustainability';

/** Hero banner highlighting Maxx Business Media's sustainability commitment. */
export default function SustainabilityHeroSection() {
  return <HeroBanner {...SUSTAINABILITY_HERO} />;
}
