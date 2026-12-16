import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { QUALITY_STANDARDS_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Quality Standards | Event & Editorial Assurance | Maxx Business Media',
  description:
    'Learn how Maxx Business Media Pvt. Ltd. maintains high operational, editorial, safety, and exhibitor service standards across DIEMEX, IndiaMetExpo, Fitness Fest, and industrial media.',
  path: '/our-approach/quality-standards',
  image: '/images/headder/ourwork.jpg',
  imageAlt: 'Maxx Business Media Quality Standards',
});

export default function OurApproachQualityStandardsPage() {
  return <PolicyPageTemplate data={QUALITY_STANDARDS_DATA} />;
}
