import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { COOKIE_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Cookie Policy - Maxx Business Media ',
  description:
    'Learn how Maxx Business Media  uses cookies to improve website performance, manage preferences and collect anonymous visitor insights securely.',
};

export default function CookiePolicyPage() {
  return <PolicyPageTemplate data={COOKIE_POLICY_DATA} />;
}
