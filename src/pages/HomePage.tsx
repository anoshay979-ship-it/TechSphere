import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Headphones,
  Laptop,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import {
  getArticlesByCategory,
  getEditorsPicks,
  getFeaturedArticles,
  getLatestArticles,
  getPopularGuides,
} from '../data/articles';
import { ArticleCard, formatReadableDate } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { CategorySlug } from '../types/content';

const CATEGORY_ICONS: Record<CategorySlug, React.ReactNode> = {
  'laptop-accessories': <Laptop className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
  'computer-accessories': <Monitor className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
  'audio-wireless': <Headphones className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
  'smartphone-accessories': <Smartphone className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
  'buying-guides': <BookOpen className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
  'technology-tips': <Compass className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />,
};

export const HomePage: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const featured = getFeaturedArticles();
  const editorsPicks = getEditorsPicks();
  const latest = getLatestArticles();
  const popularGuides = getPopularGuides();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Explore Smarter. Choose Better. Live Connected.
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0F172A] leading-[1.15]">
                Discover Smarter Tech. Make Better Choices.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Explore expert technology guides, practical accessory recommendations, honest
                product comparisons, and helpful insights designed to make your everyday technology
                decisions easier.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#latest-articles"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <span>Explore Latest Guides</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/category/laptop-accessories/"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-slate-300 hover:bg-white transition-colors whitespace-nowrap"
                >
                  <span>Browse Accessories</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0B1220] h-full min-h-[260px]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_modern_workspace_1797582199625.jpg"
                    alt="Minimalist walnut and slate laptop desk setup featuring an elevated silver notebook, wireless keyboard, sculpted mouse, studio headphones, and USB-C hub"
                    width={1408}
                    height={792}
                    loading="eager"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center text-white">
                    <Laptop className="w-12 h-12 text-[#22D3EE]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold">
                      TECHNEST Editorial Lab
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 id="featured-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Featured Guides
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              In-depth hardware standards, ergonomics analysis, and workstation essentials.
            </p>
          </div>
          <Link
            href="/category/buying-guides/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline whitespace-nowrap"
          >
            <span>All Buying Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((article, idx) => (
            <ArticleCard key={article.id} article={article} priorityImage={idx === 0} />
          ))}
        </div>
      </section>

      {/* Explore Categories */}
      <section aria-labelledby="categories-heading" className="bg-white border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="mb-8">
            <h2 id="categories-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Explore Categories
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Browse guides by hardware type, connectivity standard, or practical troubleshooting topic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => {
              const count = getArticlesByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  href={category.url}
                  className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 hover:bg-white hover:border-[#2563EB]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#E2E8F0]">
                        {CATEGORY_ICONS[category.slug]}
                      </div>
                      <span className="text-xs font-medium text-[#64748B] tabular-nums">
                        {count} {count === 1 ? 'Guide' : 'Guides'}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                      {category.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                    <span>Browse Category</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editor's Picks */}
      <section aria-labelledby="editors-picks-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <h2 id="editors-picks-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Editor&apos;s Picks
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Core reference articles that clarify confusing hardware standards before you purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {editorsPicks.map((article, index) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <span className="font-display font-semibold text-[#0B1220] tabular-nums">
                    0{index + 1}.
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{article.articleType}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#0F172A]">
                  <Link href={article.url} className="hover:text-[#2563EB] transition-colors">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <time dateTime={article.modifiedDate}>
                  Updated {formatReadableDate(article.modifiedDate)}
                </time>
                <Link
                  href={article.url}
                  className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Analysis</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section
        id="latest-articles"
        aria-labelledby="latest-heading"
        className="bg-white border-t border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="latest-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Latest Articles
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Every newly published guide, technical comparison, and workspace walkthrough.
              </p>
            </div>
            <Link
              href="/search/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline whitespace-nowrap"
            >
              <span>Search All Articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Guides */}
      <section
        aria-labelledby="popular-guides-heading"
        className="bg-[#F8FAFC] border-t border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="mb-8">
            <h2
              id="popular-guides-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Popular Buying Guides
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Reader favorites covering desks, student setups, wireless audio, and travel power.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {popularGuides.map((guide) => (
              <Link
                key={guide.id}
                href={guide.url}
                className="group flex items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 hover:border-[#2563EB]/50 transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-[#2563EB]">
                    {guide.articleType} &middot; {guide.readingTimeMinutes} min read
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
};
