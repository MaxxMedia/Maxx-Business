import LogoCarouselBlock from '@/components/blocks/LogoCarouselBlock';
import { WHAT_WE_DO_BRAND_LOGOS } from '@/data/what-we-do';

/** Marquee carousel of global brands Maxx Business Media has partnered with. */
export default function WhatWeDoBrandsSection() {
  return (
    <LogoCarouselBlock
      id="block-69b0339b376de"
      topBorderWhite
      title="Brands we've worked with"
      logos={WHAT_WE_DO_BRAND_LOGOS}
    />
  );
}
