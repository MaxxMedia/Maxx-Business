'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { submitJobApplication, uploadResumeFile } from '@/lib/api';
import type { JobPostingItem } from '@/lib/types';

export interface JobApplyModalProps {
  job: Pick<JobPostingItem, 'id' | 'title' | 'department' | 'location'>;
  open: boolean;
  onClose: () => void;
}

interface ApplicationFormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  currentRole: string;
  yearsExperience: string;
  noticePeriod: string;
  linkedinUrl: string;
  portfolioUrl: string;
  coverLetter: string;
}

const INITIAL_FORM_STATE: ApplicationFormState = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  currentRole: '',
  yearsExperience: '',
  noticePeriod: '',
  linkedinUrl: '',
  portfolioUrl: '',
  coverLetter: '',
};

const INPUT_CLASS =
  'w-full rounded-xl border border-white/15 bg-maxx-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-maxx-warm-yellow focus:outline-none';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Popup modal form allowing candidates to submit job applications with Cloudinary resume upload. */
export default function JobApplyModal({ job, open, onClose }: JobApplyModalProps) {
  const [form, setForm] = useState<ApplicationFormState>(INITIAL_FORM_STATE);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [stageLabel, setStageLabel] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [submittedApplicant, setSubmittedApplicant] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, submitting, onClose]);

  useEffect(() => {
    if (open) {
      setError(null);
      setSubmittedApplicant(null);
    }
  }, [open, job.id]);

  if (!open || typeof document === 'undefined') return null;

  const handleFieldChange =
    (field: keyof ApplicationFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setError(null);
    if (file && file.size > 10 * 1024 * 1024) {
      setError('Resume file size must be 10 MB or smaller.');
      e.target.value = '';
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 5) {
      setError('Please enter your phone number.');
      return;
    }
    if (!resumeFile) {
      setError('Please attach your resume or CV (PDF, DOC, DOCX, or document file).');
      return;
    }

    setSubmitting(true);
    try {
      setStageLabel('Uploading resume...');
      const uploaded = await uploadResumeFile(resumeFile);

      setStageLabel('Submitting application...');
      await submitJobApplication({
        jobId: job.id,
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        location: form.location,
        currentRole: form.currentRole,
        yearsExperience: form.yearsExperience,
        noticePeriod: form.noticePeriod,
        linkedinUrl: form.linkedinUrl,
        portfolioUrl: form.portfolioUrl,
        coverLetter: form.coverLetter,
        resumeUrl: uploaded.url,
        resumePublicId: uploaded.publicId,
        resumeFileName: uploaded.fileName,
        resumeMimeType: uploaded.mimeType,
        resumeSize: uploaded.size,
      });

      setSubmittedApplicant(form.fullName.trim());
      setForm(INITIAL_FORM_STATE);
      setResumeFile(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your application right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
      setStageLabel('');
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="relative my-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-maxx-secondary p-6 text-white shadow-2xl md:p-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.72rem] font-semibold uppercase tracking-wider text-white">
              {job.department}
            </span>
            <h2 id="apply-modal-title" className="mt-3 mb-1 text-2xl font-bold text-white">
              Apply for {job.title}
            </h2>
            <p className="m-0 text-xs text-maxx-whitish/75">{job.location}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close application popup"
            className="cursor-pointer rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            ✕ Close
          </button>
        </div>

        {submittedApplicant ? (
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-6 text-center">
            <h3 className="mb-2 text-xl font-bold text-maxx-warm-yellow">
              Application received!
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-maxx-whitish">
              Thank you, <strong className="text-white">{submittedApplicant}</strong>. Your
              application and resume for <strong className="text-white">{job.title}</strong> have
              been submitted to our recruitment team.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-fullName"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Full Name <span className="text-maxx-warm-yellow">*</span>
                </label>
                <input
                  id="apply-fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleFieldChange('fullName')}
                  placeholder="Your full name"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="apply-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Email Address <span className="text-maxx-warm-yellow">*</span>
                </label>
                <input
                  id="apply-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleFieldChange('email')}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-phone"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Phone Number <span className="text-maxx-warm-yellow">*</span>
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleFieldChange('phone')}
                  placeholder="+91 98765 43210"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="apply-location"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  City / Location
                </label>
                <input
                  id="apply-location"
                  type="text"
                  value={form.location}
                  onChange={handleFieldChange('location')}
                  placeholder="Bengaluru, India"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="apply-currentRole"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Current Role
                </label>
                <input
                  id="apply-currentRole"
                  type="text"
                  value={form.currentRole}
                  onChange={handleFieldChange('currentRole')}
                  placeholder="Project Manager"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="apply-yearsExperience"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Experience
                </label>
                <input
                  id="apply-yearsExperience"
                  type="text"
                  value={form.yearsExperience}
                  onChange={handleFieldChange('yearsExperience')}
                  placeholder="e.g. 5 years"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="apply-noticePeriod"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Notice Period
                </label>
                <input
                  id="apply-noticePeriod"
                  type="text"
                  value={form.noticePeriod}
                  onChange={handleFieldChange('noticePeriod')}
                  placeholder="e.g. 1 month"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-linkedinUrl"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  LinkedIn URL
                </label>
                <input
                  id="apply-linkedinUrl"
                  type="url"
                  value={form.linkedinUrl}
                  onChange={handleFieldChange('linkedinUrl')}
                  placeholder="https://linkedin.com/in/..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="apply-portfolioUrl"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                >
                  Portfolio / Website
                </label>
                <input
                  id="apply-portfolioUrl"
                  type="url"
                  value={form.portfolioUrl}
                  onChange={handleFieldChange('portfolioUrl')}
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="apply-resume"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
              >
                Resume / CV (PDF, DOC, DOCX, etc. — max 10 MB){' '}
                <span className="text-maxx-warm-yellow">*</span>
              </label>
              <label
                htmlFor="apply-resume"
                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/30 bg-maxx-primary/60 px-4 py-5 text-center transition-colors hover:border-maxx-warm-yellow"
              >
                <input
                  id="apply-resume"
                  type="file"
                  accept=".pdf,.doc,.docx,.rtf,.txt,.odt,.pages,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                {resumeFile ? (
                  <div>
                    <p className="m-0 text-sm font-semibold text-maxx-warm-yellow">
                      {resumeFile.name}
                    </p>
                    <p className="mt-1 mb-0 text-xs text-maxx-whitish/75">
                      {formatBytes(resumeFile.size)} • Click to replace file
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="m-0 text-sm font-medium text-white">
                      Click to choose your resume file
                    </p>
                    <p className="mt-1 mb-0 text-xs text-maxx-whitish/65">
                      Supports PDF, Word (.doc / .docx), RTF, TXT, ODT
                    </p>
                  </div>
                )}
              </label>
            </div>

            <div>
              <label
                htmlFor="apply-coverLetter"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
              >
                Cover Letter / Why are you a great fit?
              </label>
              <textarea
                id="apply-coverLetter"
                rows={3}
                value={form.coverLetter}
                onChange={handleFieldChange('coverLetter')}
                placeholder="Share relevant experience, recent projects, or anything else you'd like us to know..."
                className={`${INPUT_CLASS} resize-y`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="cursor-pointer rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? stageLabel || 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
