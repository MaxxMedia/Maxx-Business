import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import { GLOBAL_EXHIBITOR_LOGOS } from '@/data/shared';

/** Client and partner logo carousel section for `/our-work/sponsorship-activation`. */
export default function SponsorshipLogoCarouselSection() {
  return (
    <LogoCarouselBlock
      id="block-696666e05458f"
      topBorderWhite
      title="Brands we've worked with"
      logos={GLOBAL_EXHIBITOR_LOGOS}
    />
  );
}
