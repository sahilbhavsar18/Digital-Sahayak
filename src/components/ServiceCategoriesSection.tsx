import { ArrowRight, Briefcase, FileCheck2, GraduationCap, Users } from 'lucide-react';
import type { SiteCopy } from '../data/translations';
import type { ServiceCategory, ServiceItem } from '../types';

interface ServiceCategoriesSectionProps {
  copy: SiteCopy['categorySection'];
  services: ServiceItem[];
  activeCategory: ServiceCategory;
  onSelectCategory: (category: Exclude<ServiceCategory, 'all'>) => void;
}

const CATEGORIES: Exclude<ServiceCategory, 'all'>[] = [
  'certificates',
  'family-documents',
  'education',
  'employment',
];

function CategoryIcon({ category }: { category: Exclude<ServiceCategory, 'all'> }) {
  switch (category) {
    case 'certificates':
      return <FileCheck2 className="w-5 h-5" aria-hidden="true" />;
    case 'family-documents':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'education':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
    case 'employment':
      return <Briefcase className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServiceCategoriesSection({
  copy,
  services,
  activeCategory,
  onSelectCategory,
}: ServiceCategoriesSectionProps) {
  return (
    <section
      aria-labelledby="service-categories-heading"
      className="bg-white border-b border-slate-200 py-10 sm:py-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="service-categories-heading"
            className="text-xl sm:text-2xl font-bold text-[#0F2544] tracking-tight"
          >
            {copy.sectionTitle}
          </h2>
          <p className="mt-2 text-base text-slate-700 leading-relaxed">
            {copy.sectionSubtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => {
            const item = copy.items[category];
            const count = services.filter((s) => s.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`text-left flex flex-col justify-between p-5 rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-50 border-[#0F2544]'
                    : 'bg-white border-slate-200 hover:border-[#0F2544]/60 hover:bg-slate-50/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-100 text-[#0F2544]">
                      <CategoryIcon category={category} />
                    </span>
                    <span className="text-sm font-medium text-slate-600 tabular-nums">
                      {copy.serviceCountLabel(count)}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold text-[#0F2544]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8530E]">
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
