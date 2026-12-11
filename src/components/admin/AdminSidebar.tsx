'use client';

import Link from 'next/link';
import React from 'react';
import type { AdminUser } from '@/lib/admin-api';

export type AdminTab = 'overview' | 'news' | 'jobs' | 'applications' | 'contact' | 'team';

export interface AdminSidebarCounts {
  newsTotal?: number;
  jobsTotal?: number;
  applicationsTotal?: number;
  applicationsNew?: number;
  contactTotal?: number;
  contactNew?: number;
  teamTotal?: number;
}

export interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  user: AdminUser;
  counts: AdminSidebarCounts;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItemConfig {
  id: AdminTab;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'overview',
    label: 'Overview',
    description: 'Metrics & quick links',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'news',
    label: 'News Posts',
    description: 'Articles & press releases',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <path d="M18 14h-8" />
        <path d="M15 18h-5" />
        <path d="M10 6h8v4h-8V6Z" />
      </svg>
    ),
  },
  {
    id: 'jobs',
    label: 'Job Postings',
    description: 'Open roles & listings',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    id: 'applications',
    label: 'Job Applications',
    description: 'Candidate CVs & resumes',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact Registrations',
    description: 'Enquiries & leads',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: 'team',
    label: 'Team',
    description: 'Teammates & leadership',
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const PUBLIC_LINKS = [
  { href: '/news', label: 'Live News Page' },
  { href: '/careers', label: 'Live Careers Page' },
  { href: '/team', label: 'Live Team Page' },
  { href: '/work-with-us', label: 'Work With Us' },
];

/** Persistent sidebar navigation for the MAXX Admin Dashboard. */
export default function AdminSidebar({
  activeTab,
  onSelectTab,
  user,
  counts,
  onLogout,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const getBadge = (id: AdminTab): { text: string; highlight?: boolean } | null => {
    if (id === 'news' && typeof counts.newsTotal === 'number') {
      return { text: String(counts.newsTotal) };
    }
    if (id === 'jobs' && typeof counts.jobsTotal === 'number') {
      return { text: String(counts.jobsTotal) };
    }
    if (id === 'applications') {
      if (typeof counts.applicationsNew === 'number' && counts.applicationsNew > 0) {
        return { text: `${counts.applicationsNew} new`, highlight: true };
      }
      if (typeof counts.applicationsTotal === 'number') {
        return { text: String(counts.applicationsTotal) };
      }
    }
    if (id === 'contact') {
      if (typeof counts.contactNew === 'number' && counts.contactNew > 0) {
        return { text: `${counts.contactNew} new`, highlight: true };
      }
      if (typeof counts.contactTotal === 'number') {
        return { text: String(counts.contactTotal) };
      }
    }
    if (id === 'team' && typeof counts.teamTotal === 'number') {
      return { text: String(counts.teamTotal) };
    }
    return null;
  };

  const handleSelect = (tab: AdminTab) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-rapier-secondary p-5 shadow-2xl">
      <div>
        <div className="mb-6 border-b border-white/10 pb-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-2.5 py-1 font-[Mulish,sans-serif] text-[0.7rem] font-semibold uppercase tracking-wider text-white">
              MAXX Admin
            </span>
            <span className="rounded-full border border-rapier-warm-yellow/40 bg-rapier-warm-yellow/10 px-2.5 py-0.5 text-[0.68rem] font-semibold text-rapier-warm-yellow">
              {user.role}
            </span>
          </div>
          <p className="m-0 text-sm font-semibold text-white">Control Panel</p>
          <p className="mt-0.5 mb-0 text-xs text-rapier-whitish/70">
            Manage content, roles &amp; enquiries
          </p>
        </div>

        <nav aria-label="Admin sidebar navigation" className="space-y-1.5">
          <p className="mb-2 px-3 text-[0.68rem] font-semibold uppercase tracking-widest text-rapier-whitish/50">
            Management
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const badge = getBadge(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-all ${
                  isActive
                    ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white shadow-lg'
                    : 'text-rapier-whitish hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  {item.icon}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{item.label}</span>
                    <span
                      className={`block truncate text-[0.7rem] ${
                        isActive ? 'text-white/85' : 'text-rapier-whitish/60'
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>
                </span>

                {badge && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${
                      badge.highlight
                        ? 'bg-rapier-warm-yellow text-black'
                        : isActive
                          ? 'bg-white/20 text-white'
                          : 'border border-white/15 bg-rapier-primary text-rapier-whitish'
                    }`}
                  >
                    {badge.text}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="mb-2 px-3 text-[0.68rem] font-semibold uppercase tracking-widest text-rapier-whitish/50">
            Quick Links
          </p>
          <ul className="m-0 list-none space-y-1 p-0">
            {PUBLIC_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-rapier-whitish/80 no-underline transition-colors hover:bg-white/5 hover:text-white"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-white/40">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="mb-3 rounded-xl border border-white/10 bg-rapier-primary/70 px-3.5 py-2.5">
          <p className="m-0 truncate text-xs font-semibold text-white">{user.name}</p>
          <p className="m-0 truncate text-[0.72rem] text-rapier-whitish/70">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="w-full cursor-pointer rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
        >
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:sticky lg:top-28 lg:self-start">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto p-3">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close admin sidebar"
                className="cursor-pointer rounded-full border border-white/25 bg-rapier-secondary px-3 py-1 text-xs font-semibold text-white"
              >
                Close ✕
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
