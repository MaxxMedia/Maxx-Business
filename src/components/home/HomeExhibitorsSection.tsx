import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import { HOME_EXHIBITOR_LOGOS } from '@/data/home';

/** Continuous logo marquee displaying trusted global exhibitors. */
export default function HomeExhibitorsSection() {
  return (
    <LogoCarouselBlock
      id="block-696666e05458f"
      topBorderWhite
      title="Trusted by global exhibitors"
      logos={HOME_EXHIBITOR_LOGOS}
    />
  );
}
