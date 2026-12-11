'use client';

import React, { useEffect, useState } from 'react';
import type { AdminSidebarCounts, AdminTab } from '@/components/admin/AdminSidebar';
import {
  fetchAdminContactSubmissions,
  fetchAdminJobApplications,
  fetchAdminJobPostings,
  fetchAdminNewsPosts,
  fetchAdminTeamMembers,
  refreshScrollTrigger,
  type ContactSubmissionItem,
} from '@/lib/admin-api';

export interface AdminOverviewTabProps {
  onNavigate: (tab: AdminTab) => void;
  onCountsLoaded: (counts: AdminSidebarCounts) => void;
  onAuthError: () => void;
}

function isUnauthenticatedError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'isUnauthenticated' in err &&
    Boolean((err as { isUnauthenticated: boolean }).isUnauthenticated)
  );
}

/** Overview panel displaying live summary metrics and recent contact registrations. */
export default function AdminOverviewTab({
  onNavigate,
  onCountsLoaded,
  onAuthError,
}: AdminOverviewTabProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [counts, setCounts] = useState<AdminSidebarCounts>({});
  const [recentContacts, setRecentContacts] = useState<ContactSubmissionItem[]>([]);

  useEffect(() => {
    let cancelled = false;

    const loadOverview = async () => {
      setLoading(true);
      setError(null);
      try {
        const [
          newsRes,
          jobsRes,
          appsAllRes,
          appsNewRes,
          contactAllRes,
          contactNewRes,
          teamRes,
        ] = await Promise.all([
          fetchAdminNewsPosts({ page: 1, pageSize: 1 }),
          fetchAdminJobPostings({ page: 1, pageSize: 1 }),
          fetchAdminJobApplications({ page: 1, pageSize: 1 }),
          fetchAdminJobApplications({ page: 1, pageSize: 1, status: 'NEW' }),
          fetchAdminContactSubmissions({ page: 1, pageSize: 5 }),
          fetchAdminContactSubmissions({ page: 1, pageSize: 1, status: 'NEW' }),
          fetchAdminTeamMembers({ page: 1, pageSize: 1 }),
        ]);

        if (cancelled) return;

        const nextCounts: AdminSidebarCounts = {
          newsTotal: newsRes.total,
          jobsTotal: jobsRes.total,
          applicationsTotal: appsAllRes.total,
          applicationsNew: appsNewRes.total,
          contactTotal: contactAllRes.total,
          contactNew: contactNewRes.total,
          teamTotal: teamRes.total,
        };
        setCounts(nextCounts);
        setRecentContacts(contactAllRes.items);
        onCountsLoaded(nextCounts);
      } catch (err) {
        if (cancelled) return;
        if (isUnauthenticatedError(err)) {
          onAuthError();
          return;
        }
        setError(err instanceof Error ? err.message : 'Unable to load dashboard summary.');
      } finally {
        if (!cancelled) {
          setLoading(false);
          setTimeout(() => refreshScrollTrigger(), 50);
        }
      }
    };

    void loadOverview();
    return () => {
      cancelled = true;
    };
  }, [onAuthError, onCountsLoaded]);

  const cards: {
    id: AdminTab;
    title: string;
    value: string;
    subtitle: string;
    cta: string;
  }[] = [
    {
      id: 'news',
      title: 'News Posts',
      value: loading ? '—' : String(counts.newsTotal ?? 0),
      subtitle: 'Published & draft articles in Neon Postgres',
      cta: 'Manage News',
    },
    {
      id: 'jobs',
      title: 'Job Postings',
      value: loading ? '—' : String(counts.jobsTotal ?? 0),
      subtitle: 'Open & archived career opportunities',
      cta: 'Manage Jobs',
    },
    {
      id: 'applications',
      title: 'Job Applications',
      value: loading ? '—' : String(counts.applicationsTotal ?? 0),
      subtitle: `${counts.applicationsNew ?? 0} new candidate CVs`,
      cta: 'Review Applications',
    },
    {
      id: 'contact',
      title: 'Contact Registrations',
      value: loading ? '—' : String(counts.contactTotal ?? 0),
      subtitle: `${counts.contactNew ?? 0} new awaiting review`,
      cta: 'View Enquiries',
    },
    {
      id: 'team',
      title: 'Team Members',
      value: loading ? '—' : String(counts.teamTotal ?? 0),
      subtitle: 'Profiles displayed on /team',
      cta: 'Manage Team',
    },
  ];

  return (
    <section className="space-y-6">
      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-rapier-secondary p-6"
          >
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-rapier-warm-yellow">
                {card.title}
              </p>
              <p className="mb-2 text-4xl font-bold text-white">{card.value}</p>
              <p className="mb-5 text-xs text-rapier-whitish/75">{card.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(card.id)}
              className="w-fit cursor-pointer rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              {card.cta} →
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-rapier-secondary p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-lg font-bold text-white">Recent Contact Registrations</h2>
            <p className="mt-0.5 mb-0 text-xs text-rapier-whitish/70">
              Latest submissions from the Contact Us form
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Open All
          </button>
        </div>

        {loading ? (
          <p className="m-0 text-sm text-rapier-whitish/75">Loading recent registrations...</p>
        ) : recentContacts.length === 0 ? (
          <p className="m-0 text-sm text-rapier-whitish/75">No contact registrations yet.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {recentContacts.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="m-0 truncate text-sm font-semibold text-white">
                    {entry.name}{' '}
                    <span className="font-normal text-rapier-whitish/70">({entry.email})</span>
                  </p>
                  <p className="mt-0.5 mb-0 truncate text-xs text-rapier-whitish/75">
                    {entry.subject || entry.message}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-xs">
                  <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[0.7rem] font-semibold text-rapier-warm-yellow">
                    {entry.status}
                  </span>
                  <span className="text-rapier-whitish/60">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
