import type { Metadata } from 'next';
import {
  FinancialServicesCaseStudiesSection,
  FinancialServicesFaqSection,
  FinancialServicesHeroSection,
  FinancialServicesOverviewSection,
} from '@/components/our-work/financial-services';

export const metadata: Metadata = {
  title: 'Financial Services Event Management',
  description:
    'Expert Financial Services Event Management for conferences, seminars and exhibitions. We help financial firms of all sizes deliver high-impact events.',
};

export default function OurWorkFinancialServicesPage() {
  return (
    <main>
      <FinancialServicesHeroSection />
      <FinancialServicesOverviewSection />
      <FinancialServicesCaseStudiesSection />
      <FinancialServicesFaqSection />
    </main>
  );
}
