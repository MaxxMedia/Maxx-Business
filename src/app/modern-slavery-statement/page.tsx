import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { MODERN_SLAVERY_STATEMENT_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Ethical Labour & Modern Slavery Statement | Maxx Business Media',
  description:
    'Read Maxx Business Media Pvt. Ltd.’s commitment to ethical labour practices, fair employment, supplier vigilance, and zero tolerance for forced or child labour.',
  openGraph: {
    title: 'Ethical Labour & Modern Slavery Statement | Maxx Business Media',
    description:
      'Maxx Business Media Pvt. Ltd.’s ethical labour and anti-slavery commitment across our operations, exhibitions, and supplier network.',
    url: '/modern-slavery-statement',
  },
  twitter: {
    title: 'Ethical Labour & Modern Slavery Statement | Maxx Business Media',
    description:
      'Ethical labour, supplier vigilance, and zero-tolerance anti-slavery policy at Maxx Business Media Pvt. Ltd.',
  },
};

export default function ModernSlaveryStatementPage() {
  return <PolicyPageTemplate data={MODERN_SLAVERY_STATEMENT_DATA} />;
}
