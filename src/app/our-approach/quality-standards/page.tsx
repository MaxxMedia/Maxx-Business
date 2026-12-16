import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { QUALITY_STANDARDS_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Quality Standards | Maxx Business Media',
  description:
    'Learn how Maxx Business Media Pvt. Ltd. maintains high operational, editorial, safety, and exhibitor service standards across DIEMEX, IndiaMetExpo, Fitness Fest, and industrial media.',
  openGraph: {
    title: 'Quality Standards | Maxx Business Media',
    description:
      'Discover Maxx Business Media’s quality assurance standards across trade exhibitions, technical conferences, and B2B industrial publishing.',
    url: '/our-approach/quality-standards',
  },
  twitter: {
    title: 'Quality Standards | Maxx Business Media',
    description:
      'How Maxx Business Media ensures consistent exhibitor service, event safety, and editorial quality.',
  },
};

export default function OurApproachQualityStandardsPage() {
  return <PolicyPageTemplate data={QUALITY_STANDARDS_DATA} />;
}
