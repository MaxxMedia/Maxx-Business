import type { Metadata } from 'next';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Maxx Business Media ',
  description: 'MAXX Business administration dashboard for news posts and job postings.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-rapier-primary pt-28 pb-16 text-white">
      <AdminDashboard />
    </main>
  );
}
