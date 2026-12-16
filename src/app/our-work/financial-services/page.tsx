import type { Metadata } from 'next';
import {
  FinancialServicesCaseStudiesSection,
  FinancialServicesFaqSection,
  FinancialServicesHeroSection,
  FinancialServicesOverviewSection,
} from '@/components/our-work/financial-services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industrial Business Forums & Executive Summits | Maxx Business Media',
  description:
    'B2B industrial business forums, OEM leadership summits, investor roundtables, and trade partnerships across DIEMEX, IndiaMetExpo, and Maxx Business Media.',
  path: '/our-work/financial-services',
  image: '/images/headder/ourwork.jpg',
  imageAlt: 'Industrial Business Forums and Executive Summits',
});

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
