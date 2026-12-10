'use client';

import React, { useCallback, useEffect, useState } from 'react';
import JobsManagementTab from '@/components/admin/JobsManagementTab';
import NewsManagementTab from '@/components/admin/NewsManagementTab';
import {
  adminLogin,
  clearAdminToken,
  fetchMe,
  getAdminToken,
  refreshScrollTrigger,
  type AdminUser,
} from '@/lib/admin-api';

type AdminTab = 'news' | 'jobs';

export default function AdminDashboard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('news');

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
    setTimeout(() => refreshScrollTrigger(), 50);
  }, []);

  const handleSessionExpired = useCallback(() => {
    clearAdminToken();
    setUser(null);
    setLoginError('Your session has expired. Please sign in again.');
    setTimeout(() => refreshScrollTrigger(), 50);
  }, []);

  const handleSwitchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setTimeout(() => refreshScrollTrigger(), 50);
  };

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
              Manage Maxx Business Media  news articles and careers postings.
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
                placeholder="admin@Maxx Business Media .com"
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

  return (
    <div className="site-container py-8 md:py-12">
      {/* Dashboard Header */}
      <header className="mb-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-rapier-secondary p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-2.5 py-1 font-[Mulish,sans-serif] text-[0.72rem] font-semibold uppercase tracking-wider text-white">
              Admin Dashboard
            </span>
            <span className="rounded-full border border-rapier-warm-yellow/40 bg-rapier-warm-yellow/10 px-2.5 py-0.5 text-xs font-semibold text-rapier-warm-yellow">
              {user.role}
            </span>
          </div>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-white md:text-3xl">
            Content &amp; Careers Manager
          </h1>
          <p className="mt-1 mb-0 text-xs text-rapier-whitish/80">
            Signed in as <strong className="text-white">{user.name}</strong> ({user.email})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Admin sections"
            className="inline-flex rounded-full border border-white/15 bg-rapier-primary p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'news'}
              onClick={() => handleSwitchTab('news')}
              className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'news'
                  ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                  : 'text-rapier-whitish hover:text-white'
              }`}
            >
              News Posts
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'jobs'}
              onClick={() => handleSwitchTab('jobs')}
              className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'jobs'
                  ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                  : 'text-rapier-whitish hover:text-white'
              }`}
            >
              Job Postings
            </button>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Active Tab Content */}
      {activeTab === 'news' ? (
        <NewsManagementTab onAuthError={handleSessionExpired} />
      ) : (
        <JobsManagementTab onAuthError={handleSessionExpired} />
      )}
    </div>
  );
}
