import ScrollAnimatedServices from '@/components/blocks/ScrollAnimatedServices';
import { WHAT_WE_DO_SERVICES } from '@/data/what-we-do';

/** Scroll-animated showcase of Maxx Business Media's core service pillars. */
export default function WhatWeDoServicesSection() {
  return (
    <ScrollAnimatedServices
      id="block-6995afbc11b92"
      backgroundColor="#1e1a27"
      heading=""
      cards={WHAT_WE_DO_SERVICES}
    />
  );
}
