import { useEffect, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LegalModal } from './components/LegalModal';
import { ServiceCategoriesSection } from './components/ServiceCategoriesSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { SERVICES } from './data/services';
import { TRANSLATIONS } from './data/translations';
import type { Language, LegalDocKey, ServiceCategory, ServiceItem } from './types';
import { filterServices, findServiceById } from './utils/serviceHelpers';

const LANGUAGE_STORAGE_KEY = 'sahil_digital_lang';
const SHORTCUT_SERVICE_IDS = [
  'income-certificate',
  'caste-certificate',
  'ration-card',
  'scholarship-applications',
];

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'en';
}

function getServiceIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#service\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    getServiceIdFromHash
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  const copy = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write restrictions
    }
  }, [language]);

  useEffect(() => {
    const handleHashChange = () => {
      const hashServiceId = getServiceIdFromHash();
      setSelectedServiceId(hashServiceId);
      if (hashServiceId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeService = useMemo(
    () => findServiceById(SERVICES, selectedServiceId),
    [selectedServiceId]
  );

  const shortcutServices = useMemo(
    () =>
      SHORTCUT_SERVICE_IDS.map((id) => findServiceById(SERVICES, id)).filter(
        (s): s is ServiceItem => s !== null
      ),
    []
  );

  const filteredServices = useMemo(
    () => filterServices(SERVICES, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (selectedServiceId) {
      setSelectedServiceId(null);
      window.history.pushState(null, '', sectionId === 'home' ? '#home' : `#${sectionId}`);
      requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    } else {
      window.history.replaceState(null, '', `#${sectionId}`);
      scrollToSection(sectionId);
    }
  };

  const handleOpenService = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
    window.history.pushState(null, '', `#service/${service.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToServices = () => {
    setSelectedServiceId(null);
    window.history.pushState(null, '', '#services');
    requestAnimationFrame(() => {
      scrollToSection('services');
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() && selectedCategory !== 'all') {
      setSelectedCategory('all');
    }
  };

  const handleSearchSubmit = () => {
    scrollToSection('services');
  };

  const handleSelectCategoryAndScroll = (category: ServiceCategory) => {
    setSelectedCategory(category);
    if (selectedServiceId) {
      setSelectedServiceId(null);
      window.history.pushState(null, '', '#services');
      requestAnimationFrame(() => {
        scrollToSection('services');
      });
    } else {
      scrollToSection('services');
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onNavigateSection={handleNavigateSection}
        copy={copy.nav}
      />

      <main className="flex-1">
        {activeService ? (
          <ServiceDetailPage
            service={activeService}
            language={language}
            copy={copy.detailPage}
            whatsappCopy={copy.whatsapp}
            onBack={handleBackToServices}
          />
        ) : (
          <>
            <Hero
              language={language}
              copy={copy.hero}
              whatsappCopy={copy.whatsapp}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              onSearchSubmit={handleSearchSubmit}
              shortcutServices={shortcutServices}
              onOpenService={handleOpenService}
            />

            <ServiceCategoriesSection
              copy={copy.categorySection}
              services={SERVICES}
              activeCategory={selectedCategory}
              onSelectCategory={handleSelectCategoryAndScroll}
            />

            <ServicesSection
              language={language}
              copy={copy.services}
              whatsappCopy={copy.whatsapp}
              services={filteredServices}
              totalCount={SERVICES.length}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onCategoryChange={setSelectedCategory}
              onSelectService={handleOpenService}
              onResetFilters={handleResetFilters}
            />

            <HowItWorksSection copy={copy.howItWorks} />

            <WhyChooseUsSection language={language} copy={copy.whyChooseUs} />

            <ContactSection
              language={language}
              copy={copy.contact}
              whatsappCopy={copy.whatsapp}
            />
          </>
        )}
      </main>

      <Footer
        language={language}
        copy={copy.footer}
        navCopy={copy.nav}
        categoriesCopy={copy.services.categories}
        onNavigateSection={handleNavigateSection}
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenLegal={setActiveLegalDoc}
      />

      <LegalModal
        docKey={activeLegalDoc}
        docs={copy.legalDocs}
        closeLabel={copy.closeLabel}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
