import type { Metadata } from 'next';
import {
  TechnologyCaseStudiesSection,
  TechnologyFaqSection,
  TechnologyHeroSection,
  TechnologyServicesSection,
} from '@/components/our-work/technology';

export const metadata: Metadata = {
  title: 'Tech Event Agency',
  description:
    'Technology Event Agency delivering conferences, seminars and exhibitions for global tech brands. We create engaging events that drive impact and results.',
};

export default function OurWorkTechnologyPage() {
  return (
    <main>
      <TechnologyHeroSection />
      <TechnologyServicesSection />
      <TechnologyCaseStudiesSection />
      <TechnologyFaqSection />
    </main>
  );
}
