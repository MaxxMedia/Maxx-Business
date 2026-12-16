import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { MODERN_SLAVERY_STATEMENT_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ethical Labour & Modern Slavery Statement | Maxx Business Media',
  description:
    'Read Maxx Business Media Pvt. Ltd.’s commitment to ethical labour practices, fair employment, supplier vigilance, and zero tolerance for forced or child labour.',
  path: '/modern-slavery-statement',
  image: '/images/headder/Events.jpg',
  imageAlt: 'Maxx Business Media Ethical Labour and Modern Slavery Statement',
});

export default function ModernSlaveryStatementPage() {
  return <PolicyPageTemplate data={MODERN_SLAVERY_STATEMENT_DATA} />;
}
