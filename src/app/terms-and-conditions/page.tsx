import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { TERMS_AND_CONDITIONS_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Maxx Business Media  - Your Use Of The Website',
  description:
    'The following Terms and Conditions apply to your use of the website Maxx Business Media .com. If you have any questions please contact our team.',
};

export default function TermsAndConditionsPage() {
  return <PolicyPageTemplate data={TERMS_AND_CONDITIONS_DATA} />;
}
