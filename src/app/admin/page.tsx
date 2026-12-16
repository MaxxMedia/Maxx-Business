import type { Metadata } from 'next';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Maxx Business Media',
  description:
    'Maxx Business Media administration dashboard for managing news posts, team profiles, career openings, and enquiries.',
  openGraph: {
    title: 'Admin Dashboard | Maxx Business Media',
    description:
      'Maxx Business Media administration dashboard for managing news posts, team profiles, career openings, and enquiries.',
    url: '/admin',
  },
  twitter: {
    title: 'Admin Dashboard | Maxx Business Media',
    description:
      'Maxx Business Media administration dashboard for managing news posts, team profiles, career openings, and enquiries.',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-maxx-primary pt-28 pb-16 text-white">
      <AdminDashboard />
    </main>
  );
}
