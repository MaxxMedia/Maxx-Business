import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { TERMS_AND_CONDITIONS_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Maxx Business Media',
  description:
    'Review the Terms and Conditions governing your use of www.maxxmedia.in and services provided by Maxx Business Media Pvt. Ltd.',
  openGraph: {
    title: 'Terms and Conditions | Maxx Business Media',
    description:
      'Terms and Conditions for accessing www.maxxmedia.in and participating in Maxx Business Media exhibitions, conferences, and media services.',
    url: '/terms-and-conditions',
  },
  twitter: {
    title: 'Terms and Conditions | Maxx Business Media',
    description:
      'Terms and Conditions for www.maxxmedia.in operated by Maxx Business Media Pvt. Ltd.',
  },
};

export default function TermsAndConditionsPage() {
  return <PolicyPageTemplate data={TERMS_AND_CONDITIONS_DATA} />;
}
