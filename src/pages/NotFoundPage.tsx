import React from 'react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-wider text-[#2563EB]">
        404 &middot; Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-4 text-base text-[#64748B] leading-relaxed">
        The link may have moved or been mistyped. Return to the homepage, search all guides, or
        browse one of our technology categories below.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/search/"
          className="rounded-lg border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-slate-300 transition-colors"
        >
          Search TECHNEST
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-[#E2E8F0]">
        <h2 className="font-display text-sm font-semibold text-[#0F172A]">Browse Categories</h2>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={cat.url} className="text-[#2563EB] hover:underline">
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
