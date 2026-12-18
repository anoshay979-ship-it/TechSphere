import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { Link } from '../lib/router';

export const ReviewsPage: React.FC = () => {
  const comparisonGuides = ARTICLES.filter(
    (a) => a.articleType === 'Comparison' || a.articleType === 'Buying Guide'
  );

  return (
    <>
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Comparisons & Reviews' },
            ]}
          />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Product Comparisons &amp; Hardware Breakdowns
            </h1>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed">
              TECHNEST evaluates everyday accessories by comparing documented engineering
              standards—power delivery wattage budgets, polling rates, hinge geometry, and
              Bluetooth codecs—without fabricated star ratings or paid placements.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Our Evaluation Principles
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#64748B]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Standards verified against USB-IF and Bluetooth SIG specifications</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Clear separation of factual specs and editorial trade-offs</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>No synthetic scores, unverified testimonials, or manufactured rankings</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <Link href="/about/" className="text-[#2563EB] hover:underline">
                    Read our full editorial standards
                  </Link>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            All Buying Guides &amp; Head-to-Head Comparisons
          </h2>
          <Link
            href="/category/technology-tips/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline whitespace-nowrap"
          >
            <span>Technology Tips</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {comparisonGuides.map((article, idx) => (
            <ArticleCard key={article.id} article={article} priorityImage={idx < 3} />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
};
