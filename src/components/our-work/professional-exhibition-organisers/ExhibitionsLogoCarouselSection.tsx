import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import { GLOBAL_EXHIBITOR_LOGOS } from '@/data/shared';

/** Client and partner logo carousel section for `/our-work/professional-exhibition-organisers`. */
export default function ExhibitionsLogoCarouselSection() {
  return <LogoCarouselBlock id="block-696666e05458f" topBorderWhite logos={GLOBAL_EXHIBITOR_LOGOS} />;
}
