import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  List,
  Share2,
} from 'lucide-react';
import { Article } from '../types/content';
import { CATEGORY_MAP } from '../data/categories';
import { getRelatedArticles } from '../data/articles';
import { Link } from '../lib/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard, formatReadableDate } from '../components/ArticleCard';
import { ArticleDiagram } from '../components/ArticleDiagrams';
import { NewsletterSection } from '../components/NewsletterSection';

interface ArticlePageProps {
  article: Article;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ article }) => {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const category = CATEGORY_MAP[article.category];
  const relatedArticles = getRelatedArticles(article);

  const tocItems = [
    ...article.sections.map((s) => ({
      id: s.id,
      title: s.title,
      level: s.level,
    })),
    ...(article.faqs.length > 0
      ? [{ id: 'frequently-asked-questions', title: 'Frequently Asked Questions', level: 2 as const }]
      : []),
    { id: 'conclusion', title: 'Final Considerations', level: 2 as const },
  ];

  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${article.url}` : article.url;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article className="bg-white">
        {/* Article Header & Featured Visual */}
        <header className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 pb-12">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: category.name, href: category.url },
                { label: article.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
              <Link href={category.url} className="font-semibold text-[#2563EB] hover:underline">
                {category.name}
              </Link>
              <span aria-hidden="true">&middot;</span>
              <span>{article.articleType}</span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F172A] leading-[1.15]">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>

            {/* Author & Dates Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E2E8F0] text-xs text-[#64748B]">
              <div>
                <p className="font-semibold text-[#0F172A]">{article.author.name}</p>
                <p>{article.author.role}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  Published:{' '}
                  <time dateTime={article.publishedDate} className="text-[#0F172A] font-medium">
                    {formatReadableDate(article.publishedDate)}
                  </time>
                </span>
                <span>
                  Updated:{' '}
                  <time dateTime={article.modifiedDate} className="text-[#0F172A] font-medium">
                    {formatReadableDate(article.modifiedDate)}
                  </time>
                </span>
              </div>
            </div>

            {/* Featured Image or Editorial Diagram */}
            <div className="mt-8">
              {article.featuredImage && !imgError ? (
                <figure>
                  <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-100">
                    <img
                      src={article.featuredImage}
                      alt={article.imageAlt}
                      width={article.imageWidth}
                      height={article.imageHeight}
                      loading="eager"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-auto max-h-[520px] object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-[#64748B]">
                    {article.imageAlt}
                  </figcaption>
                </figure>
              ) : article.featuredDiagramId ? (
                <ArticleDiagram
                  id={article.featuredDiagramId}
                  variant="hero"
                  caption={article.imageAlt}
                />
              ) : null}
            </div>
          </div>
        </header>

        {/* Main Body + Sticky Sidebar TOC */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
              <div className="sticky top-24 space-y-6">
                <nav
                  aria-label="Table of Contents"
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#0F172A]">
                    <List className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Table of Contents</span>
                  </div>
                  <ol className="mt-4 space-y-2.5 text-xs">
                    {tocItems.map((item) => (
                      <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                        <a
                          href={`#${item.id}`}
                          className="block text-[#64748B] hover:text-[#2563EB] transition-colors leading-snug"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                {/* Share Controls */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                  <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#0F172A]">
                    <Share2 className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Share This Guide</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy Link</span>
                      )}
                    </button>
                    <a
                      href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 transition-colors"
                    >
                      Share on X
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] hover:border-slate-300 transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Primary Reading Column */}
            <div className="lg:col-span-8 xl:col-span-9 max-w-[74ch]">
              {/* Affiliate / Editorial Disclosure Notice */}
              {article.hasAffiliateDisclosure && (
                <div className="mb-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 text-xs leading-relaxed text-[#64748B]">
                  <strong className="font-semibold text-[#0F172A]">Editorial Note:</strong>{' '}
                  TECHNEST publishes independent buying guides grounded in hardware standards and
                  documented specifications. If future links earn an affiliate commission, it never
                  adds cost to readers or influences recommendations.{' '}
                  <Link href="/affiliate-disclosure/" className="text-[#2563EB] underline">
                    Read our Affiliate Disclosure
                  </Link>
                  .
                </div>
              )}

              {/* Mobile Compact Table of Contents */}
              <div className="lg:hidden mb-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-[#0F172A]"
                >
                  <span className="inline-flex items-center gap-2">
                    <List className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Table of Contents</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] transition-transform ${
                      mobileTocOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileTocOpen && (
                  <ol className="border-t border-[#E2E8F0] px-4 py-3 space-y-2 text-xs">
                    {tocItems.map((item) => (
                      <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className="block py-1 text-[#64748B] hover:text-[#2563EB]"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {/* Introduction */}
              <p className="text-base sm:text-[17px] leading-[1.78] text-[#0F172A]">
                {article.intro}
              </p>

              {/* Key Takeaways Box (Clean hairline border, no thick left stripe) */}
              <section
                aria-labelledby="key-takeaways-heading"
                className="my-9 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <h2
                  id="key-takeaways-heading"
                  className="font-display text-lg font-bold text-[#0F172A]"
                >
                  Key Takeaways
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#0F172A]">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Article Sections */}
              <div className="space-y-10">
                {article.sections.map((section) => {
                  const HeadingTag = section.level === 3 ? 'h3' : 'h2';
                  return (
                    <section key={section.id} id={section.id} className="scroll-mt-24">
                      <HeadingTag
                        className={
                          section.level === 3
                            ? 'font-display text-xl font-semibold text-[#0F172A] mb-3'
                            : 'font-display text-2xl font-bold text-[#0F172A] mb-4'
                        }
                      >
                        {section.title}
                      </HeadingTag>

                      <div className="space-y-4 text-base leading-[1.78] text-[#0F172A]">
                        {section.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>

                      {section.bulletPoints && (
                        <ul className="mt-5 space-y-3 text-base leading-[1.7] text-[#0F172A]">
                          {section.bulletPoints.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3">
                              <span
                                className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#2563EB] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.inlineDiagramId && (
                        <ArticleDiagram
                          id={section.inlineDiagramId}
                          caption={`Technical schematic illustrating ${section.title.toLowerCase()}.`}
                        />
                      )}

                      {section.table && (
                        <div className="my-8 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                          <table className="w-full text-left text-sm border-collapse">
                            <caption className="bg-[#F8FAFC] px-4 py-3 text-left font-display text-xs font-semibold uppercase tracking-wider text-[#64748B] border-b border-[#E2E8F0]">
                              {section.table.caption}
                            </caption>
                            <thead className="bg-[#0B1220] text-white">
                              <tr>
                                {section.table.headers.map((header) => (
                                  <th
                                    key={header}
                                    scope="col"
                                    className="px-4 py-3 font-display text-xs font-semibold tracking-wide"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] bg-white">
                              {section.table.rows.map((row) => (
                                <tr key={row.feature} className="hover:bg-[#F8FAFC]">
                                  <th
                                    scope="row"
                                    className="px-4 py-3 font-medium text-[#0F172A] whitespace-nowrap"
                                  >
                                    {row.feature}
                                  </th>
                                  <td className="px-4 py-3 text-[#64748B] tabular-nums">
                                    {row.optionA}
                                  </td>
                                  <td className="px-4 py-3 text-[#64748B] tabular-nums">
                                    {row.optionB}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.internalLinkCallout && (
                        <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="text-sm text-[#64748B]">
                            <p>{section.internalLinkCallout.context}</p>
                            <Link
                              href={section.internalLinkCallout.href}
                              className="mt-1 inline-block font-display font-semibold text-[#2563EB] hover:underline"
                            >
                              {section.internalLinkCallout.label}
                            </Link>
                          </div>
                          <Link
                            href={section.internalLinkCallout.href}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0"
                          >
                            <span>Read Guide</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* FAQ Section */}
              {article.faqs.length > 0 && (
                <section
                  id="frequently-asked-questions"
                  className="mt-12 pt-10 border-t border-[#E2E8F0] scroll-mt-24"
                >
                  <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {article.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                      >
                        <h3 className="font-display text-base font-semibold text-[#0F172A]">
                          {faq.question}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Conclusion */}
              <section
                id="conclusion"
                className="mt-12 pt-10 border-t border-[#E2E8F0] scroll-mt-24"
              >
                <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-4">
                  Final Considerations
                </h2>
                <p className="text-base leading-[1.78] text-[#0F172A]">{article.conclusion}</p>
              </section>

              {/* Authoritative External References */}
              <section
                aria-labelledby="references-heading"
                className="mt-12 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <h2
                    id="references-heading"
                    className="font-display text-base font-bold text-[#0F172A]"
                  >
                    Technical Standards &amp; Official References
                  </h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm">
                  {article.references.map((ref) => (
                    <li key={ref.title} className="leading-relaxed">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] hover:underline"
                      >
                        <span>
                          {ref.title} ({ref.publisher})
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-[#64748B] mt-0.5">{ref.context}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Mobile Share Controls */}
              <div className="lg:hidden mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-[#0F172A]">Share:</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A]"
                >
                  {copied ? 'Link Copied' : 'Copy Link'}
                </button>
                <a
                  href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A]"
                >
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="bg-[#F8FAFC] border-t border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <h2
              id="related-articles-heading"
              className="font-display text-2xl font-bold text-[#0F172A] mb-8"
            >
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
};
