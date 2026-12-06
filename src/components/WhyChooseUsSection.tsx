import { Building2, Check, Info, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { SiteCopy } from '../data/translations';
import type { Language } from '../types';

interface WhyChooseUsSectionProps {
  language: Language;
  copy: SiteCopy['whyChooseUs'];
}

export function WhyChooseUsSection({ language, copy }: WhyChooseUsSectionProps) {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Why Choose Us */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2544] tracking-tight">
              {copy.sectionTitle}
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-slate-700 leading-relaxed">
              {copy.sectionSubtitle}
            </p>

            <ul className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
              {copy.reasons.map((reason) => (
                <li key={reason.title} className="py-4 flex items-start gap-3.5">
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-orange-50 text-[#C8530E] border border-orange-200 shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2544] leading-snug">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-[15px] text-slate-700 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Approachable About Us & Independent Notice */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-[#0F2544]">{copy.aboutTitle}</h3>
              <p className="mt-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
                {copy.aboutSummary}
              </p>

              <dl className="mt-5 pt-4 border-t border-slate-200 space-y-3.5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#C8530E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-[#0F2544]">
                      {copy.coverageLabel}
                    </dt>
                    <dd className="text-[15px] text-slate-700">
                      {BUSINESS_CONFIG.serviceCoverage[language]}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-[#C8530E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-[#0F2544]">
                      {copy.howWeHelpLabel}
                    </dt>
                    <dd className="text-[15px] text-slate-700">{copy.howWeHelpValue}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2
                    className="w-5 h-5 text-[#C8530E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm font-semibold text-[#0F2544]">
                      {copy.physicalNoteLabel}
                    </dt>
                    <dd className="text-[15px] text-slate-700">{copy.physicalNoteValue}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="bg-orange-50/70 border border-orange-200 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#C8530E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-bold text-[#0F2544]">
                    {copy.independenceTitle}
                  </h3>
                  <p className="mt-1 text-[15px] text-slate-800 leading-relaxed">
                    {copy.independenceText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
