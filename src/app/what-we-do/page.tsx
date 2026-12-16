import type { Metadata } from 'next';
import {
  WhatWeDoBrandsSection,
  WhatWeDoHeroSection,
  WhatWeDoIntroSection,
  WhatWeDoServicesSection,
} from '@/components/what-we-do';

export const metadata: Metadata = {
  title: 'What We Do | Maxx Business Media - Exhibitions, Conferences & Industrial Media',
  description:
    'Maxx Business Media delivers end-to-end B2B trade exhibitions, technical conferences, live events, sponsorship activations, and industrial publishing across DIEMEX, IndiaMetExpo, and Fitness Fest.',
  openGraph: {
    title: 'What We Do | Maxx Business Media - Exhibitions, Conferences & Industrial Media',
    description:
      'End-to-end B2B trade exhibitions, conferences, live events, sponsorship activations, and industrial publishing across DIEMEX, IndiaMetExpo, and Fitness Fest.',
    url: '/what-we-do',
  },
  twitter: {
    title: 'What We Do | Maxx Business Media',
    description:
      'Discover Maxx Business Media’s capabilities across exhibitions, conferences, live events, sponsorships, and B2B industrial media.',
  },
};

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
