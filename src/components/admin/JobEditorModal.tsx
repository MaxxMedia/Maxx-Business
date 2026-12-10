'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  createJobPosting,
  slugifyText,
  updateJobPosting,
  type AdminJobPosting,
  type EmploymentType,
} from '@/lib/admin-api';

const EMPLOYMENT_TYPES: { value: EmploymentType; label: string }[] = [
  { value: 'FULL_TIME', label: 'Full Time' },
  { value: 'PART_TIME', label: 'Part Time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'FREELANCE', label: 'Freelance' },
  { value: 'INTERNSHIP', label: 'Internship' },
];

const WORKPLACE_TYPES = ['Hybrid', 'On-site', 'Remote'] as const;

function toDateInputValue(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export interface JobEditorModalProps {
  job: AdminJobPosting | null;
  onClose: () => void;
  onSaved: (saved: AdminJobPosting) => void;
  onAuthError: () => void;
}

export default function JobEditorModal({
  job,
  onClose,
  onSaved,
  onAuthError,
}: JobEditorModalProps) {
  const isEditing = Boolean(job);
  const [mounted, setMounted] = useState(false);

  const [title, setTitle] = useState(job?.title ?? '');
  const [slug, setSlug] = useState(job?.slug ?? '');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(Boolean(job));
  const [department, setDepartment] = useState(job?.department ?? '');
  const [location, setLocation] = useState(job?.location ?? '');
  const [employmentType, setEmploymentType] = useState<EmploymentType>(
    job?.employmentType ?? 'FULL_TIME'
  );
  const [workplaceType, setWorkplaceType] = useState(job?.workplaceType ?? 'Hybrid');
  const [salaryRange, setSalaryRange] = useState(job?.salaryRange ?? '');
  const [summary, setSummary] = useState(job?.summary ?? '');
  const [description, setDescription] = useState(job?.description ?? '');
  const [requirementsText, setRequirementsText] = useState(
    (job?.requirements ?? []).join('\n')
  );
  const [benefitsText, setBenefitsText] = useState((job?.benefits ?? []).join('\n'));
  const [applyUrl, setApplyUrl] = useState(job?.applyUrl ?? '');
  const [applyEmail, setApplyEmail] = useState(job?.applyEmail ?? '');
  const [closingDate, setClosingDate] = useState(toDateInputValue(job?.closingDate));
  const [isActive, setIsActive] = useState(job ? job.isActive : true);
  const [featured, setFeatured] = useState(job?.featured ?? false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, saving]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!isEditing && !slugManuallyEdited) {
      setSlug(slugifyText(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError('Job title must be at least 2 characters.');
      return;
    }
    if (!department.trim()) {
      setError('Department is required.');
      return;
    }
    if (!location.trim()) {
      setError('Location is required.');
      return;
    }
    if (summary.trim().length < 2) {
      setError('Summary must be at least 2 characters.');
      return;
    }
    if (description.trim().length < 2) {
      setError('Description must be at least 2 characters.');
      return;
    }

    const parsedClosingDate = closingDate.trim()
      ? new Date(`${closingDate}T23:59:59.000Z`).toISOString()
      : undefined;

    if (closingDate.trim() && parsedClosingDate === 'Invalid Date') {
      setError('Closing date is invalid.');
      return;
    }

    const requirements = requirementsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const benefits = benefitsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      const saved =
        isEditing && job
          ? await updateJobPosting(job.id, {
              title: title.trim(),
              slug: slug.trim() || undefined,
              department: department.trim(),
              location: location.trim(),
              employmentType,
              workplaceType: workplaceType.trim() || undefined,
              salaryRange: salaryRange.trim() || null,
              summary: summary.trim(),
              description: description.trim(),
              requirements,
              benefits,
              applyUrl: applyUrl.trim() || null,
              applyEmail: applyEmail.trim() || null,
              closingDate: parsedClosingDate ?? null,
              isActive,
              featured,
            })
          : await createJobPosting({
              title: title.trim(),
              slug: slug.trim() || undefined,
              department: department.trim(),
              location: location.trim(),
              employmentType,
              workplaceType: workplaceType.trim() || 'Hybrid',
              salaryRange,
              summary: summary.trim(),
              description: description.trim(),
              requirements,
              benefits,
              applyUrl,
              applyEmail,
              closingDate: parsedClosingDate,
              isActive,
              featured,
            });

      onSaved(saved);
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
      setError(err instanceof Error ? err.message : 'Failed to save job posting.');
    } finally {
      setSaving(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[2000] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-editor-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="my-4 w-full max-w-4xl rounded-2xl border border-white/15 bg-rapier-secondary p-6 text-white shadow-2xl md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 id="job-editor-title" className="m-0 text-2xl font-bold text-white">
              {isEditing ? 'Edit Job Posting' : 'Create Job Posting'}
            </h2>
            {isEditing && job && (
              <p className="mt-1 mb-0 text-xs text-rapier-whitish/70">
                ID: {job.id} &middot; Slug: /careers/{job.slug}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close editor"
            className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/10"
          >
            Close
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., Senior Event Producer"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Slug (URL path)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="auto-generated-from-title"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Department *
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g., Project Delivery"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Location *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., London / Saffron Walden, UK"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Employment Type *
              </label>
              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white focus:border-rapier-purple focus:outline-none"
              >
                {EMPLOYMENT_TYPES.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Workplace Type
              </label>
              <input
                type="text"
                list="workplace-type-options"
                value={workplaceType}
                onChange={(e) => setWorkplaceType(e.target.value)}
                placeholder="Hybrid, On-site, or Remote"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
              <datalist id="workplace-type-options">
                {WORKPLACE_TYPES.map((wt) => (
                  <option key={wt} value={wt} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Salary Range
              </label>
              <input
                type="text"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                placeholder="e.g., £55,000 – £65,000"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Summary *
              </label>
              <textarea
                rows={2}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Concise overview shown on the /careers listing card"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Full Description *
              </label>
              <textarea
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed role responsibilities and context"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Requirements (one per line)
              </label>
              <textarea
                rows={5}
                value={requirementsText}
                onChange={(e) => setRequirementsText(e.target.value)}
                placeholder={'5+ years in live event production\nStrong budget management skills'}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Benefits (one per line)
              </label>
              <textarea
                rows={5}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                placeholder={'Hybrid working model\n25 days annual leave'}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Apply URL
              </label>
              <input
                type="url"
                value={applyUrl}
                onChange={(e) => setApplyUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Apply Email
              </label>
              <input
                type="email"
                value={applyEmail}
                onChange={(e) => setApplyEmail(e.target.value)}
                placeholder="careers@Maxx Business Media .com"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Closing Date
              </label>
              <input
                type="date"
                value={closingDate}
                onChange={(e) => setClosingDate(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-end gap-6 pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-white">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
                <span>Active (visible on /careers)</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-white">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-rapier-warm-yellow"
                />
                <span>Featured role</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="cursor-pointer rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Job Posting'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
