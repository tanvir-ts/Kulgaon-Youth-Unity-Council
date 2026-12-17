import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../data/councilData';

interface NavbarProps {
  lang: Language;
  onJoinClick: () => void;
}

const NAV_COPY: Record<
  Language,
  {
    brand: string;
    links: { href: string; label: string }[];
    cta: string;
  }
> = {
  en: {
    brand: 'Kulgaon Youth Unity Council',
    links: [
      { href: '#mission', label: 'Mission' },
      { href: '#programs', label: 'Programs' },
      { href: '#events', label: 'Events' },
      { href: '#committee', label: 'Committee' },
      { href: '#contact', label: 'Contact' },
    ],
    cta: 'Join Council',
  },
  bn: {
    brand: 'কুলগাঁও ইয়ুথ ইউনিটি কাউন্সিল',
    links: [
      { href: '#mission', label: 'লক্ষ্য' },
      { href: '#programs', label: 'কার্যক্রম' },
      { href: '#events', label: 'আয়োজন' },
      { href: '#committee', label: 'কমিটি' },
      { href: '#contact', label: 'যোগাযোগ' },
    ],
    cta: 'সদস্য হোন',
  },
};

export function Navbar({ lang, onJoinClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = NAV_COPY[lang];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E2E6E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#141A18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
        >
          {copy.brand}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'প্রধান নেভিগেশন'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#44504A]"
        >
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#14532D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
          >
            {copy.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE3DE] text-[#141A18] hover:bg-[#F1F4F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E6E1] bg-[#FAF9F6] px-4 py-4">
          <nav className="flex flex-col gap-3">
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#1F2A24] hover:text-[#14532D] border-b border-[#ECEFEA] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="mt-2 w-full py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
            >
              {copy.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
