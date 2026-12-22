import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS, PageRoute } from '../data/company';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentPage: PageRoute;
}

export function Header({ currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const marqueeItems = Array.from({ length: 8 }, (_, idx) => (
    <span
      key={idx}
      className="inline-flex items-center gap-8 pr-8 text-xs sm:text-sm font-bold tracking-wide text-white whitespace-nowrap"
    >
      <span>{COMPANY.marqueeText}</span>
      <span className="text-amber-300" aria-hidden="true">★</span>
    </span>
  ));

  return (
    <div className="sticky top-0 z-40 w-full header-enter">
      {/* Main 3-zone Header Bar (all rounded controls) */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="/index.html"
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded-full"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border border-amber-400/70 bg-white shrink-0 shadow-xs">
              <SafeImage
                src={COMPANY.logoUrl}
                alt="Arthic Intelligence Security logo"
                fit="contain"
                className="w-full h-full"
              />
            </div>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              {COMPANY.shortName}
            </span>
          </a>

          {/* Zone 2: Single-line rounded navigation links */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-3" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2 text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                    active
                      ? 'bg-slate-900 text-white font-semibold shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary rounded CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="/contact.html"
              className="px-5 py-2.5 text-xs font-bold text-navy-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full hover:from-amber-300 hover:to-amber-400 shadow-xs transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Request Security
            </a>
          </div>

          {/* Animated mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-800 rounded-full bg-slate-100 hover:bg-slate-200 transition-transform duration-200 active:scale-95 shrink-0 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`transition-transform duration-200 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </span>
          </button>
        </div>

        {/* Animated Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1.5 shadow-lg rounded-b-3xl menu-open"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item, index) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  style={{ animationDelay: `${index * 45}ms` }}
                  className={`block w-full text-left px-4 py-2.5 text-sm font-medium rounded-full transition-colors ${
                    active
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-2 border-t border-slate-100 mt-2">
              <a
                href="/contact.html"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full px-4 py-3 text-sm font-bold text-navy-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full hover:from-amber-300 hover:to-amber-400 transition-colors"
              >
                Request Security
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Red bold marquee placed BELOW the header */}
      <div
        className="marquee-container overflow-hidden bg-red-700 text-white h-8 flex items-center border-b border-red-800 shadow-xs"
        aria-label={COMPANY.marqueeText}
      >
        <div className="marquee-track">
          <div className="flex items-center">{marqueeItems}</div>
          <div className="flex items-center" aria-hidden="true">{marqueeItems}</div>
        </div>
      </div>
    </div>
  );
}
