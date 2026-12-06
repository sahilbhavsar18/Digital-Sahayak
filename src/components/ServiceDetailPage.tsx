import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Info,
  SearchCheck,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import type { SiteCopy } from '../data/translations';
import type { Language, ServiceItem } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppButton } from './WhatsAppButton';

interface ServiceDetailPageProps {
  service: ServiceItem;
  language: Language;
  copy: SiteCopy['detailPage'];
  whatsappCopy: SiteCopy['whatsapp'];
  onBack: () => void;
}

export function ServiceDetailPage({
  service,
  language,
  copy,
  whatsappCopy,
  onBack,
}: ServiceDetailPageProps) {
  const [showWhereToObtain, setShowWhereToObtain] = useState(true);
  const [showImportantNotes, setShowImportantNotes] = useState(true);
  const [showOfficialSources, setShowOfficialSources] = useState(false);

  return (
    <article className="bg-slate-50 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm sm:text-[15px] font-semibold text-[#0F2544] bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.backToServices}</span>
        </button>

        {/* Service Title Header showing English, Gujarati, Hindi names + Clean Verification & Security Notices */}
        <header className="mt-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-slate-100 text-[#0F2544] flex items-center justify-center shrink-0 mt-0.5">
              <ServiceIcon icon={service.icon} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2544] tracking-tight leading-snug">
                {service.title[language]}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                <span className="font-medium text-slate-700">{copy.allNamesLabel} </span>
                <span>{service.title.en}</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span lang="gu">{service.title.gu}</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span lang="hi">{service.title.hi}</span>
              </p>

              {/* Clean official source reference line */}
              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
                <span className="tabular-nums">
                  {copy.lastVerifiedLabel} {service.lastVerifiedDate}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setShowOfficialSources((prev) => !prev)}
                  aria-expanded={showOfficialSources}
                  className="inline-flex items-center gap-1 font-semibold text-[#0F2544] hover:text-[#C8530E] underline underline-offset-4 cursor-pointer"
                >
                  <span>{copy.verificationHeading}</span>
                  {showOfficialSources ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Official Source Verification Details */}
          {showOfficialSources && (
            <div className="mt-4 bg-slate-50 border border-slate-200 rounded-md p-4 text-sm text-slate-700 space-y-2.5">
              <p className="leading-relaxed">{service.verificationSummary[language]}</p>
              <div>
                <p className="font-semibold text-[#0F2544]">
                  {copy.officialSourcesHeading}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {service.officialSources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#0F2544] hover:text-[#C8530E] underline underline-offset-2"
                      >
                        <span>{src.sourceName[language]}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Physical Verification Notice */}
          <div className="mt-5 bg-orange-50/70 border border-orange-200 rounded-md px-4 py-3.5 text-sm text-slate-800 leading-relaxed">
            <p className="flex items-start gap-2.5">
              <Building2
                className="w-4 h-4 text-[#C8530E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{copy.physicalVisitNotice}</span>
            </p>
          </div>
        </header>

        {/* Main Content + Summary Sidebar */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Detailed Guides */}
          <div className="lg:col-span-8 space-y-6">

            {/* 1. What is this service? */}
            <section className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F2544]">
                {copy.whatIsHeading}
              </h2>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                {service.whatIsThisService[language]}
              </p>
            </section>

            {/* 2. Who can apply? */}
            <section className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F2544]">
                {copy.whoCanApplyHeading}
              </h2>

              {service.eligibilityPoints ? (
                <ul className="mt-3.5 space-y-2.5 text-base text-slate-700">
                  {service.eligibilityPoints[language].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#0F2544] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-base text-slate-700 leading-relaxed">
                  {service.eligibilityOverview[language]}
                </p>
              )}
            </section>

            {/* 3. Required Documents & Collapsible Where-to-Obtain Explanation */}
            <section className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F2544]">
                  {copy.requiredDocumentsHeading}
                </h2>
                {service.documentsList && (
                  <button
                    type="button"
                    onClick={() => setShowWhereToObtain((prev) => !prev)}
                    aria-expanded={showWhereToObtain}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8530E] hover:text-[#AD460B] self-start sm:self-auto whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {showWhereToObtain
                        ? copy.whereToObtainToggleHide
                        : copy.whereToObtainToggleShow}
                    </span>
                    {showWhereToObtain ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>

              {service.documentsList ? (
                <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                  {service.documentsList.map((doc) => (
                    <li key={doc.name.en} className="py-4 first:pt-4 last:pb-0">
                      <div className="flex items-start gap-2.5">
                        <FileText
                          className="w-5 h-5 text-[#0F2544] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-base font-semibold text-slate-900 leading-snug">
                            {doc.name[language]}
                          </p>
                          {showWhereToObtain && (
                            <p className="mt-1.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                              <span className="font-semibold text-[#0F2544]">
                                {copy.whereToObtainLabel}{' '}
                              </span>
                              {doc.whereToObtain[language]}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3.5 flex items-start gap-2.5 text-[15px] text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-4 py-3 leading-relaxed">
                  <Info
                    className="w-4 h-4 text-[#C8530E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{copy.verificationUnavailableFallback}</span>
                </p>
              )}
            </section>

            {/* 4. Application Procedure */}
            <section className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F2544]">
                {copy.procedureHeading}
              </h2>
              <ol className="mt-4 space-y-3 text-base text-slate-700">
                {service.procedureSteps[language].map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#0F2544] text-white text-sm font-bold shrink-0 mt-0.5 tabular-nums">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Application Status Tracking & Published Processing Time */}
            <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <div className="flex items-start gap-2.5">
                <SearchCheck
                  className="w-5 h-5 text-[#0F2544] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#0F2544]">
                    {copy.statusTrackingHeading}
                  </h2>
                  <p className="mt-2 text-base text-slate-700 leading-relaxed">
                    {service.statusTracking[language]}
                  </p>
                </div>
              </div>

              {service.verifiedProcessingTime && (
                <div className="pt-4 border-t border-slate-200 flex items-start gap-2.5">
                  <Clock
                    className="w-5 h-5 text-[#C8530E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#0F2544]">
                      {copy.processingTimeHeading}
                    </h3>
                    <p className="mt-1 text-[15px] text-slate-700 leading-relaxed">
                      {service.verifiedProcessingTime[language]}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* 6. Collapsible Important Notes & Disclaimer */}
            <section className="bg-white border border-slate-200 rounded-lg p-6">
              <button
                type="button"
                onClick={() => setShowImportantNotes((prev) => !prev)}
                aria-expanded={showImportantNotes}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-lg font-bold text-[#0F2544]">
                  <ShieldAlert
                    className="w-5 h-5 text-[#C8530E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.importantNotesHeading}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 whitespace-nowrap">
                  <span>
                    {showImportantNotes ? copy.notesToggleHide : copy.notesToggleShow}
                  </span>
                  {showImportantNotes ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              {showImportantNotes && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    {service.importantNotes[language].map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                  <p className="font-medium text-slate-900">{copy.noUploadReminder}</p>
                  <p className="text-slate-600">{copy.independentDisclaimer}</p>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Fees, Official Portal, and WhatsApp Action */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Independent Assistance Charge */}
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-base font-bold text-[#0F2544]">
                {copy.assistanceChargeHeading}
              </h2>
              <p className="mt-2 text-lg font-bold text-[#0F2544] leading-snug">
                {copy.assistanceChargeText}
              </p>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {copy.assistanceChargeDistinction}
              </p>
            </div>

            {/* Government Application Fee (strictly separate from private assistance charge) */}
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-base font-bold text-[#0F2544]">
                {copy.govtFeeHeading}
              </h2>
              {service.verifiedGovernmentFee ? (
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                  {service.verifiedGovernmentFee[language]}
                </p>
              ) : (
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {copy.govtFeeCategoryDependentText}
                </p>
              )}
            </div>

            {/* Official Government Portal Link */}
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h2 className="text-base font-bold text-[#0F2544]">
                {copy.portalHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {copy.portalDescription}
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-900">
                {service.officialPortal.name[language]}
              </p>
              <a
                href={service.officialPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2544] bg-slate-50 hover:bg-[#0F2544] hover:text-white border border-slate-300 hover:border-[#0F2544] rounded-md transition-colors whitespace-nowrap"
              >
                <span>{copy.openOfficialPortal}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* WhatsApp Assistance CTA */}
            <div className="bg-[#0F2544] text-white border border-[#0F2544] rounded-lg p-6">
              <h2 className="text-lg font-bold text-white">
                {copy.whatsappCardHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                {copy.whatsappCardSubtext}
              </p>
              <p className="mt-2 text-xs text-orange-200 leading-relaxed">
                {copy.noAppointmentNote}
              </p>
              <div className="mt-4">
                <WhatsAppButton
                  language={language}
                  copy={whatsappCopy}
                  service={service}
                  variant="on-dark"
                  fullWidth
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
