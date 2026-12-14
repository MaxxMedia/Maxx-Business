import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Client and partner logo carousel section for `/our-work/conferences`. */
export default function ConferencesLogoCarouselSection() {
  return <LogoCarouselBlock {...WORK_SERVICES.conferences.logoCarousel} />;
}
