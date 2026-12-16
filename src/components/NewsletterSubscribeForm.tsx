'use client';

import React, { useId, useState } from 'react';
import { submitContactForm } from '@/lib/api';

export interface NewsletterSubscribeFormProps {
  source?: string;
  className?: string;
}

const INPUT_CLASS =
  'w-full border-0 border-b border-white/75 bg-maxx-primary/60 px-3.5 py-2.5 text-[1rem] text-white placeholder:text-white/55 focus:border-maxx-warm-yellow focus:outline-none transition-colors';

/** Native React newsletter subscription form persisted via submitContactForm GraphQL mutation. */
export default function NewsletterSubscribeForm({
  source = 'newsletter-subscribe',
  className = '',
}: NewsletterSubscribeFormProps) {
  const idPrefix = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subscribedName, setSubscribedName] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitContactForm({
        name,
        email,
        subject: 'Newsletter Subscription',
        message: 'Newsletter subscription request',
        source,
      });
      setSubscribedName(saved.name || name.trim());
      setName('');
      setEmail('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to subscribe right now. Please try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (subscribedName) {
    return (
      <div
        role="status"
        className={`blog-subscribe-form rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5 text-white ${className}`.trim()}
      >
        <p className="mb-1.5 text-base font-semibold text-maxx-warm-yellow">
          Thank you for subscribing, {subscribedName}!
        </p>
        <p className="mb-4 text-sm leading-relaxed text-maxx-whitish">
          You will now receive updates on DIEMEX, IndiaMetExpo, Fitness Fest, and Maxx Business Media insights.
        </p>
        <button
          type="button"
          onClick={() => setSubscribedName(null)}
          className="cursor-pointer rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          Subscribe another email
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`blog-subscribe-form ${className}`.trim()}
    >
      {error && (
        <div
          role="alert"
          className="mb-3 rounded-lg border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-sm text-red-100"
        >
          {error}
        </div>
      )}

      <div className="blog-subscribe-row">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/90"
          >
            Name <span className="text-maxx-warm-yellow">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/90"
          >
            Email <span className="text-maxx-warm-yellow">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-full border-0 bg-white px-7 py-3 text-[1.05rem] font-bold text-maxx-primary transition-colors hover:bg-maxx-light-white disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto lg:min-w-[11rem]"
          >
            {submitting ? 'Subscribing...' : 'Subscribe'}
          </button>
        </div>
      </div>
    </form>
  );
}
