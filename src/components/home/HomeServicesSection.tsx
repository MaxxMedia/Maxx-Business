import ScrollAnimatedServices from '@/components/blocks/ScrollAnimatedServices';
import { HOME_SERVICES } from '@/data/home';

/** Scroll-animated showcase of Maxx Business Media's service offerings. */
export default function HomeServicesSection() {
  return (
    <ScrollAnimatedServices
      id="block-6995afbc11b92"
      backgroundColor="#1e1a27"
      heading="Our services"
      cards={HOME_SERVICES}
    />
  );
}
