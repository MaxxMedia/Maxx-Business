import type { Metadata } from 'next';
import {
  TechnologyCaseStudiesSection,
  TechnologyFaqSection,
  TechnologyHeroSection,
  TechnologyServicesSection,
} from '@/components/our-work/technology';

export const metadata: Metadata = {
  title: 'Industrial Technology, Metrology & Automation | Maxx Business Media',
  description:
    'Precision metrology, CMM inspection, robotics, Industry 4.0 automation, and digital media portals IndiaMetExpo, MetrologyUpdate.com, and ToolingTrends.com.',
  openGraph: {
    title: 'Industrial Technology, Metrology & Automation | Maxx Business Media',
    description:
      'Precision metrology, CMM inspection, robotics, and industrial media portals IndiaMetExpo, MetrologyUpdate.com, and ToolingTrends.com.',
    url: '/our-work/technology',
    images: [{ url: '/images/headder/Industral.jpg', alt: 'Industrial Technology and Precision Metrology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Technology, Metrology & Automation | Maxx Business Media',
    description:
      'Metrology, robotics, automation, and B2B industrial portals by Maxx Business Media.',
    images: ['/images/headder/Industral.jpg'],
  },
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
