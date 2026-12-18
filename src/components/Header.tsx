import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'Accessories',
    href: '/category/laptop-accessories/',
    children: [
      { label: 'Laptop Accessories', href: '/category/laptop-accessories/' },
      { label: 'Computer Accessories', href: '/category/computer-accessories/' },
      { label: 'Smartphone Accessories', href: '/category/smartphone-accessories/' },
    ],
  },
  { label: 'Laptop & PC', href: '/category/computer-accessories/' },
  { label: 'Audio & Gadgets', href: '/category/audio-wireless/' },
  { label: 'Buying Guides', href: '/category/buying-guides/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Technology Tips', href: '/category/technology-tips/' },
];

export const Header: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accessoriesMenuOpen, setAccessoriesMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMobileOpen(false);
    setAccessoriesMenuOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/search/?q=${encodeURIComponent(trimmed)}` : '/search/');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1220] text-white border-b border-slate-800/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            aria-label="TECHNEST Home"
          >
            <svg
              width="28"
              height="28"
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

          {/* Zone 2: Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium text-slate-300"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href.replace(/\/$/, ''));

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setAccessoriesMenuOpen(true)}
                    onMouseLeave={() => setAccessoriesMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setAccessoriesMenuOpen((prev) => !prev)}
                      aria-expanded={accessoriesMenuOpen}
                      className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-white ${
                        isActive ? 'text-white' : ''
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    </button>

                    {accessoriesMenuOpen && (
                      <div className="absolute left-0 top-full w-60 rounded-lg border border-slate-700 bg-[#0B1220] p-2 shadow-xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'border-[#22D3EE] text-white'
                      : 'border-transparent hover:text-white hover:border-slate-500'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search Action & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Close search' : 'Search articles'}
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-800 py-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 max-w-2xl mx-auto">
              <label htmlFor="header-search-input" className="sr-only">
                Search TECHNEST articles and guides
              </label>
              <input
                id="header-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search laptop stands, USB-C hubs, wireless mice, earbuds..."
                autoFocus
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#22D3EE] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-slate-800 bg-[#0B1220] px-4 py-4 space-y-1"
        >
          <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center gap-2">
            <label htmlFor="mobile-search-input" className="sr-only">
              Search TECHNEST
            </label>
            <input
              id="mobile-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides & tech tips..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-400"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#2563EB] px-3.5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0"
            >
              Go
            </button>
          </form>

          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 border-l border-slate-800 pl-3 space-y-1 my-1">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="block rounded-md px-2.5 py-2 text-xs text-slate-400 hover:text-white"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
};
