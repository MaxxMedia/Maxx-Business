import type { Metadata } from 'next';
import OurWorkOverview from '@/components/our-work/OurWorkOverview';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Work | Exhibitions, Events & Media Case Studies | Maxx Business Media',
  description:
    'Explore exhibitions, conferences, live events, sponsorships, and industrial media delivered by Maxx Business Media across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  path: '/our-work',
  image: '/images/headder/ourwork.jpg',
  imageAlt: 'Maxx Business Media Our Work',
});

export default function OurWorkPage() {
  return <OurWorkOverview />;
}
