import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { searchArticles } from '../data/articles';
import { CategorySlug } from '../types/content';
import { useRouter } from '../lib/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';

const SUGGESTED_QUERIES = [
  'laptop stand',
  'USB-C hub',
  'Bluetooth mouse',
  'wireless earbuds',
  'students',
  'desk setup',
];

export const SearchPage: React.FC = () => {
  const { search, navigate } = useRouter();
  const initialQuery = new URLSearchParams(search).get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug | 'all'>('all');

  useEffect(() => {
    const q = new URLSearchParams(search).get('q') || '';
    setQuery(q);
  }, [search]);

  const results = searchArticles(query, categoryFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    navigate(clean ? `/search/?q=${encodeURIComponent(clean)}` : '/search/');
  };

  return (
    <>
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Search' }]} />

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Search TECHNEST Guides
          </h1>
          <p className="mt-2.5 text-sm text-[#64748B]">
            Search across buying guides, hardware comparisons, and connectivity explainers.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
            <label htmlFor="search-page-input" className="sr-only">
              Search articles
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="search-page-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by keyword, topic, or accessory..."
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 py-3 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              Search
            </button>
          </form>

          {/* Interactive Category Filter Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'bg-[#0B1220] text-white'
                  : 'border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategoryFilter(cat.slug)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  categoryFilter === cat.slug
                    ? 'bg-[#0B1220] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <p className="mb-6 text-sm text-[#64748B] tabular-nums">
          {results.length} {results.length === 1 ? 'result' : 'results'}
          {query.trim() ? ` for "${query.trim()}"` : ''}
        </p>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center max-w-2xl mx-auto">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">
              No matching articles found
            </h2>
            <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
              No published guides matched &ldquo;{query.trim()}&rdquo;
              {categoryFilter !== 'all' ? ' in the selected category' : ''}. Try clearing the
              category filter or searching a broader term below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setQuery(term);
                    navigate(`/search/?q=${encodeURIComponent(term)}`);
                  }}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <NewsletterSection />
    </>
  );
};
