import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { Link } from '../lib/router';

export const AboutPage: React.FC = () => {
  return (
    <>
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            About TECHNEST
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            Explore Smarter. Choose Better. Live Connected.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-base leading-[1.78] text-[#0F172A]">
        <section>
          <h2 className="font-display text-2xl font-bold mb-3">Our Mission</h2>
          <p>
            TECHNEST is an independent digital technology publication built to help everyday laptop
            owners, students, remote professionals, and gadget buyers understand the hardware specs
            that actually affect daily usability. Rather than publishing surface-level roundups, we
            explain the standards behind modern accessories—from DisplayPort Alternate Mode and USB
            Power Delivery budgets to ergonomic viewing angles and Bluetooth audio codecs.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold mb-3">Who We Serve</h2>
          <p>
            Our guides are written in clear US English for an international readership across the
            United States, the United Kingdom, Canada, and Australia. Whether you are configuring an
            ergonomic home office, equipping a backpack for university, or comparing connectivity
            adapters, TECHNEST bridges technical documentation and practical purchasing advice.
          </p>
        </section>

        <section className="rounded-xl border border-[#E2E8F0] bg-white p-6">
          <h2 className="font-display text-xl font-bold mb-3">Editorial Standards &amp; Integrity</h2>
          <ul className="space-y-2.5 text-sm text-[#64748B] leading-relaxed">
            <li>
              <strong className="text-[#0F172A]">No Fabricated Testing:</strong> We never invent
              laboratory measurements, fake customer reviews, or synthetic product star ratings.
            </li>
            <li>
              <strong className="text-[#0F172A]">Authoritative Sources:</strong> Technical claims
              about interfaces, charging, and wireless protocols reference official specifications
              such as the USB Implementers Forum, Bluetooth SIG, Apple Support, and Microsoft
              Support.
            </li>
            <li>
              <strong className="text-[#0F172A]">Transparent Monetization:</strong> Any future
              affiliate relationships are clearly disclosed and never determine editorial
              conclusions. See our{' '}
              <Link href="/affiliate-disclosure/" className="text-[#2563EB] underline">
                Affiliate Disclosure
              </Link>
              .
            </li>
          </ul>
        </section>
      </div>

      <NewsletterSection />
    </>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial Feedback');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', message: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 15) {
      setFeedback({
        type: 'error',
        message: 'Please provide at least 15 characters describing your inquiry.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setFeedback({
          type: 'error',
          message: data.error || 'Could not submit your inquiry.',
        });
      } else {
        setFeedback({ type: 'success', message: data.message });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Unable to reach the contact server right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
        Contact TECHNEST
      </h1>
      <p className="mt-3 text-base text-[#64748B] leading-relaxed max-w-2xl">
        Send technical corrections, reader questions, accessibility reports, or editorial
        partnership inquiries to our team.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              How We Handle Inquiries
            </h2>
            <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
              We review reader corrections and technical update requests carefully to keep hardware
              compatibility guides accurate as USB, Bluetooth, and operating system standards evolve.
            </p>
            <div className="mt-4 pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B] space-y-1.5">
              <p>
                <strong className="text-[#0F172A]">Editorial Desk:</strong> Spec updates &amp;
                article feedback
              </p>
              <p>
                <strong className="text-[#0F172A]">Privacy Inquiries:</strong>{' '}
                <Link href="/privacy-policy/" className="text-[#2563EB] underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F172A]">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F172A]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#0F172A]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                <option value="Editorial Feedback">Editorial Feedback &amp; Corrections</option>
                <option value="Guide Request">Suggest a Buying Guide Topic</option>
                <option value="General Inquiry">General &amp; Media Inquiry</option>
                <option value="Privacy Request">Privacy &amp; Data Request</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your question, article reference, or technical note..."
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                  feedback.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-base leading-[1.78] text-[#0F172A]">
    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
    <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
    <p className="text-sm text-[#64748B]">
      Effective Date: December 18, 2026 &middot; Template prepared for legal review prior to public
      launch.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">1. Information We Collect</h2>
    <p>
      TECHNEST collects information you voluntarily provide when subscribing to our newsletter
      (email address and consent timestamp) or submitting an inquiry through our Contact page (name,
      email address, topic, and message). We do not sell personal data to third parties.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">2. Analytics &amp; Measurement</h2>
    <p>
      When site analytics (such as Google Analytics 4) are enabled by the site administrator via
      configured measurement IDs, aggregated traffic metrics (page views, device categories, and
      referring domains) may be collected to understand reader usefulness and improve site
      performance.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">3. External Links</h2>
    <p>
      Articles link to official standards bodies, hardware support portals, and informational
      references. Once you leave TECHNEST, external websites operate under their own privacy
      notices.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">4. Your Rights &amp; Data Requests</h2>
    <p>
      Readers in the US, UK, Canada, Australia, and other jurisdictions may request deletion or
      export of newsletter or contact records at any time through our{' '}
      <Link href="/contact/" className="text-[#2563EB] underline">
        Contact page
      </Link>
      .
    </p>
  </article>
);

export const TermsOfUsePage: React.FC = () => (
  <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-base leading-[1.78] text-[#0F172A]">
    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Use' }]} />
    <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Terms of Use</h1>
    <p className="text-sm text-[#64748B]">Last Updated: December 18, 2026</p>
    <h2 className="font-display text-xl font-bold pt-4">1. Informational Purpose</h2>
    <p>
      Content published on TECHNEST is provided strictly for general informational and educational
      guidance. Hardware specifications, firmware updates, and regional compatibility can change
      without notice; always verify port, voltage, and safety compliance specifications with your
      device manufacturer before purchasing or connecting accessories.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">2. Intellectual Property</h2>
    <p>
      All original articles, technical diagrams, editorial structure, and brand assets on TECHNEST
      are protected by copyright. Short excerpts with direct attribution and links back to the
      source guide are permitted.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">3. Limitation of Liability</h2>
    <p>
      TECHNEST is not responsible for hardware damage, data loss, or purchasing outcomes resulting
      from third-party products or external retailers referenced in our guides.
    </p>
  </article>
);

export const AffiliateDisclosurePage: React.FC = () => (
  <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-base leading-[1.78] text-[#0F172A]">
    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Affiliate Disclosure' }]} />
    <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
      Affiliate Disclosure
    </h1>
    <p>
      TECHNEST aims to keep its buying guides, accessory comparisons, and technology explainers free
      to read without paywalls. To help support ongoing editorial research and site operations, some
      articles may include affiliate links to external retailers.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">How Affiliate Links Work</h2>
    <p>
      When you click a qualifying affiliate link and complete a purchase, TECHNEST may earn a small
      commission from the merchant at <strong>no additional cost to you</strong>. The price you pay
      remains identical whether you use a referral link or visit a retailer directly.
    </p>
    <h2 className="font-display text-xl font-bold pt-4">Editorial Independence</h2>
    <p>
      Affiliate participation never guarantees favorable coverage, placement, or recommendations.
      Our buying guides evaluate accessories around verifiable specifications—such as USB-IF Power
      Delivery ratings, refresh rates, hinge load capacity, and Bluetooth codecs—rather than
      commission rates.
    </p>
  </article>
);
