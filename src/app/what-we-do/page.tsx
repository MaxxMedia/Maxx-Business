import type { Metadata } from 'next';
import {
  WhatWeDoBrandsSection,
  WhatWeDoHeroSection,
  WhatWeDoIntroSection,
  WhatWeDoServicesSection,
} from '@/components/what-we-do';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'What We Do | Exhibitions, Conferences & Industrial Media | Maxx Business Media',
  description:
    'Maxx Business Media delivers end-to-end B2B trade exhibitions, technical conferences, live events, sponsorship activations, and industrial publishing across DIEMEX, IndiaMetExpo, and Fitness Fest.',
  path: '/what-we-do',
});

export default function WhatWeDoPage() {
  return (
    <main>
      <WhatWeDoHeroSection />
      <WhatWeDoIntroSection />
      <WhatWeDoServicesSection />
      <WhatWeDoBrandsSection />
    </main>
  );
}
