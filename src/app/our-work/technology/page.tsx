import type { Metadata } from 'next';
import {
  TechnologyCaseStudiesSection,
  TechnologyFaqSection,
  TechnologyHeroSection,
  TechnologyServicesSection,
} from '@/components/our-work/technology';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industrial Technology, Metrology & Automation | Maxx Business Media',
  description:
    'Precision metrology, CMM inspection, robotics, Industry 4.0 automation, and digital media portals IndiaMetExpo, MetrologyUpdate.com, and ToolingTrends.com.',
  path: '/our-work/technology',
  image: '/images/headder/Industral.jpg',
  imageAlt: 'Industrial Technology and Precision Metrology',
});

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
