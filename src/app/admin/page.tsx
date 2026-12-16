import type { Metadata } from 'next';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Admin Dashboard | Maxx Business Media',
  description:
    'Maxx Business Media administration dashboard for managing news posts, team profiles, career openings, and enquiries.',
  path: '/admin',
  robots: {
    index: false,
    follow: false,
  },
});

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-maxx-primary pt-28 pb-16 text-white">
      <AdminDashboard />
    </main>
  );
}
