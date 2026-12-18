import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from '../lib/router';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!privacyConsent) {
      setFeedback({
        type: 'error',
        message: 'Please accept the Privacy Policy consent before subscribing.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, privacyConsent }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setFeedback({
          type: 'error',
          message: data.error || 'Subscription could not be completed. Please try again.',
        });
      } else {
        setFeedback({
          type: 'success',
          message: data.message,
        });
        setEmail('');
        setPrivacyConsent(false);
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Unable to reach the subscription server right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#0B1220] text-white border-t border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2
              id="newsletter-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Stay Ahead of Smarter Technology.
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-xl">
              Get practical tech tips, useful buying guides, and the latest accessory insights
              delivered to your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-400 focus:border-[#22D3EE] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  {submitting ? 'Submitting...' : 'Subscribe'}
                </button>
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="newsletter-consent"
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <label htmlFor="newsletter-consent" className="text-xs text-slate-300 leading-relaxed">
                  I agree to receive editorial updates from TECHNEST and have read the{' '}
                  <Link href="/privacy-policy/" className="text-[#22D3EE] underline hover:text-white">
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    feedback.type === 'success'
                      ? 'border-emerald-700/60 bg-emerald-950/60 text-emerald-200'
                      : 'border-rose-700/60 bg-rose-950/60 text-rose-200'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
