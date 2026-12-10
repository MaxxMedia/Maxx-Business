import HeroBanner from '@/components/blocks/HeroBanner';
import { HOME_HERO } from '@/data/home';

/** Full-height video hero banner at the top of the home page. */
export default function HomeHeroSection() {
  return <HeroBanner {...HOME_HERO} />;
}
