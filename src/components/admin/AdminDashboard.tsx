'use client';

import React, { useCallback, useEffect, useState } from 'react';
import AdminOverviewTab from '@/components/admin/AdminOverviewTab';
import AdminSidebar, {
  type AdminSidebarCounts,
  type AdminTab,
} from '@/components/admin/AdminSidebar';
import ApplicationsManagementTab from '@/components/admin/ApplicationsManagementTab';
import ContactManagementTab from '@/components/admin/ContactManagementTab';
import JobsManagementTab from '@/components/admin/JobsManagementTab';
import NewsManagementTab from '@/components/admin/NewsManagementTab';
import TeamManagementTab from '@/components/admin/TeamManagementTab';
import {
  adminLogin,
  clearAdminToken,
  fetchMe,
  getAdminToken,
  refreshScrollTrigger,
  type AdminUser,
} from '@/lib/admin-api';

const TAB_HEADER_META: Record<AdminTab, { title: string; subtitle: string }> = {
  overview: {
    title: 'Dashboard Overview',
    subtitle: 'Monitor published news, active job postings, and incoming contact registrations.',
  },
  news: {
    title: 'News & Blog Posts',
    subtitle: 'Create, edit, publish, and manage articles across the News section.',
  },
  jobs: {
    title: 'Job Postings',
    subtitle: 'Publish open roles, update requirements, and manage active careers listings.',
  },
  applications: {
    title: 'Job Applications',
    subtitle: 'Review candidate submissions, download Cloudinary-hosted resumes, and update status.',
  },
  contact: {
    title: 'Contact Registrations',
    subtitle: 'Review enquiries submitted through the site Contact Us form and track follow-ups.',
  },
  team: {
    title: 'Team Members',
    subtitle: 'Add and manage teammates, portraits, roles, and descriptions shown on /team.',
  },
};

export default function AdminDashboard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarCounts, setSidebarCounts] = useState<AdminSidebarCounts>({});
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const verifyToken = async () => {
      const token = getAdminToken();
      if (!token) {
        if (!cancelled) {
          setCheckingSession(false);
          refreshScrollTrigger();
        }
        return;
      }

      try {
        const me = await fetchMe(token);
        if (!cancelled) {
          setUser(me);
        }
      } catch {
        clearAdminToken();
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setCheckingSession(false);
          setTimeout(() => refreshScrollTrigger(), 50);
        }
      }
    };

    void verifyToken();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const auth = await adminLogin(email, password);
      setUser(auth.user);
      setPassword('');
      setActiveTab('overview');
      setTimeout(() => refreshScrollTrigger(), 50);
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : 'Invalid email or password.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = useCallback(() => {
    clearAdminToken();
    setUser(null);
    setPassword('');
    setMobileSidebarOpen(false);
    setTimeout(() => refreshScrollTrigger(), 50);
  }, []);

  const handleSessionExpired = useCallback(() => {
    clearAdminToken();
    setUser(null);
    setMobileSidebarOpen(false);
    setLoginError('Your session has expired. Please sign in again.');
    setTimeout(() => refreshScrollTrigger(), 50);
  }, []);

  const handleSwitchTab = useCallback((tab: AdminTab) => {
    setActiveTab(tab);
    setTimeout(() => refreshScrollTrigger(), 50);
  }, []);

  const handleCountsLoaded = useCallback((counts: AdminSidebarCounts) => {
    setSidebarCounts(counts);
  }, []);

  if (checkingSession) {
    return (
      <div className="site-container py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-rapier-secondary p-8 text-center">
          <p className="m-0 text-sm text-rapier-whitish">
            Verifying administrator session...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="site-container py-12 md:py-20">
        <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-rapier-secondary p-7 shadow-2xl md:p-9">
          <div className="mb-6">
            <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-xs font-semibold uppercase tracking-wider text-white">
              MAXX Admin
            </span>
            <h1 className="mt-4 mb-2 text-3xl font-bold tracking-tight text-white">
              Sign in
            </h1>
            <p className="m-0 text-sm text-rapier-whitish/80">
              Manage Maxx Business Media news articles, careers, and contact registrations.
            </p>
          </div>

          {loginError && (
            <div className="mb-5 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@maxxbusinessmedia.in"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="mt-2 w-full cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loginLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const headerMeta = TAB_HEADER_META[activeTab];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        <AdminSidebar
          activeTab={activeTab}
          onSelectTab={handleSwitchTab}
          user={user}
          counts={sidebarCounts}
          onLogout={handleLogout}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="min-w-0 space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-rapier-secondary p-5 md:p-6">
            <div>
              <h1 className="m-0 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {headerMeta.title}
              </h1>
              <p className="mt-1 mb-0 text-xs text-rapier-whitish/80">
                {headerMeta.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 lg:hidden"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
              Menu
            </button>
          </header>

          {activeTab === 'overview' && (
            <AdminOverviewTab
              onNavigate={handleSwitchTab}
              onCountsLoaded={handleCountsLoaded}
              onAuthError={handleSessionExpired}
            />
          )}
          {activeTab === 'news' && (
            <NewsManagementTab onAuthError={handleSessionExpired} />
          )}
          {activeTab === 'jobs' && (
            <JobsManagementTab onAuthError={handleSessionExpired} />
          )}
          {activeTab === 'applications' && (
            <ApplicationsManagementTab onAuthError={handleSessionExpired} />
          )}
          {activeTab === 'contact' && (
            <ContactManagementTab onAuthError={handleSessionExpired} />
          )}
          {activeTab === 'team' && (
            <TeamManagementTab onAuthError={handleSessionExpired} />
          )}
        </div>
      </div>
    </div>
  );
}
