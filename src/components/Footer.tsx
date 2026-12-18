import React from 'react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="64" height="64" rx="14" fill="#172542" />
                <path d="M16 20h32v6H35v22h-6V26H16z" fill="#FFFFFF" />
                <circle cx="48" cy="44" r="5" fill="#22D3EE" />
              </svg>
              <span>TECHNEST</span>
            </Link>
            <p className="mt-3 text-xs font-medium text-[#22D3EE]">
              Explore Smarter. Choose Better. Live Connected.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Independent technology guides, accessory comparisons, and practical hardware analysis
              built for everyday buyers across the US, UK, Canada, and Australia.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Publication</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/reviews/" className="hover:text-white transition-colors">
                  Comparisons &amp; Breakdowns
                </Link>
              </li>
              <li>
                <Link href="/category/buying-guides/" className="hover:text-white transition-colors">
                  Buying Guides
                </Link>
              </li>
              <li>
                <Link href="/category/technology-tips/" className="hover:text-white transition-colors">
                  Technology Tips
                </Link>
              </li>
              <li>
                <Link href="/search/" className="hover:text-white transition-colors">
                  Search Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Categories</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={cat.url} className="hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Legal + Social Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Trust &amp; Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about/" className="hover:text-white transition-colors">
                  About TECHNEST
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use/" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} TECHNEST. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/sitemap.xml"
              className="hover:text-white transition-colors"
            >
              XML Sitemap
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
