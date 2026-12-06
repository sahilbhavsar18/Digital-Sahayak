import { ArrowRight, Search, X } from 'lucide-react';
import type { FormEvent } from 'react';
import type { SiteCopy } from '../data/translations';
import type { Language, ServiceItem } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroProps {
  language: Language;
  copy: SiteCopy['hero'];
  whatsappCopy: SiteCopy['whatsapp'];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  shortcutServices: ServiceItem[];
  onOpenService: (service: ServiceItem) => void;
}

export function Hero({
  language,
  copy,
  whatsappCopy,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  shortcutServices,
  onOpenService,
}: HeroProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="home"
      className="bg-slate-50 border-b border-slate-200 py-10 sm:py-12 lg:py-14"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0F2544] leading-tight tracking-tight">
            {copy.heading}
          </h1>

          <p className="mt-3.5 text-base sm:text-lg text-slate-700 leading-relaxed">
            {copy.supportingText}
          </p>

          {/* Aligned Prominent Service Search Bar */}
          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label={copy.searchLabel}
            className="mt-6"
          >
            <label htmlFor="hero-service-search" className="sr-only">
              {copy.searchLabel}
            </label>
            <div className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 rounded-lg border-2 border-[#0F2544]/20 focus-within:border-[#0F2544] shadow-xs transition-colors">
              <div className="relative flex-1 flex items-center">
                <Search
                  className="w-5 h-5 text-slate-500 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-service-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full pl-11 pr-10 py-2.5 text-base text-slate-900 placeholder:text-slate-500 bg-transparent border-0 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label={copy.clearSearch}
                    className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#C8530E] hover:bg-[#AD460B] text-white font-semibold text-base rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.searchButton}
              </button>
            </div>
          </form>
        </div>

        {/* Four Popular Service Shortcuts */}
        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-700 text-center">
            {copy.shortcutsLabel}
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {shortcutServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onOpenService(service)}
                className="flex items-center justify-between gap-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#0F2544] rounded-md px-3.5 py-3 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-slate-100 text-[#0F2544] shrink-0">
                    <ServiceIcon icon={service.icon} className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#0F2544] leading-snug">
                    {service.title[language]}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#C8530E] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Visible WhatsApp Assistance CTA Strip */}
        <div className="mt-6 bg-white border border-slate-200 rounded-lg px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="text-left">
            <p className="text-base font-bold text-[#0F2544]">{copy.whatsappPrompt}</p>
            <div className="mt-1 flex flex-col xl:flex-row xl:items-center gap-x-2.5 gap-y-0.5 text-sm text-slate-600">
              <span className="font-medium text-slate-700">{copy.locationLine}</span>
              <span aria-hidden="true" className="hidden xl:inline text-slate-400">
                ·
              </span>
              <span>{copy.independentStatement}</span>
            </div>
          </div>

          <div className="shrink-0">
            <WhatsAppButton
              language={language}
              copy={whatsappCopy}
              variant="compact"
              showNotice={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
