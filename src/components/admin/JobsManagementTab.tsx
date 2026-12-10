'use client';

import React, { useCallback, useEffect, useState } from 'react';
import JobEditorModal from '@/components/admin/JobEditorModal';
import {
  deleteJobPosting,
  fetchAdminJobPosting,
  fetchAdminJobPostings,
  refreshScrollTrigger,
  updateJobPosting,
  type AdminJobPosting,
  type EmploymentType,
} from '@/lib/admin-api';

type JobStatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE';

const PAGE_SIZE = 20;

const EMPLOYMENT_LABEL: Record<EmploymentType, string> = {
  FULL_TIME: 'Full Time',
  PART_TIME: 'Part Time',
  CONTRACT: 'Contract',
  FREELANCE: 'Freelance',
  INTERNSHIP: 'Internship',
};

export interface JobsManagementTabProps {
  onAuthError: () => void;
}

export default function JobsManagementTab({ onAuthError }: JobsManagementTabProps) {
  const [jobs, setJobs] = useState<AdminJobPosting[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<JobStatusFilter>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<AdminJobPosting | null>(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminJobPostings({
        page,
        pageSize: PAGE_SIZE,
        isActive:
          statusFilter === 'ALL'
            ? undefined
            : statusFilter === 'ACTIVE',
        search: activeSearch || undefined,
      });
      setJobs(res.items);
      setTotal(res.total);
      setTotalPages(Math.max(1, res.totalPages));
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load job postings.');
    } finally {
      setLoading(false);
      setTimeout(() => refreshScrollTrigger(), 50);
    }
  }, [page, statusFilter, activeSearch, onAuthError]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setActiveSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveSearch('');
    setPage(1);
  };

  const handleOpenCreate = () => {
    setEditingJob(null);
    setEditorOpen(true);
    refreshScrollTrigger();
  };

  const handleOpenEdit = async (job: AdminJobPosting) => {
    setActionBusyId(job.id);
    setError(null);
    try {
      const fresh = await fetchAdminJobPosting(job.id);
      setEditingJob(fresh ?? job);
      setEditorOpen(true);
      refreshScrollTrigger();
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load job details.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleToggleActive = async (job: AdminJobPosting) => {
    setActionBusyId(job.id);
    setError(null);
    try {
      const updated = await updateJobPosting(job.id, { isActive: !job.isActive });
      setJobs((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to update job status.');
    } finally {
      setActionBusyId(null);
      refreshScrollTrigger();
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusyId(id);
    setError(null);
    try {
      await deleteJobPosting(id);
      setConfirmDeleteId(null);
      await loadJobs();
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to delete job posting.');
    } finally {
      setActionBusyId(null);
    }
  };

  return (
    <section aria-label="Job postings management">
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-rapier-secondary/90 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search title, department, or location..."
              aria-label="Search job postings"
              className="w-full max-w-md rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl border border-white/20 bg-rapier-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rapier-dark-purple"
            >
              Search
            </button>
            {activeSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="cursor-pointer rounded-xl border border-white/15 px-3 py-2.5 text-xs font-medium text-rapier-whitish hover:bg-white/10"
              >
                Clear
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', 'ACTIVE', 'INACTIVE'] as JobStatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === st
                    ? 'bg-rapier-warm-yellow text-rapier-primary'
                    : 'border border-white/15 bg-rapier-primary/60 text-rapier-whitish hover:border-white/30 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
        >
          + New Job Posting
        </button>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {/* Results meta */}
      <div className="mb-3 flex items-center justify-between text-xs text-rapier-whitish/80">
        <span>
          Showing {jobs.length} of {total} job posting{total === 1 ? '' : 's'}
          {activeSearch ? ` matching "${activeSearch}"` : ''}
        </span>
        <span>
          Page {page} of {totalPages}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-rapier-secondary/80">
        {loading ? (
          <div className="p-10 text-center text-sm text-rapier-whitish">
            Loading job postings...
          </div>
        ) : jobs.length === 0 ? (
          <div className="p-10 text-center text-sm text-rapier-whitish">
            No job postings found for the selected filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-rapier-primary/60 text-xs font-semibold uppercase tracking-wider text-rapier-whitish/80">
                  <th className="px-4 py-3.5">Role &amp; Slug</th>
                  <th className="px-4 py-3.5">Department &amp; Location</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {jobs.map((job) => {
                  const busy = actionBusyId === job.id;
                  const confirmingDelete = confirmDeleteId === job.id;
                  return (
                    <tr
                      key={job.id}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="max-w-md px-4 py-3.5 align-top">
                        <div className="flex items-start gap-2">
                          {job.featured && (
                            <span
                              title="Featured role"
                              className="mt-0.5 shrink-0 text-rapier-warm-yellow"
                            >
                              ★
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="font-semibold text-white">{job.title}</div>
                            <div className="mt-0.5 truncate text-xs text-rapier-whitish/65">
                              /careers/{job.slug}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="font-medium text-white">{job.department}</div>
                        <div className="mt-0.5 text-xs text-rapier-whitish/75">
                          {job.location} &middot; {job.workplaceType}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-2.5 py-1 font-[Mulish,sans-serif] text-[0.7rem] font-semibold uppercase text-white">
                          {EMPLOYMENT_LABEL[job.employmentType] || job.employmentType}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            job.isActive
                              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/20 bg-white/10 text-rapier-whitish'
                          }`}
                        >
                          {job.isActive ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right align-top">
                        {confirmingDelete ? (
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            <span className="text-xs text-red-300">Delete job?</span>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDelete(job.id)}
                              className="cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                            >
                              {busy ? 'Deleting...' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs text-white hover:bg-white/10"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleToggleActive(job)}
                              className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs font-medium text-white hover:border-rapier-warm-yellow hover:text-rapier-warm-yellow disabled:opacity-50"
                            >
                              {job.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleOpenEdit(job)}
                              className="cursor-pointer rounded-lg border border-white/20 bg-rapier-blue/70 px-2.5 py-1 text-xs font-medium text-white hover:bg-rapier-blue disabled:opacity-50"
                            >
                              Edit
                            </button>
                            {job.isActive && (
                              <a
                                href={`/careers/${job.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-medium text-rapier-whitish no-underline hover:border-white/50 hover:text-white"
                              >
                                View ↗
                              </a>
                            )}
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteId(job.id)}
                              className="cursor-pointer rounded-lg border border-red-400/30 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20 disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="text-xs text-rapier-whitish">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}

      {editorOpen && (
        <JobEditorModal
          job={editingJob}
          onClose={() => {
            setEditorOpen(false);
            setEditingJob(null);
            refreshScrollTrigger();
          }}
          onSaved={() => {
            setEditorOpen(false);
            setEditingJob(null);
            void loadJobs();
          }}
          onAuthError={onAuthError}
        />
      )}
    </section>
  );
}
