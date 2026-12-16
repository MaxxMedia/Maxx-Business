import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { TERMS_AND_CONDITIONS_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms and Conditions | Maxx Business Media',
  description:
    'Review the Terms and Conditions governing your use of www.maxxmedia.in and services provided by Maxx Business Media Pvt. Ltd.',
  path: '/terms-and-conditions',
  image: '/images/headder/Events.jpg',
  imageAlt: 'Maxx Business Media Terms and Conditions',
});

export default function TermsAndConditionsPage() {
  return <PolicyPageTemplate data={TERMS_AND_CONDITIONS_DATA} />;
}
