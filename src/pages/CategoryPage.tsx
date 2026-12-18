import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { getArticlesByCategory } from '../data/articles';
import { CategorySlug } from '../types/content';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { Link } from '../lib/router';

interface CategoryPageProps {
  slug: CategorySlug;
}

const ITEMS_PER_PAGE = 6;

export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const category = CATEGORY_MAP[slug];
  const allArticles = getArticlesByCategory(slug);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [slug]);

  const totalPages = Math.max(1, Math.ceil(allArticles.length / ITEMS_PER_PAGE));
  const paginatedArticles = allArticles.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const relatedCategories = category.relatedCategories
    .map((cSlug) => CATEGORY_MAP[cSlug])
    .filter(Boolean);

  return (
    <>
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: category.name },
            ]}
          />

          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              {category.h1}
            </h1>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed">
              {category.introParagraph}
            </p>
          </div>

          {/* Topics Covered (clean inline typography list, zero pills) */}
          <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Core Topics Covered
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#0F172A]">
              {category.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Articles Archive Listing */}
      <section aria-label={`${category.name} articles`} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between gap-4 mb-8">
          <p className="text-sm text-[#64748B] tabular-nums">
            Showing {paginatedArticles.length} of {allArticles.length}{' '}
            {allArticles.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {paginatedArticles.map((article, idx) => (
            <ArticleCard key={article.id} article={article} priorityImage={idx < 2} />
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Category pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] disabled:opacity-50 hover:border-slate-300"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setPage(pageNum)}
                aria-current={page === pageNum ? 'page' : undefined}
                className={`rounded-lg px-4 py-2 text-sm font-medium tabular-nums ${
                  page === pageNum
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300'
                }`}
              >
                {pageNum}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] disabled:opacity-50 hover:border-slate-300"
            >
              Next
            </button>
          </nav>
        )}
      </section>

      {/* Contextual Internal Links to Related Categories */}
      <section className="bg-white border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Explore Related Categories
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.url}
                className="group rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 hover:bg-white hover:border-[#2563EB]/50 transition-colors"
              >
                <h3 className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {rel.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                  {rel.shortDescription}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                  <span>View Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#0F172A]">All Categories:</span>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={c.url}
                className={
                  c.slug === slug
                    ? 'font-semibold text-[#2563EB]'
                    : 'hover:text-[#2563EB] transition-colors'
                }
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
};
