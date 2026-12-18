import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { normalizePathname } from './data/seoRoutes';
import { CATEGORY_MAP } from './data/categories';
import { getArticleBySlug } from './data/articles';
import { CategorySlug } from './types/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlePage } from './pages/ArticlePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { SearchPage } from './pages/SearchPage';
import {
  AboutPage,
  AffiliateDisclosurePage,
  ContactPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';

function RouteView() {
  const { pathname } = useRouter();
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    return <HomePage />;
  }

  if (normalized === '/reviews/') {
    return <ReviewsPage />;
  }

  if (normalized === '/search/') {
    return <SearchPage />;
  }

  if (normalized === '/about/') {
    return <AboutPage />;
  }

  if (normalized === '/contact/') {
    return <ContactPage />;
  }

  if (normalized === '/privacy-policy/') {
    return <PrivacyPolicyPage />;
  }

  if (normalized === '/terms-of-use/') {
    return <TermsOfUsePage />;
  }

  if (normalized === '/affiliate-disclosure/') {
    return <AffiliateDisclosurePage />;
  }

  if (normalized.startsWith('/category/')) {
    const slug = normalized.replace(/^\/category\//, '').replace(/\/$/, '') as CategorySlug;
    if (CATEGORY_MAP[slug]) {
      return <CategoryPage slug={slug} />;
    }
    return <NotFoundPage />;
  }

  const articleSlug = normalized.replace(/^\/+|\/+$/g, '');
  const article = getArticleBySlug(articleSlug);
  if (article) {
    return <ArticlePage article={article} />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </RouterProvider>
  );
}
