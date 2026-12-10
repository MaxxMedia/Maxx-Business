import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { MODERN_SLAVERY_STATEMENT_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Modern Slavery Statement - Maxx Business Media ',
  description:
    'Maxx Business Media  is committed to preventing modern slavery through ethical practices, supplier vigilance and employee awareness.',
};

export default function ModernSlaveryStatementPage() {
  return <PolicyPageTemplate data={MODERN_SLAVERY_STATEMENT_DATA} />;
}
