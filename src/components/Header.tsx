import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { SiteCopy } from '../data/translations';
import type { Language } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigateSection: (sectionId: string) => void;
  copy: SiteCopy['nav'];
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'en', label: 'English' },
];

export function Header({
  language,
  onLanguageChange,
  onNavigateSection,
  copy,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: copy.home },
    { id: 'services', label: copy.allServices },
    { id: 'how-it-works', label: copy.howItWorks },
    { id: 'about', label: copy.aboutUs },
    { id: 'contact', label: copy.contact },
  ];

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 lg:gap-8 h-16 lg:h-[72px]">
          {/* Zone 1: Simple logo + single-line business name */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 text-[#0F2544] font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <span
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#0F2544] text-white shrink-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="m9 15 2 2 4-4" stroke="#F97316" strokeWidth="2.4" />
              </svg>
            </span>
            <span>{BUSINESS_CONFIG.brandName}</span>
          </a>

          {/* Zone 2: Primary navigation links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-slate-700"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="py-1.5 hover:text-[#0F2544] hover:underline underline-offset-4 decoration-[#C8530E] decoration-2 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language selector (desktop) + Mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={copy.languageLabel}
              className="hidden sm:inline-flex items-center bg-slate-100 p-1 rounded-md border border-slate-200"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = language === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => onLanguageChange(option.code)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F2544] text-white'
                        : 'text-slate-700 hover:text-[#0F2544] hover:bg-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? copy.closeMenuLabel : copy.menuLabel}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 text-[#0F2544] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Compact mobile language selector bar */}
        <div className="sm:hidden pb-2.5 flex items-center justify-center">
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="grid grid-cols-3 w-full bg-slate-100 p-1 rounded-md border border-slate-200"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onLanguageChange(option.code)}
                  aria-pressed={isActive}
                  className={`py-2 px-2 text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2544] text-white'
                      : 'text-slate-700 hover:text-[#0F2544]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-slate-100">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="block py-3 px-2 text-base font-medium text-[#0F2544] hover:bg-slate-50 rounded"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
