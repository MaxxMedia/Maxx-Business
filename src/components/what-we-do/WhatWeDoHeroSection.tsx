import HeroBanner from '@/components/blocks/HeroBanner';
import { WHAT_WE_DO_HERO } from '@/data/what-we-do';

/** Looping video hero banner for the What We Do page. */
export default function WhatWeDoHeroSection() {
  return <HeroBanner {...WHAT_WE_DO_HERO} />;
}
