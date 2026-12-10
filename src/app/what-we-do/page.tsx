import type { Metadata } from 'next';
import {
  WhatWeDoBrandsSection,
  WhatWeDoHeroSection,
  WhatWeDoIntroSection,
  WhatWeDoServicesSection,
} from '@/components/what-we-do';

export const metadata: Metadata = {
  title: 'Global Event Management & Brand Experience Services | Maxx Business Media ',
  description:
    'Maxx Business Media  delivers end-to-end event and experience solutions, including consultancy, design, digital content and exhibition management worldwide.',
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
