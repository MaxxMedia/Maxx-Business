'use client';

import React, { useState } from 'react';
import { submitContactForm } from '@/lib/api';

export interface ContactFormProps {
  source?: string;
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
};

const INPUT_CLASS =
  'w-full border-0 border-b border-white/75 bg-transparent px-0 py-2.5 text-[0.95rem] text-white placeholder:text-white/50 focus:border-rapier-warm-yellow focus:outline-none transition-colors';

/** Footer Contact Us enquiry form persisted to Neon Postgres via NestJS GraphQL. */
export default function ContactForm({ source = 'footer' }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleChange =
    (field: keyof ContactFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (form.name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 5) {
      setError('Please enter a brief message (at least 5 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitContactForm({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        subject: form.subject,
        message: form.message,
        source,
      });
      setSubmittedName(saved.name);
      setForm(INITIAL_FORM_STATE);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your enquiry right now. Please try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedName) {
    return (
      <div
        role="status"
        className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-6 text-white"
      >
        <p className="mb-2 text-lg font-semibold text-rapier-warm-yellow">
          Thank you, {submittedName}!
        </p>
        <p className="mb-5 text-sm leading-relaxed text-rapier-whitish">
          Your message has been saved and our team will be in touch with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName(null)}
          className="cursor-pointer rounded-full border border-white/30 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
          >
            Name <span className="text-rapier-warm-yellow">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange('name')}
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
          >
            Email <span className="text-rapier-warm-yellow">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="+91 ..."
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange('company')}
            placeholder="Your organisation"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange('subject')}
          placeholder="Exhibitions, conferences, sponsorships..."
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-xs font-semibold uppercase tracking-wider text-white/80"
        >
          Message <span className="text-rapier-warm-yellow">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange('message')}
          placeholder="Tell us about your event, timeline, or enquiry..."
          className={`${INPUT_CLASS} min-h-[120px] resize-y`}
        />
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="cursor-pointer rounded-full border border-white/20 bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Sending...' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
