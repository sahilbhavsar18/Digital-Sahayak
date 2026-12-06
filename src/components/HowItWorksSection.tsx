import type { SiteCopy } from '../data/translations';

interface HowItWorksSectionProps {
  copy: SiteCopy['howItWorks'];
}

export function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-slate-50 border-y border-slate-200 py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2544] tracking-tight">
            {copy.sectionTitle}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed">
            {copy.sectionSubtitle}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {copy.steps.map((step) => (
            <li
              key={step.number}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col"
            >
              <span className="text-2xl font-bold text-[#C8530E] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#0F2544] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] text-slate-700 leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
