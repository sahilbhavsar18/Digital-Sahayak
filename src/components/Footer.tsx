import { ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG, OFFICIAL_GOVERNMENT_PORTALS } from '../config/businessConfig';
import type { SiteCopy } from '../data/translations';
import type { Language, LegalDocKey, ServiceCategory } from '../types';
import { isWhatsAppConfigured } from '../utils/serviceHelpers';

interface FooterProps {
  language: Language;
  copy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
  categoriesCopy: SiteCopy['services']['categories'];
  onNavigateSection: (sectionId: string) => void;
  onSelectCategory: (category: ServiceCategory) => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

const FOOTER_CATEGORIES: ServiceCategory[] = [
  'certificates',
  'family-documents',
  'education',
  'employment',
  'all',
];

const LEGAL_KEYS: LegalDocKey[] = ['privacy', 'terms', 'disclaimer'];

export function Footer({
  language,
  copy,
  navCopy,
  categoriesCopy,
  onNavigateSection,
  onSelectCategory,
  onOpenLegal,
}: FooterProps) {
  const hasWhatsApp = isWhatsAppConfigured(BUSINESS_CONFIG.whatsappNumber);

  const quickNavItems = [
    { id: 'home', label: navCopy.home },
    { id: 'services', label: navCopy.allServices },
    { id: 'how-it-works', label: navCopy.howItWorks },
    { id: 'about', label: navCopy.aboutUs },
    { id: 'contact', label: navCopy.contact },
  ];

  return (
    <footer className="bg-[#09172B] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Contact Information & Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-lg font-bold text-white">{BUSINESS_CONFIG.brandName}</p>
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{copy.tagline}</p>

            <h2 className="mt-5 text-sm font-semibold text-white tracking-wide">
              {copy.contactHeading}
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
              <li className="tabular-nums">
                {hasWhatsApp && BUSINESS_CONFIG.whatsappDisplay
                  ? `WhatsApp: ${BUSINESS_CONFIG.whatsappDisplay}`
                  : copy.whatsappNotConfigured}
              </li>
              <li>{BUSINESS_CONFIG.serviceCoverage[language]}</li>
              <li>{copy.gujaratAssistanceNote}</li>
              {BUSINESS_CONFIG.workingHours && (
                <li>{BUSINESS_CONFIG.workingHours[language]}</li>
              )}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              {copy.quickNavHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {quickNavItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(item.id)}
                    className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Service Categories */}
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              {copy.categoriesHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors text-left cursor-pointer"
                  >
                    {categoriesCopy[category]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Government Portal Links */}
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              {copy.portalsHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {OFFICIAL_GOVERNMENT_PORTALS.map((portal) => (
                <li key={portal.id}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    <span>{portal.name[language]}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1 opacity-75" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Legal */}
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              {copy.legalHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {LEGAL_KEYS.map((docKey) => (
                <li key={docKey}>
                  <button
                    type="button"
                    onClick={() => onOpenLegal(docKey)}
                    className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors text-left cursor-pointer"
                  >
                    {copy.legalLinks[docKey]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Independent Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 space-y-3">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {copy.disclaimerBanner}
          </p>
          <p className="text-xs text-slate-400">{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
