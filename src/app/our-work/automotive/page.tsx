import type { Metadata } from 'next';
import {
  AutomotiveCaseStudiesSection,
  AutomotiveFaqSection,
  AutomotiveHeroSection,
  AutomotiveServicesSection,
} from '@/components/our-work/automotive';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Automotive Tooling, EV & Manufacturing Exhibitions | Maxx Business Media',
  description:
    'Automotive die-casting, stamping, press tools, EV component manufacturing, and industry showcases across DIEMEX, IndiaMetExpo, and Fitness Fest by Maxx Business Media.',
  path: '/our-work/automotive',
  image: '/images/headder/Exhibition.jpg',
  imageAlt: 'Automotive Tooling and Manufacturing at DIEMEX',
});

export default function OurWorkAutomotivePage() {
  return (
    <main>
      <AutomotiveHeroSection />
      <AutomotiveServicesSection />
      <AutomotiveCaseStudiesSection />
      <AutomotiveFaqSection />
    </main>
  );
}
