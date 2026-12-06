import { Clock, Info, MapPin, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { SiteCopy } from '../data/translations';
import type { Language } from '../types';
import { isWhatsAppConfigured } from '../utils/serviceHelpers';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactSectionProps {
  language: Language;
  copy: SiteCopy['contact'];
  whatsappCopy: SiteCopy['whatsapp'];
}

export function ContactSection({ language, copy, whatsappCopy }: ContactSectionProps) {
  const hasWhatsApp = isWhatsAppConfigured(BUSINESS_CONFIG.whatsappNumber);
  const workingHours = BUSINESS_CONFIG.workingHours
    ? BUSINESS_CONFIG.workingHours[language]
    : null;

  return (
    <section id="contact" className="scroll-mt-24 bg-[#0F2544] text-white py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {copy.sectionTitle}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-200 leading-relaxed">
            {copy.sectionSubtitle}
          </p>
        </div>

        {/* WhatsApp Contact Block */}
        <div className="mt-7 bg-white/10 border border-white/15 rounded-lg p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-orange-300">{copy.whatsappHeading}</p>
            {hasWhatsApp && BUSINESS_CONFIG.whatsappDisplay ? (
              <p className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                {BUSINESS_CONFIG.whatsappDisplay}
              </p>
            ) : (
              <p className="mt-1 text-lg sm:text-xl font-bold text-white">
                {whatsappCopy.unconfiguredButtonLabel}
              </p>
            )}
          </div>

          <div className="shrink-0">
            <WhatsAppButton
              language={language}
              copy={whatsappCopy}
              variant="on-dark"
            />
          </div>
        </div>

        {/* Gujarat-Wide Coverage, Direct Enquiries, and Optional Working Hours */}
        <div
          className={`mt-6 grid grid-cols-1 gap-5 ${
            workingHours ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          <div className="border border-white/15 rounded-lg p-5">
            <div className="flex items-center gap-2.5 text-orange-300 font-semibold text-base">
              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3>{copy.coverageHeading}</h3>
            </div>
            <p className="mt-2 text-[15px] text-slate-200 leading-relaxed">
              {BUSINESS_CONFIG.serviceCoverage[language]}
            </p>
          </div>

          <div className="border border-white/15 rounded-lg p-5">
            <div className="flex items-center gap-2.5 text-orange-300 font-semibold text-base">
              <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3>{copy.directEnquiryHeading}</h3>
            </div>
            <p className="mt-2 text-[15px] text-slate-200 leading-relaxed">
              {copy.directEnquiryText}
            </p>
          </div>

          {workingHours && (
            <div className="border border-white/15 rounded-lg p-5">
              <div className="flex items-center gap-2.5 text-orange-300 font-semibold text-base">
                <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3>{copy.hoursHeading}</h3>
              </div>
              <p className="mt-2 text-[15px] text-slate-200 leading-relaxed">
                {workingHours}
              </p>
            </div>
          )}
        </div>

        {/* Clear Non-Government Website Statement */}
        <div className="mt-6 flex items-start gap-2.5 border border-white/20 bg-white/5 rounded-md px-4 py-3.5 text-sm sm:text-[15px] text-slate-100">
          <Info className="w-5 h-5 text-orange-300 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{copy.notGovernmentBanner}</p>
        </div>
      </div>
    </section>
  );
}
