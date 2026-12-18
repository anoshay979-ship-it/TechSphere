import React, { useState } from 'react';
import { ArrowRight, Laptop } from 'lucide-react';
import { Article } from '../types/content';
import { CATEGORY_MAP } from '../data/categories';
import { Link } from '../lib/router';
import { ArticleDiagram } from './ArticleDiagrams';

interface ArticleCardProps {
  article: Article;
  priorityImage?: boolean;
}

export function formatReadableDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, priorityImage = false }) => {
  const [imgError, setImgError] = useState(false);
  const category = CATEGORY_MAP[article.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-slate-300">
      <Link href={article.url} className="block overflow-hidden bg-slate-100 aspect-[4/3]">
        {article.featuredImage && !imgError ? (
          <img
            src={article.featuredImage}
            alt={article.imageAlt}
            width={article.imageWidth}
            height={article.imageHeight}
            loading={priorityImage ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : article.featuredDiagramId ? (
          <div className="h-full w-full bg-[#0B1220] flex items-center justify-center p-2">
            <ArticleDiagram id={article.featuredDiagramId} variant="hero" />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center text-[#64748B]">
            <Laptop className="w-8 h-8 text-[#2563EB]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#0F172A]">{category.name}</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {/* Clean Zero-Pill Metadata Line */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
          <Link
            href={category.url}
            className="text-[#2563EB] hover:underline"
          >
            {category.name}
          </Link>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={article.publishedDate}>{formatReadableDate(article.publishedDate)}</time>
          <span aria-hidden="true">&middot;</span>
          <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
          <Link href={article.url}>{article.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
          {article.excerpt}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
          <Link
            href={article.url}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-blue-700 transition-colors"
          >
            <span>Read More</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
