import { ArrowRight, RotateCcw } from 'lucide-react';
import type { SiteCopy } from '../data/translations';
import type { Language, ServiceCategory, ServiceItem } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  language: Language;
  copy: SiteCopy['services'];
  whatsappCopy: SiteCopy['whatsapp'];
  services: ServiceItem[];
  totalCount: number;
  selectedCategory: ServiceCategory;
  searchQuery: string;
  onCategoryChange: (category: ServiceCategory) => void;
  onSelectService: (service: ServiceItem) => void;
  onResetFilters: () => void;
}

const CATEGORY_ORDER: ServiceCategory[] = [
  'all',
  'certificates',
  'family-documents',
  'education',
  'employment',
];

function SecondaryLanguageNames({
  service,
  language,
}: {
  service: ServiceItem;
  language: Language;
}) {
  if (language === 'en') {
    return (
      <p className="mt-1 text-sm text-slate-600 leading-snug">
        <span lang="gu">{service.title.gu}</span>
        <span aria-hidden="true" className="mx-1.5 text-slate-400">
          ·
        </span>
        <span lang="hi">{service.title.hi}</span>
      </p>
    );
  }
  if (language === 'gu') {
    return (
      <p className="mt-1 text-sm text-slate-600 leading-snug">
        <span lang="en">{service.title.en}</span>
        <span aria-hidden="true" className="mx-1.5 text-slate-400">
          ·
        </span>
        <span lang="hi">{service.title.hi}</span>
      </p>
    );
  }
  return (
    <p className="mt-1 text-sm text-slate-600 leading-snug">
      <span lang="en">{service.title.en}</span>
      <span aria-hidden="true" className="mx-1.5 text-slate-400">
        ·
      </span>
      <span lang="gu">{service.title.gu}</span>
    </p>
  );
}

export function ServicesSection({
  language,
  copy,
  whatsappCopy,
  services,
  totalCount,
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSelectService,
  onResetFilters,
}: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2544] tracking-tight">
            {copy.sectionTitle}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-700 leading-relaxed">
            {copy.sectionSubtitle}
          </p>
        </div>

        {/* Category filter bar + live result count */}
        <div className="mt-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-4">
          <div
            role="group"
            aria-label={copy.sectionTitle}
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_ORDER.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 text-sm sm:text-[15px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2544] text-white border-[#0F2544]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F2544] hover:text-[#0F2544]'
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>

          <div className="text-sm sm:text-[15px] text-slate-600 font-medium tabular-nums">
            {searchQuery.trim() ? (
              <span>
                {copy.searchSummary(searchQuery.trim())} · {copy.showingCount(services.length, totalCount)}
              </span>
            ) : (
              <span>{copy.showingCount(services.length, totalCount)}</span>
            )}
          </div>
        </div>

        {/* Service Cards Grid or Empty State */}
        {services.length > 0 ? (
          <div
            data-testid="services-grid"
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-5 hover:border-[#0F2544]/50 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-slate-100 text-[#0F2544] flex items-center justify-center">
                    <ServiceIcon icon={service.icon} className="w-5 h-5" />
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold text-[#0F2544] leading-snug">
                    {service.title[language]}
                  </h3>

                  <SecondaryLanguageNames service={service} language={language} />

                  <p className="mt-3 text-[15px] text-slate-700 leading-relaxed">
                    {service.shortDescription[language]}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-600 leading-snug">
                    <span className="font-medium text-slate-700">{copy.chargePrefix} </span>
                    <span className="font-semibold text-[#0F2544]">
                      {copy.contactForCharge}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    aria-label={`${copy.viewDetails} — ${service.title[language]}`}
                    className="mt-3.5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm sm:text-[15px] font-semibold text-[#0F2544] bg-slate-50 hover:bg-[#0F2544] hover:text-white border border-slate-300 hover:border-[#0F2544] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 bg-slate-50 border border-slate-200 rounded-lg p-8 text-center max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-[#0F2544]">{copy.emptyTitle}</h3>
            <p className="mt-2 text-base text-slate-700">{copy.emptyDescription}</p>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0F2544] hover:bg-[#193863] text-white font-semibold text-base rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{copy.resetFilters}</span>
              </button>
              <WhatsAppButton
                language={language}
                copy={whatsappCopy}
                variant="compact"
                showNotice={false}
              />
            </div>
          </div>
        )}

        {/* Transparent requirements confirmation notice */}
        <p className="mt-7 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-md px-4 py-3 leading-relaxed">
          {copy.guidanceNotice}
        </p>
      </div>
    </section>
  );
}
