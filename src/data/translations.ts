import type { Language, LegalDocKey, ServiceCategory } from '../types';

export interface CategorySummaryCopy {
  title: string;
  description: string;
  actionLabel: string;
}

export interface SiteCopy {
  nav: {
    home: string;
    allServices: string;
    howItWorks: string;
    aboutUs: string;
    contact: string;
    menuLabel: string;
    closeMenuLabel: string;
    languageLabel: string;
  };
  whatsapp: {
    defaultButtonLabel: string;
    serviceButtonLabel: string;
    unconfiguredButtonLabel: string;
    unconfiguredNotice: string;
    configuredPrefix: string;
  };
  hero: {
    heading: string;
    supportingText: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchButton: string;
    clearSearch: string;
    shortcutsLabel: string;
    whatsappPrompt: string;
    locationLine: string;
    independentStatement: string;
  };
  categorySection: {
    sectionTitle: string;
    sectionSubtitle: string;
    serviceCountLabel: (count: number) => string;
    items: Record<Exclude<ServiceCategory, 'all'>, CategorySummaryCopy>;
  };
  services: {
    sectionTitle: string;
    sectionSubtitle: string;
    guidanceNotice: string;
    categories: Record<ServiceCategory, string>;
    showingCount: (count: number, total: number) => string;
    searchSummary: (query: string) => string;
    chargePrefix: string;
    contactForCharge: string;
    viewDetails: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
  };
  detailPage: {
    backToServices: string;
    allNamesLabel: string;
    verificationHeading: string;
    lastVerifiedLabel: string;
    officialSourcesHeading: string;
    verificationUnavailableFallback: string;
    whatIsHeading: string;
    whoCanApplyHeading: string;
    requiredDocumentsHeading: string;
    whereToObtainToggleShow: string;
    whereToObtainToggleHide: string;
    whereToObtainLabel: string;
    procedureHeading: string;
    statusTrackingHeading: string;
    processingTimeHeading: string;
    processingTimeUnavailableText: string;
    portalHeading: string;
    portalDescription: string;
    openOfficialPortal: string;
    govtFeeHeading: string;
    govtFeeCategoryDependentText: string;
    assistanceChargeHeading: string;
    assistanceChargeText: string;
    assistanceChargeDistinction: string;
    importantNotesHeading: string;
    notesToggleShow: string;
    notesToggleHide: string;
    physicalVisitNotice: string;
    independentDisclaimer: string;
    noUploadReminder: string;
    whatsappCardHeading: string;
    whatsappCardSubtext: string;
    noAppointmentNote: string;
  };
  howItWorks: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  whyChooseUs: {
    sectionTitle: string;
    sectionSubtitle: string;
    reasons: {
      title: string;
      description: string;
    }[];
    aboutTitle: string;
    aboutSummary: string;
    coverageLabel: string;
    howWeHelpLabel: string;
    howWeHelpValue: string;
    physicalNoteLabel: string;
    physicalNoteValue: string;
    independenceTitle: string;
    independenceText: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    whatsappHeading: string;
    coverageHeading: string;
    directEnquiryHeading: string;
    directEnquiryText: string;
    hoursHeading: string;
    notGovernmentBanner: string;
  };
  footer: {
    tagline: string;
    quickNavHeading: string;
    categoriesHeading: string;
    portalsHeading: string;
    contactHeading: string;
    legalHeading: string;
    gujaratAssistanceNote: string;
    whatsappNotConfigured: string;
    legalLinks: Record<LegalDocKey, string>;
    disclaimerBanner: string;
    copyright: string;
  };
  legalDocs: Record<
    LegalDocKey,
    {
      title: string;
      paragraphs: string[];
    }
  >;
  closeLabel: string;
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      allServices: 'All Services',
      howItWorks: 'How It Works',
      aboutUs: 'About Us',
      contact: 'Contact',
      menuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    whatsapp: {
      defaultButtonLabel: 'Message on WhatsApp',
      serviceButtonLabel: 'Request Assistance on WhatsApp',
      unconfiguredButtonLabel: 'WhatsApp Number Coming Soon',
      unconfiguredNotice:
        'Our official WhatsApp number is being finalized and will be enabled here shortly.',
      configuredPrefix: 'WhatsApp:',
    },
    hero: {
      heading: 'Digital Services Made Simple Across Gujarat',
      supportingText:
        'Get help with government applications, certificates, identity documents and online forms. Understand required documents and receive personal assistance through WhatsApp.',
      searchLabel: 'Search for a service',
      searchPlaceholder: 'Search by service name, Gujarati/Hindi name, or keyword...',
      searchButton: 'Search',
      clearSearch: 'Clear search',
      shortcutsLabel: 'Popular shortcuts:',
      whatsappPrompt:
        'Contact us directly for application assistance — no appointment required for initial enquiries.',
      locationLine: 'Serving applicants across Gujarat.',
      independentStatement:
        'Independent online application assistance. Not an official government website.',
    },
    categorySection: {
      sectionTitle: 'Browse by Service Category',
      sectionSubtitle:
        'Explore our core Gujarat online application assistance services by category.',
      serviceCountLabel: (count) => (count === 1 ? '1 service' : `${count} services`),
      items: {
        certificates: {
          title: 'Certificates',
          description:
            'Income, Caste (SC/ST/SEBC), Non-Creamy Layer, EWS, and Domicile certificates.',
          actionLabel: 'View Certificates',
        },
        'family-documents': {
          title: 'Family Documents',
          description:
            'Ration Card new applications, member addition/deletion, address updates, and corrections.',
          actionLabel: 'View Family Documents',
        },
        education: {
          title: 'Education',
          description:
            'National Scholarship Portal (NSP) and Digital Gujarat student scholarship applications.',
          actionLabel: 'View Education',
        },
        employment: {
          title: 'Employment',
          description:
            'OJAS, GSSSB, GPSC, and other official government recruitment online forms.',
          actionLabel: 'View Employment',
        },
      },
    },
    services: {
      sectionTitle: 'Core Services',
      sectionSubtitle:
        'Every card shows the English, Gujarati, and Hindi name. Select View Details to see required documents, application steps, official portal links, and WhatsApp assistance.',
      guidanceNotice:
        'We provide remote digital application assistance using digital documents only (no biometric scanner, printer, or physical service centre). Official rules and fees are set by the respective government department.',
      categories: {
        all: 'All Services',
        certificates: 'Certificates',
        'family-documents': 'Family Documents',
        education: 'Education',
        employment: 'Employment',
      },
      showingCount: (count, total) =>
        count === total
          ? `Showing all ${total} services`
          : `Showing ${count} of ${total} services`,
      searchSummary: (query) => `Search results for "${query}"`,
      chargePrefix: 'Independent Assistance Charge:',
      contactForCharge: 'Contact us for assistance charges.',
      viewDetails: 'View Details',
      emptyTitle: 'No matching service found',
      emptyDescription:
        'Try searching with a simpler word like Income, Caste, EWS, SEBC, Ration, Domicile, OJAS, GSSSB, GPSC, or Scholarship.',
      resetFilters: 'Show All Services',
    },
    detailPage: {
      backToServices: 'Back to All Services',
      allNamesLabel: 'Service names:',
      verificationHeading: 'Official Source Verification',
      lastVerifiedLabel: 'Last checked:',
      officialSourcesHeading: 'Official government sources referenced:',
      verificationUnavailableFallback:
        'Official requirements could not be independently verified. Please consult the relevant government department.',
      whatIsHeading: '1. What is this service?',
      whoCanApplyHeading: '2. Who can apply?',
      requiredDocumentsHeading: '3. Required documents & where to obtain them',
      whereToObtainToggleShow: 'Show where to obtain documents',
      whereToObtainToggleHide: 'Hide where to obtain guide',
      whereToObtainLabel: 'Where to obtain:',
      procedureHeading: '4. Application procedure',
      statusTrackingHeading: '5. Application status tracking',
      processingTimeHeading: 'Published Processing Time',
      processingTimeUnavailableText:
        'Official processing time could not be independently verified. Please consult the relevant government department or official portal.',
      portalHeading: 'Official Government Portal',
      portalDescription:
        'Citizens can always visit the official government portal directly to verify the latest rules or apply on their own.',
      openOfficialPortal: 'Visit Official Portal',
      govtFeeHeading: 'Government Application Fee',
      govtFeeCategoryDependentText:
        'Depends on the applicable application category and official government portal rules. Official fee details could not be independently verified; please consult the relevant government department.',
      assistanceChargeHeading: 'Independent Assistance Charge',
      assistanceChargeText: 'Contact us for assistance charges.',
      assistanceChargeDistinction:
        'Our private assistance charge is completely separate from any official government application fee payable on government portals.',
      importantNotesHeading: 'Important Notes & Disclaimer',
      notesToggleShow: 'Show important notes',
      notesToggleHide: 'Hide important notes',
      physicalVisitNotice:
        'Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre. We will inform customers about these requirements before accepting an assistance request.',
      independentDisclaimer:
        'Independent online application assistance. Not an official government website or authorized government service centre.',
      noUploadReminder:
        'Do not upload personal documents or make online payments on this website.',
      whatsappCardHeading: 'Get Form-Filling Assistance Through WhatsApp',
      whatsappCardSubtext:
        'Your WhatsApp message automatically includes this service name and your selected language.',
      noAppointmentNote: 'No appointment required for initial enquiries.',
    },
    howItWorks: {
      sectionTitle: 'How It Works',
      sectionSubtitle:
        'Simple Gujarat-wide remote digital assistance through WhatsApp—no appointment needed to ask your first question.',
      steps: [
        {
          number: '01',
          title: 'Choose Your Service',
          description:
            'Find the certificate, family document, scholarship, or government job form you need.',
        },
        {
          number: '02',
          title: 'Contact Us on WhatsApp',
          description:
            'Message us directly with no appointment required. We confirm the required details and share our private assistance charge.',
        },
      ],
    },
    whyChooseUs: {
      sectionTitle: 'Why Choose Digital Sahayak',
      sectionSubtitle:
        'Clear, honest remote application assistance for families, students, and job seekers across Gujarat.',
      reasons: [
        {
          title: 'Simple Gujarati and Hindi Explanations',
          description:
            'Every step is explained in plain everyday Gujarati, Hindi, or English without technical confusion.',
        },
        {
          title: 'Gujarat-Wide Remote Online Assistance',
          description:
            'Contact us directly through WhatsApp from anywhere in Gujarat using digital documents—no appointment required for initial enquiries.',
        },
        {
          title: 'Honest About Verification & Equipment Limits',
          description:
            'We do not operate a physical centre, printer, or biometric scanner. We inform you upfront whenever additional verification, biometric authentication, or a government centre visit is needed.',
        },
        {
          title: 'Separate Private Assistance Charges',
          description:
            'Contact us for assistance charges. Private assistance charges are always kept strictly separate from official government fees.',
        },
      ],
      aboutTitle: 'About Digital Sahayak',
      aboutSummary:
        'Digital Sahayak provides independent remote online application and form-filling assistance across Gujarat using digital documents and WhatsApp. We help ordinary residents understand official portals and prepare online forms clearly.',
      coverageLabel: 'Service Coverage',
      howWeHelpLabel: 'How We Assist',
      howWeHelpValue:
        'Remote digital form-filling assistance through WhatsApp (no physical centre, printer, or biometric hardware)',
      physicalNoteLabel: 'Additional Verification',
      physicalNoteValue:
        'Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre. We will inform customers about these requirements before accepting an assistance request.',
      independenceTitle: 'Independent Assistance Service',
      independenceText:
        'Independent online application assistance. Not an official government website, department, or authorized government service centre.',
    },
    contact: {
      sectionTitle: 'Contact Us Directly for Application Assistance',
      sectionSubtitle:
        'Reach out on WhatsApp from anywhere in Gujarat to confirm latest official requirements and assistance charges. No appointment required for initial enquiries.',
      whatsappHeading: 'WhatsApp Contact',
      coverageHeading: 'Gujarat-Wide Online Assistance',
      directEnquiryHeading: 'Direct Enquiries & Verification Notice',
      directEnquiryText:
        'No appointment is required for initial enquiries. Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre. We will inform customers about these requirements before accepting an assistance request.',
      hoursHeading: 'Working Hours',
      notGovernmentBanner:
        'Independent online application assistance. Not an official government website.',
    },
    footer: {
      tagline:
        'Independent remote online application and form-filling assistance serving applicants across Gujarat.',
      quickNavHeading: 'Quick Navigation',
      categoriesHeading: 'Service Categories',
      portalsHeading: 'Official Government Portals',
      contactHeading: 'Contact Information',
      legalHeading: 'Policies & Legal',
      gujaratAssistanceNote: 'Gujarat-wide remote digital assistance through WhatsApp',
      whatsappNotConfigured: 'WhatsApp: Coming soon (not yet configured)',
      legalLinks: {
        privacy: 'Privacy Policy',
        terms: 'Terms and Conditions',
        disclaimer: 'Independent Service Disclaimer',
      },
      disclaimerBanner:
        'Independent Service Provider Disclaimer: Digital Sahayak is an independent online application assistance provider serving applicants across Gujarat. This is NOT an official government website and is not affiliated with, endorsed by, or authorized by the Government of Gujarat or Government of India. Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre.',
      copyright: `© ${new Date().getFullYear()} Digital Sahayak. All rights reserved.`,
    },
    legalDocs: {
      privacy: {
        title: 'Privacy Policy',
        paragraphs: [
          'This website is an informational and customer enquiry website for Digital Sahayak, serving applicants across Gujarat.',
          'We do not require customer accounts, logins, online payments, or document uploads on this website. No personal documents or government IDs are stored here.',
          'When you contact us through WhatsApp, your messages are used solely to answer your enquiry and assist with your requested application.',
        ],
      },
      terms: {
        title: 'Terms and Conditions',
        paragraphs: [
          'Digital Sahayak provides independent remote online application and form-filling assistance to applicants across Gujarat using digital documents only.',
          'We do not possess a fingerprint scanner, iris scanner, biometric equipment, printer, or physical service centre. Workflows requiring biometric hardware, authorized operator access, or physical processing are not offered.',
          'Contact us for assistance charges. Our private assistance charge is always separate from any official government application fee.',
          'Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre. We will inform customers about these requirements before accepting an assistance request.',
        ],
      },
      disclaimer: {
        title: 'Independent Service Provider Disclaimer',
        paragraphs: [
          'Digital Sahayak is an independent private online application assistance provider. This is NOT an official government website, NOT a government department, and NOT an authorized government service centre.',
          'We do not represent any department of the Government of Gujarat or Government of India. Citizens are always free to apply directly on the official government portals linked on this website.',
          'Official government fees, eligibility rules, required documents, and verification steps are decided solely by the concerned government authorities and may change without notice.',
        ],
      },
    },
    closeLabel: 'Close',
  },

  gu: {
    nav: {
      home: 'હોમ',
      allServices: 'બધી સેવાઓ',
      howItWorks: 'કેવી રીતે કામ કરે છે',
      aboutUs: 'અમારા વિશે',
      contact: 'સંપર્ક',
      menuLabel: 'મેનુ ખોલો',
      closeMenuLabel: 'મેનુ બંધ કરો',
      languageLabel: 'ભાષા પસંદ કરો',
    },
    whatsapp: {
      defaultButtonLabel: 'WhatsApp પર મેસેજ કરો',
      serviceButtonLabel: 'WhatsApp પર અરજી સહાય મેળવો',
      unconfiguredButtonLabel: 'WhatsApp નંબર ટૂંકમાં શરૂ થશે',
      unconfiguredNotice:
        'અમારો સત્તાવાર WhatsApp નંબર ટૂંક સમયમાં અહીં સક્રિય કરવામાં આવશે.',
      configuredPrefix: 'WhatsApp:',
    },
    hero: {
      heading: 'સમગ્ર ગુજરાતમાં ડિજિટલ સેવાઓ હવે સરળ ભાષામાં',
      supportingText:
        'સરકારી અરજીઓ, દાખલા, ઓળખપત્રો અને ઓનલાઈન ફોર્મ માટે સરળ મદદ મેળવો. જરૂરી દસ્તાવેજો સમજો અને WhatsApp દ્વારા વ્યક્તિગત સહાય મેળવો.',
      searchLabel: 'સેવા શોધો',
      searchPlaceholder: 'સેવાનું નામ, ગુજરાતી/હિન્દી/અંગ્રેજી નામ અથવા શબ્દ લખો...',
      searchButton: 'શોધો',
      clearSearch: 'શોધ સાફ કરો',
      shortcutsLabel: 'લોકપ્રિય સેવાઓ:',
      whatsappPrompt:
        'અરજી સહાય માટે સીધો સંપર્ક કરો — પ્રારંભિક પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી.',
      locationLine: 'સમગ્ર ગુજરાતના અરજદારો માટે સેવા.',
      independentStatement:
        'સ્વતંત્ર ઓનલાઈન અરજી સહાય. આ સત્તાવાર સરકારી વેબસાઇટ નથી.',
    },
    categorySection: {
      sectionTitle: 'વિભાગ મુજબ સેવાઓ જુઓ',
      sectionSubtitle:
        'ગુજરાતભરમાં ઉપલબ્ધ અમારી મુખ્ય ઓનલાઈન અરજી સહાય સેવાઓ વિભાગ મુજબ જુઓ.',
      serviceCountLabel: (count) => (count === 1 ? '1 સેવા' : `${count} સેવાઓ`),
      items: {
        certificates: {
          title: 'દાખલા અને પ્રમાણપત્રો',
          description:
            'આવકનો દાખલો, જાતિનો દાખલો (SC/ST/SEBC), નોન-ક્રિમીલેયર, EWS અને ડોમિસાઇલ.',
          actionLabel: 'દાખલા જુઓ',
        },
        'family-documents': {
          title: 'કૌટુંબિક દસ્તાવેજો',
          description:
            'નવું રેશન કાર્ડ, નામ ઉમેરવા/કમી કરવા, સરનામું બદલવા અને સુધારાની ઓનલાઈન સેવાઓ.',
          actionLabel: 'કૌટુંબિક દસ્તાવેજો જુઓ',
        },
        education: {
          title: 'શિક્ષણ',
          description:
            'National Scholarship Portal (NSP) અને Digital Gujarat વિદ્યાર્થી શિષ્યવૃત્તિ અરજીઓ.',
          actionLabel: 'શિક્ષણ સેવાઓ જુઓ',
        },
        employment: {
          title: 'રોજગાર અને ભરતી',
          description:
            'OJAS, GSSSB, GPSC અને અન્ય સત્તાવાર સરકારી ભરતીના ઓનલાઈન અરજી ફોર્મ.',
          actionLabel: 'રોજગાર સેવાઓ જુઓ',
        },
      },
    },
    services: {
      sectionTitle: 'મુખ્ય સેવાઓ',
      sectionSubtitle:
        'દરેક કાર્ડમાં અંગ્રેજી, ગુજરાતી અને હિન્દી નામ આપેલ છે. જરૂરી દસ્તાવેજો, અરજી પ્રક્રિયા, સત્તાવાર પોર્ટલ લિંક અને WhatsApp સહાય જોવા માટે "વિગતો જુઓ" પર ક્લિક કરો.',
      guidanceNotice:
        'અમે માત્ર ડિજિટલ દસ્તાવેજો દ્વારા રિમોટ ઓનલાઈન અરજી સહાય આપીએ છીએ (અમારી પાસે બાયોમેટ્રિક સ્કેનર, પ્રિન્ટર કે ભૌતિક સેવા કેન્દ્ર નથી). સત્તાવાર નિયમો અને ફી સંબંધિત સરકારી વિભાગ દ્વારા નક્કી થાય છે.',
      categories: {
        all: 'બધી સેવાઓ',
        certificates: 'દાખલા અને પ્રમાણપત્રો',
        'family-documents': 'કૌટુંબિક દસ્તાવેજો',
        education: 'શિક્ષણ',
        employment: 'રોજગાર અને ભરતી',
      },
      showingCount: (count, total) =>
        count === total
          ? `કુલ ${total} સેવાઓ બતાવે છે`
          : `${total} માંથી ${count} સેવાઓ બતાવે છે`,
      searchSummary: (query) => `"${query}" માટેના પરિણામો`,
      chargePrefix: 'સ્વતંત્ર સહાય ચાર્જ:',
      contactForCharge: 'સહાય ચાર્જ માટે અમારો સંપર્ક કરો.',
      viewDetails: 'વિગતો જુઓ',
      emptyTitle: 'કોઈ મેળ ખાતી સેવા મળી નથી',
      emptyDescription:
        'આવક, જાતિ, EWS, SEBC, રેશન, ડોમિસાઇલ, OJAS, GSSSB, GPSC અથવા શિષ્યવૃત્તિ જેવા સરળ શબ્દોથી ફરી શોધો.',
      resetFilters: 'બધી સેવાઓ બતાવો',
    },
    detailPage: {
      backToServices: 'બધી સેવાઓ પર પાછા જાઓ',
      allNamesLabel: 'સેવાના નામો:',
      verificationHeading: 'સત્તાવાર સ્ત્રોત ચકાસણી',
      lastVerifiedLabel: 'છેલ્લી ચકાસણી:',
      officialSourcesHeading: 'સંદર્ભિત સત્તાવાર સરકારી સ્ત્રોતો:',
      verificationUnavailableFallback:
        'સત્તાવાર જરૂરિયાતોની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. કૃપા કરીને સંબંધિત સરકારી વિભાગનો સંપર્ક કરો.',
      whatIsHeading: '1. આ સેવા શું છે?',
      whoCanApplyHeading: '2. કોણ અરજી કરી શકે છે?',
      requiredDocumentsHeading: '3. જરૂરી દસ્તાવેજો અને તે ક્યાંથી મેળવવા',
      whereToObtainToggleShow: 'દસ્તાવેજો ક્યાંથી મળશે તે જુઓ',
      whereToObtainToggleHide: 'ક્યાંથી મળશે તે માહિતી છુપાવો',
      whereToObtainLabel: 'ક્યાંથી મળશે:',
      procedureHeading: '4. અરજી પ્રક્રિયા',
      statusTrackingHeading: '5. અરજીનું સ્ટેટસ કેવી રીતે તપાસવું',
      processingTimeHeading: 'પ્રકાશિત પ્રક્રિયા સમય',
      processingTimeUnavailableText:
        'સત્તાવાર પ્રક્રિયા સમયની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. કૃપા કરીને સંબંધિત સરકારી વિભાગ અથવા સત્તાવાર પોર્ટલ તપાસો.',
      portalHeading: 'સત્તાવાર સરકારી પોર્ટલ',
      portalDescription:
        'નાગરિકો હંમેશા વર્તમાન નિયમો ચકાસવા અથવા જાતે સીધી અરજી કરવા માટે સત્તાવાર સરકારી પોર્ટલની મુલાકાત લઈ શકે છે.',
      openOfficialPortal: 'સત્તાવાર પોર્ટલ ખોલો',
      govtFeeHeading: 'સરકારી અરજી ફી',
      govtFeeCategoryDependentText:
        'લાગુ પડતી અરજી કેટેગરી અને સત્તાવાર સરકારી પોર્ટલના નિયમો પર આધારિત છે. સત્તાવાર ફીની વિગતો સ્વતંત્ર રીતે ચકાસી શકાઈ નથી; કૃપા કરીને સંબંધિત સરકારી વિભાગનો સંપર્ક કરો.',
      assistanceChargeHeading: 'સ્વતંત્ર સહાય ચાર્જ',
      assistanceChargeText: 'સહાય ચાર્જ માટે અમારો સંપર્ક કરો.',
      assistanceChargeDistinction:
        'અમારો ખાનગી સહાય ચાર્જ સરકારી પોર્ટલ પર ચૂકવવાની કોઈપણ સત્તાવાર સરકારી અરજી ફીથી સંપૂર્ણપણે અલગ હોય છે.',
      importantNotesHeading: 'મહત્વની નોંધો અને અસ્વીકરણ',
      notesToggleShow: 'મહત્વની નોંધો જુઓ',
      notesToggleHide: 'મહત્વની નોંધો છુપાવો',
      physicalVisitNotice:
        'કેટલીક સરકારી અરજીઓમાં વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ (biometric authentication) અથવા અધિકૃત સરકારી કેન્દ્રની રૂબરૂ મુલાકાત જરૂરી બની શકે છે. સહાયની વિનંતી સ્વીકારતા પહેલાં અમે ગ્રાહકોને આ જરૂરિયાતોની જાણ કરીએ છીએ.',
      independentDisclaimer:
        'સ્વતંત્ર ઓનલાઈન અરજી સહાય. આ સત્તાવાર સરકારી વેબસાઇટ કે અધિકૃત સરકારી સેવા કેન્દ્ર નથી.',
      noUploadReminder:
        'આ વેબસાઇટ પર કોઈ અંગત દસ્તાવેજ અપલોડ કે ઓનલાઈન પેમેન્ટ કરશો નહીં.',
      whatsappCardHeading: 'WhatsApp દ્વારા ફોર્મ ભરવામાં સહાય મેળવો',
      whatsappCardSubtext:
        'તમારા WhatsApp મેસેજમાં આ સેવાનું નામ અને પસંદ કરેલી ભાષા આપમેળે ઉમેરાઈ જશે.',
      noAppointmentNote: 'પ્રારંભિક પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી.',
    },
    howItWorks: {
      sectionTitle: 'કેવી રીતે કામ કરે છે',
      sectionSubtitle:
        'સમગ્ર ગુજરાતમાં WhatsApp દ્વારા સરળ રિમોટ ડિજિટલ સહાય — પ્રથમ પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી.',
      steps: [
        {
          number: '01',
          title: 'તમારી સેવા પસંદ કરો',
          description:
            'તમને જોઈતો દાખલો, કૌટુંબિક દસ્તાવેજ, શિષ્યવૃત્તિ કે સરકારી નોકરીનું ફોર્મ શોધો.',
        },
        {
          number: '02',
          title: 'WhatsApp પર સંપર્ક કરો',
          description:
            'કોઈ એપોઇન્ટમેન્ટ વગર સીધો મેસેજ કરો. અમે જરૂરી વિગતોની ખાતરી કરીશું અને અમારો ખાનગી સહાય ચાર્જ જણાવીશું.',
        },
      ],
    },
    whyChooseUs: {
      sectionTitle: 'Digital Sahayak કેમ પસંદ કરવી',
      sectionSubtitle:
        'સમગ્ર ગુજરાતના પરિવારો, વિદ્યાર્થીઓ અને નોકરી ઈચ્છુક ઉમેદવારો માટે સરળ અને પ્રામાણિક સહાય.',
      reasons: [
        {
          title: 'સરળ ગુજરાતી અને હિન્દીમાં સમજૂતી',
          description:
            'કોઈ અઘરા ટેકનિકલ શબ્દો વગર દરેક પગલું રોજબરોજની ગુજરાતી, હિન્દી કે અંગ્રેજીમાં સમજાવવામાં આવે છે.',
        },
        {
          title: 'સમગ્ર ગુજરાતમાં રિમોટ ઓનલાઈન સહાય',
          description:
            'ડિજિટલ દસ્તાવેજો દ્વારા ગુજરાતમાં ગમે ત્યાંથી WhatsApp પર સીધો સંપર્ક કરો — પ્રારંભિક પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી.',
        },
        {
          title: 'ચકાસણી અને સાધનો અંગે સ્પષ્ટ માહિતી',
          description:
            'અમારી પાસે ભૌતિક કેન્દ્ર, પ્રિન્ટર કે બાયોમેટ્રિક સ્કેનર નથી. વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ કે સરકારી કેન્દ્રની મુલાકાત જરૂરી હોય તો અમે અગાઉથી જણાવીએ છીએ.',
        },
        {
          title: 'અલગ અને પારદર્શક ખાનગી સહાય ચાર્જ',
          description:
            'સહાય ચાર્જ માટે અમારો સંપર્ક કરો. ખાનગી સહાય ચાર્જ હંમેશા સત્તાવાર સરકારી ફીથી સંપૂર્ણપણે અલગ રાખવામાં આવે છે.',
        },
      ],
      aboutTitle: 'Digital Sahayak વિશે',
      aboutSummary:
        'Digital Sahayak સમગ્ર ગુજરાતના અરજદારોને ડિજિટલ દસ્તાવેજો અને WhatsApp દ્વારા સ્વતંત્ર રિમોટ ઓનલાઈન અરજી અને ફોર્મ ભરવામાં સહાય આપે છે.',
      coverageLabel: 'સેવા વિસ્તાર',
      howWeHelpLabel: 'અમે કેવી રીતે મદદ કરીએ છીએ',
      howWeHelpValue:
        'WhatsApp દ્વારા રિમોટ ડિજિટલ ફોર્મ સહાય (કોઈ ભૌતિક કેન્દ્ર, પ્રિન્ટર કે બાયોમેટ્રિક સાધન વગર)',
      physicalNoteLabel: 'વધારાની ચકાસણી નોંધ',
      physicalNoteValue:
        'કેટલીક સરકારી અરજીઓમાં વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ અથવા અધિકૃત સરકારી કેન્દ્રની રૂબરૂ મુલાકાત જરૂરી બની શકે છે. સહાયની વિનંતી સ્વીકારતા પહેલાં અમે ગ્રાહકોને આ જરૂરિયાતોની જાણ કરીએ છીએ.',
      independenceTitle: 'સ્વતંત્ર સહાય સેવા',
      independenceText:
        'સ્વતંત્ર ઓનલાઈન અરજી સહાય. આ સત્તાવાર સરકારી વેબસાઇટ, વિભાગ કે અધિકૃત સરકારી સેવા કેન્દ્ર નથી.',
    },
    contact: {
      sectionTitle: 'અરજી સહાય માટે સીધો સંપર્ક કરો',
      sectionSubtitle:
        'નવીનતમ સત્તાવાર જરૂરિયાતો અને સહાય ચાર્જ જાણવા ગુજરાતમાં ગમે ત્યાંથી WhatsApp પર સંપર્ક કરો. પ્રારંભિક પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી.',
      whatsappHeading: 'WhatsApp સંપર્ક',
      coverageHeading: 'સમગ્ર ગુજરાતમાં ઓનલાઈન સહાય',
      directEnquiryHeading: 'સીધી પૂછપરછ અને ચકાસણી નોંધ',
      directEnquiryText:
        'પ્રારંભિક પૂછપરછ માટે કોઈ એપોઇન્ટમેન્ટ જરૂરી નથી. કેટલીક સરકારી અરજીઓમાં વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ અથવા અધિકૃત સરકારી કેન્દ્રની રૂબરૂ મુલાકાત જરૂરી બની શકે છે. સહાયની વિનંતી સ્વીકારતા પહેલાં અમે ગ્રાહકોને આ જરૂરિયાતોની જાણ કરીએ છીએ.',
      hoursHeading: 'કામકાજનો સમય',
      notGovernmentBanner:
        'સ્વતંત્ર ઓનલાઈન અરજી સહાય. આ સત્તાવાર સરકારી વેબસાઇટ નથી.',
    },
    footer: {
      tagline:
        'સમગ્ર ગુજરાતના અરજદારો માટે સ્વતંત્ર રિમોટ ઓનલાઈન અરજી અને ફોર્મ સહાય સેવા.',
      quickNavHeading: 'ઝડપી નેવિગેશન',
      categoriesHeading: 'સેવા વિભાગો',
      portalsHeading: 'સત્તાવાર સરકારી પોર્ટલ',
      contactHeading: 'સંપર્ક માહિતી',
      legalHeading: 'નિયમો અને માહિતી',
      gujaratAssistanceNote: 'WhatsApp દ્વારા સમગ્ર ગુજરાતમાં રિમોટ ડિજિટલ સહાય',
      whatsappNotConfigured: 'WhatsApp: ટૂંક સમયમાં ઉપલબ્ધ થશે',
      legalLinks: {
        privacy: 'પ્રાઇવસી પોલિસી',
        terms: 'નિયમો અને શરતો',
        disclaimer: 'સ્વતંત્ર સેવા અસ્વીકરણ',
      },
      disclaimerBanner:
        'સ્વતંત્ર સેવા પ્રદાતા અસ્વીકરણ: Digital Sahayak સમગ્ર ગુજરાતના અરજદારો માટે એક સ્વતંત્ર ઓનલાઈન અરજી સહાય સેવા છે. આ કોઈ સત્તાવાર સરકારી વેબસાઇટ નથી અને ગુજરાત સરકાર કે ભારત સરકારના કોઈપણ વિભાગ સાથે જોડાયેલ કે અધિકૃત નથી. કેટલીક સરકારી અરજીઓમાં વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ અથવા અધિકૃત સરકારી કેન્દ્રની રૂબરૂ મુલાકાત જરૂરી બની શકે છે.',
      copyright: `© ${new Date().getFullYear()} Digital Sahayak. સર્વ હક્ક અબાધિત.`,
    },
    legalDocs: {
      privacy: {
        title: 'પ્રાઇવસી પોલિસી (Privacy Policy)',
        paragraphs: [
          'આ વેબસાઇટ સમગ્ર ગુજરાતના અરજદારો માટે Digital Sahayak ની માત્ર માહિતી અને પૂછપરછ માટેની વેબસાઇટ છે.',
          'આ વેબસાઇટ પર કોઈ ગ્રાહક એકાઉન્ટ, લોગિન, ઓનલાઈન પેમેન્ટ કે દસ્તાવેજ અપલોડ કરવાની સુવિધા નથી.',
          'જ્યારે તમે WhatsApp દ્વારા સંપર્ક કરો છો, ત્યારે તમારી વાતચીત માત્ર તમારી પૂછપરછનો જવાબ આપવા અને તમારી અરજીમાં સહાય કરવા માટે થાય છે.',
        ],
      },
      terms: {
        title: 'નિયમો અને શરતો (Terms and Conditions)',
        paragraphs: [
          'Digital Sahayak સમગ્ર ગુજરાતના અરજદારોને માત્ર ડિજિટલ દસ્તાવેજો દ્વારા સ્વતંત્ર રિમોટ ઓનલાઈન અરજી અને ફોર્મ ભરવામાં સહાય આપે છે.',
          'અમારી પાસે ફિંગરપ્રિન્ટ સ્કેનર, આઇરિસ સ્કેનર, બાયોમેટ્રિક સાધનો, પ્રિન્ટર કે ભૌતિક સેવા કેન્દ્ર નથી. બાયોમેટ્રિક સાધનો, અધિકૃત ઓપરેટર એક્સેસ કે ભૌતિક પ્રક્રિયા માંગતી સેવાઓ ઉપલબ્ધ નથી.',
          'સહાય ચાર્જ માટે અમારો સંપર્ક કરો. અમારો ખાનગી સહાય ચાર્જ હંમેશા કોઈપણ સત્તાવાર સરકારી અરજી ફીથી અલગ હોય છે.',
          'કેટલીક સરકારી અરજીઓમાં વધારાની ચકાસણી, બાયોમેટ્રિક ઓળખ અથવા અધિકૃત સરકારી કેન્દ્રની રૂબરૂ મુલાકાત જરૂરી બની શકે છે. સહાયની વિનંતી સ્વીકારતા પહેલાં અમે ગ્રાહકોને આ જરૂરિયાતોની જાણ કરીએ છીએ.',
        ],
      },
      disclaimer: {
        title: 'સ્વતંત્ર સેવા પ્રદાતા અસ્વીકરણ (Disclaimer)',
        paragraphs: [
          'Digital Sahayak એક સ્વતંત્ર ખાનગી ઓનલાઈન અરજી સહાય સેવા છે. આ કોઈ સત્તાવાર સરકારી વેબસાઇટ, સરકારી વિભાગ કે અધિકૃત સરકારી સેવા કેન્દ્ર નથી.',
          'અમે ગુજરાત સરકાર કે ભારત સરકારના કોઈપણ વિભાગનું પ્રતિનિધિત્વ કરતા નથી. નાગરિકો હંમેશા અહીં આપેલા સત્તાવાર સરકારી પોર્ટલ પર જાતે સીધી અરજી કરી શકે છે.',
          'સત્તાવાર સરકારી ફી, પાત્રતાના નિયમો, જરૂરી દસ્તાવેજો અને ચકાસણી પ્રક્રિયા સંબંધિત સરકારી વિભાગો દ્વારા નક્કી થાય છે અને સમય મુજબ બદલાઈ શકે છે.',
        ],
      },
    },
    closeLabel: 'બંધ કરો',
  },

  hi: {
    nav: {
      home: 'होम',
      allServices: 'सभी सेवाएँ',
      howItWorks: 'यह कैसे काम करता है',
      aboutUs: 'हमारे बारे में',
      contact: 'संपर्क',
      menuLabel: 'मेनू खोलें',
      closeMenuLabel: 'मेनू बंद करें',
      languageLabel: 'भाषा चुनें',
    },
    whatsapp: {
      defaultButtonLabel: 'WhatsApp पर संदेश भेजें',
      serviceButtonLabel: 'WhatsApp पर आवेदन सहायता पाएँ',
      unconfiguredButtonLabel: 'WhatsApp नंबर जल्द शुरू होगा',
      unconfiguredNotice:
        'हमारा आधिकारिक WhatsApp नंबर जल्द ही यहाँ सक्रिय किया जाएगा।',
      configuredPrefix: 'WhatsApp:',
    },
    hero: {
      heading: 'पूरे गुजरात में डिजिटल सेवाएँ अब आसान भाषा में',
      supportingText:
        'सरकारी आवेदन, प्रमाण पत्र, पहचान दस्तावेज़ और ऑनलाइन फॉर्म के लिए आसान मदद पाएँ। ज़रूरी दस्तावेज़ समझें और WhatsApp के ज़रिए व्यक्तिगत सहायता प्राप्त करें।',
      searchLabel: 'सेवा खोजें',
      searchPlaceholder: 'सेवा का नाम, हिंदी/गुजराती/अंग्रेज़ी नाम या शब्द लिखें...',
      searchButton: 'खोजें',
      clearSearch: 'खोज साफ़ करें',
      shortcutsLabel: 'लोकप्रिय सेवाएँ:',
      whatsappPrompt:
        'आवेदन सहायता के लिए सीधे संपर्क करें — शुरुआती पूछताछ के लिए किसी अपॉइंटमेंट की ज़रूरत नहीं है।',
      locationLine: 'पूरे गुजरात के आवेदकों के लिए सेवा।',
      independentStatement:
        'स्वतंत्र ऑनलाइन आवेदन सहायता। यह आधिकारिक सरकारी वेबसाइट नहीं है।',
    },
    categorySection: {
      sectionTitle: 'श्रेणी के अनुसार सेवाएँ देखें',
      sectionSubtitle:
        'पूरे गुजरात के लिए हमारी मुख्य ऑनलाइन आवेदन सहायता सेवाओं को श्रेणी के अनुसार देखें।',
      serviceCountLabel: (count) => (count === 1 ? '1 सेवा' : `${count} सेवाएँ`),
      items: {
        certificates: {
          title: 'प्रमाण पत्र',
          description:
            'आय, जाति (SC/ST/SEBC), नॉन-क्रीमी लेयर, EWS और डोमिसाइल प्रमाण पत्र।',
          actionLabel: 'प्रमाण पत्र देखें',
        },
        'family-documents': {
          title: 'पारिवारिक दस्तावेज़',
          description:
            'नया राशन कार्ड, नाम जोड़ना/हटाना, पता बदलना और सुधार के लिए ऑनलाइन सेवाएँ।',
          actionLabel: 'पारिवारिक दस्तावेज़ देखें',
        },
        education: {
          title: 'शिक्षा',
          description:
            'National Scholarship Portal (NSP) और Digital Gujarat विद्यार्थी छात्रवृत्ति आवेदन।',
          actionLabel: 'शिक्षा सेवाएँ देखें',
        },
        employment: {
          title: 'रोज़गार',
          description:
            'OJAS, GSSSB, GPSC और अन्य आधिकारिक सरकारी भर्ती के ऑनलाइन आवेदन फॉर्म।',
          actionLabel: 'रोज़गार सेवाएँ देखें',
        },
      },
    },
    services: {
      sectionTitle: 'मुख्य सेवाएँ',
      sectionSubtitle:
        'हर कार्ड में अंग्रेज़ी, गुजराती और हिंदी नाम दिए गए हैं। ज़रूरी दस्तावेज़, आवेदन प्रक्रिया, आधिकारिक पोर्टल लिंक और WhatsApp सहायता देखने के लिए "विवरण देखें" पर क्लिक करें।',
      guidanceNotice:
        'हम केवल डिजिटल दस्तावेज़ों के माध्यम से रिमोट ऑनलाइन आवेदन सहायता प्रदान करते हैं (हमारे पास बायोमेट्रिक स्कैनर, प्रिंटर या भौतिक सेवा केंद्र नहीं है)। आधिकारिक नियम और शुल्क संबंधित सरकारी विभाग द्वारा तय किए जाते हैं।',
      categories: {
        all: 'सभी सेवाएँ',
        certificates: 'प्रमाण पत्र',
        'family-documents': 'पारिवारिक दस्तावेज़',
        education: 'शिक्षा',
        employment: 'रोज़गार',
      },
      showingCount: (count, total) =>
        count === total
          ? `सभी ${total} सेवाएँ दिख रही हैं`
          : `${total} में से ${count} सेवाएँ दिख रही हैं`,
      searchSummary: (query) => `"${query}" के खोज परिणाम`,
      chargePrefix: 'स्वतंत्र सहायता शुल्क:',
      contactForCharge: 'सहायता शुल्क के लिए हमसे संपर्क करें।',
      viewDetails: 'विवरण देखें',
      emptyTitle: 'कोई मिलती-जुलती सेवा नहीं मिली',
      emptyDescription:
        'आय, जाति, EWS, SEBC, राशन, डोमिसाइल, OJAS, GSSSB, GPSC या छात्रवृत्ति जैसे आसान शब्दों से फिर खोजें।',
      resetFilters: 'सभी सेवाएँ दिखाएँ',
    },
    detailPage: {
      backToServices: 'सभी सेवाओं पर वापस जाएँ',
      allNamesLabel: 'सेवा के नाम:',
      verificationHeading: 'आधिकारिक स्रोत सत्यापन',
      lastVerifiedLabel: 'अंतिम जाँच:',
      officialSourcesHeading: 'संदर्भित आधिकारिक सरकारी स्रोत:',
      verificationUnavailableFallback:
        'आधिकारिक आवश्यकताओं की स्वतंत्र रूप से पुष्टि नहीं हो सकी। कृपया संबंधित सरकारी विभाग से परामर्श करें।',
      whatIsHeading: '1. यह सेवा क्या है?',
      whoCanApplyHeading: '2. कौन आवेदन कर सकता है?',
      requiredDocumentsHeading: '3. ज़रूरी दस्तावेज़ और वे कहाँ से मिलेंगे',
      whereToObtainToggleShow: 'दस्तावेज़ कहाँ से मिलेंगे, देखें',
      whereToObtainToggleHide: 'कहाँ से मिलेंगे, छिपाएँ',
      whereToObtainLabel: 'कहाँ से प्राप्त करें:',
      procedureHeading: '4. आवेदन प्रक्रिया',
      statusTrackingHeading: '5. आवेदन स्थिति की जाँच',
      processingTimeHeading: 'प्रकाशित प्रक्रिया समय',
      processingTimeUnavailableText:
        'आधिकारिक प्रक्रिया समय की स्वतंत्र रूप से पुष्टि नहीं हो सकी। कृपया संबंधित सरकारी विभाग या आधिकारिक पोर्टल देखें।',
      portalHeading: 'आधिकारिक सरकारी पोर्टल',
      portalDescription:
        'नागरिक हमेशा नवीनतम नियम देखने या स्वयं सीधे आवेदन करने के लिए आधिकारिक सरकारी पोर्टल पर जा सकते हैं।',
      openOfficialPortal: 'आधिकारिक पोर्टल खोलें',
      govtFeeHeading: 'सरकारी आवेदन शुल्क',
      govtFeeCategoryDependentText:
        'लागू आवेदन श्रेणी और आधिकारिक सरकारी पोर्टल नियमों पर निर्भर करता है। आधिकारिक शुल्क की स्वतंत्र रूप से पुष्टि नहीं हो सकी; कृपया संबंधित सरकारी विभाग से परामर्श करें।',
      assistanceChargeHeading: 'स्वतंत्र सहायता शुल्क',
      assistanceChargeText: 'सहायता शुल्क के लिए हमसे संपर्क करें।',
      assistanceChargeDistinction:
        'हमारा निजी सहायता शुल्क सरकारी पोर्टल पर देय किसी भी आधिकारिक सरकारी आवेदन शुल्क से पूरी तरह अलग है।',
      importantNotesHeading: 'महत्वपूर्ण नोट और अस्वीकरण',
      notesToggleShow: 'महत्वपूर्ण नोट देखें',
      notesToggleHide: 'महत्वपूर्ण नोट छिपाएँ',
      physicalVisitNotice:
        'कुछ सरकारी आवेदनों में अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण (biometric authentication) या किसी अधिकृत सरकारी केंद्र पर व्यक्तिगत रूप से जाने की आवश्यकता हो सकती है। सहायता अनुरोध स्वीकार करने से पहले हम ग्राहकों को इन आवश्यकताओं की जानकारी देते हैं।',
      independentDisclaimer:
        'स्वतंत्र ऑनलाइन आवेदन सहायता। यह आधिकारिक सरकारी वेबसाइट या अधिकृत सरकारी सेवा केंद्र नहीं है।',
      noUploadReminder:
        'इस वेबसाइट पर कोई व्यक्तिगत दस्तावेज़ अपलोड या ऑनलाइन भुगतान न करें।',
      whatsappCardHeading: 'WhatsApp के ज़रिए फॉर्म भरने में सहायता पाएँ',
      whatsappCardSubtext:
        'आपके WhatsApp संदेश में इस सेवा का नाम और आपकी चुनी हुई भाषा अपने आप शामिल हो जाएगी।',
      noAppointmentNote: 'शुरुआती पूछताछ के लिए किसी अपॉइंटमेंट की ज़रूरत नहीं है।',
    },
    howItWorks: {
      sectionTitle: 'यह कैसे काम करता है',
      sectionSubtitle:
        'पूरे गुजरात में WhatsApp के ज़रिए आसान रिमोट डिजिटल सहायता — शुरुआती पूछताछ के लिए कोई अपॉइंटमेंट ज़रूरी नहीं।',
      steps: [
        {
          number: '01',
          title: 'अपनी सेवा चुनें',
          description:
            'अपना ज़रूरी प्रमाण पत्र, पारिवारिक दस्तावेज़, छात्रवृत्ति या सरकारी नौकरी का फॉर्म खोजें।',
        },
        {
          number: '02',
          title: 'WhatsApp पर संपर्क करें',
          description:
            'बिना किसी अपॉइंटमेंट के सीधे संदेश भेजें। हम ज़रूरी विवरण की पुष्टि करेंगे और अपना निजी सहायता शुल्क बताएँगे।',
        },
      ],
    },
    whyChooseUs: {
      sectionTitle: 'Digital Sahayak क्यों चुनें',
      sectionSubtitle:
        'पूरे गुजरात के परिवारों, छात्रों और नौकरी की तैयारी करने वाले आवेदकों के लिए सरल और ईमानदार सहायता।',
      reasons: [
        {
          title: 'सरल गुजराती और हिंदी में समझाइश',
          description:
            'कठिन तकनीकी शब्दों के बिना हर चरण को रोज़मर्रा की गुजराती, हिंदी या अंग्रेज़ी में समझाया जाता है।',
        },
        {
          title: 'पूरे गुजरात में रिमोट ऑनलाइन सहायता',
          description:
            'डिजिटल दस्तावेज़ों के ज़रिए गुजरात में कहीं से भी WhatsApp पर सीधे संपर्क करें — शुरुआती पूछताछ के लिए कोई अपॉइंटमेंट ज़रूरी नहीं।',
        },
        {
          title: 'सत्यापन और उपकरण सीमाओं पर ईमानदारी',
          description:
            'हमारे पास भौतिक केंद्र, प्रिंटर या बायोमेट्रिक स्कैनर नहीं है। अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण या सरकारी केंद्र जाने की ज़रूरत होने पर हम पहले ही बताते हैं।',
        },
        {
          title: 'अलग और पारदर्शी निजी सहायता शुल्क',
          description:
            'सहायता शुल्क के लिए हमसे संपर्क करें। निजी सहायता शुल्क हमेशा आधिकारिक सरकारी शुल्क से पूरी तरह अलग होता है।',
        },
      ],
      aboutTitle: 'Digital Sahayak के बारे में',
      aboutSummary:
        'Digital Sahayak पूरे गुजरात के आवेदकों को डिजिटल दस्तावेज़ों और WhatsApp के माध्यम से स्वतंत्र रिमोट ऑनलाइन आवेदन और फॉर्म भरने की सहायता प्रदान करता है।',
      coverageLabel: 'सेवा क्षेत्र',
      howWeHelpLabel: 'हम कैसे सहायता करते हैं',
      howWeHelpValue:
        'WhatsApp के ज़रिए रिमोट डिजिटल फॉर्म सहायता (कोई भौतिक केंद्र, प्रिंटर या बायोमेट्रिक उपकरण नहीं)',
      physicalNoteLabel: 'अतिरिक्त सत्यापन सूचना',
      physicalNoteValue:
        'कुछ सरकारी आवेदनों में अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण या किसी अधिकृत सरकारी केंद्र पर व्यक्तिगत रूप से जाने की आवश्यकता हो सकती है। सहायता अनुरोध स्वीकार करने से पहले हम ग्राहकों को इन आवश्यकताओं की जानकारी देते हैं।',
      independenceTitle: 'स्वतंत्र सहायता सेवा',
      independenceText:
        'स्वतंत्र ऑनलाइन आवेदन सहायता। यह आधिकारिक सरकारी वेबसाइट, विभाग या अधिकृत सरकारी सेवा केंद्र नहीं है।',
    },
    contact: {
      sectionTitle: 'आवेदन सहायता के लिए सीधे संपर्क करें',
      sectionSubtitle:
        'नवीनतम आधिकारिक आवश्यकताओं और सहायता शुल्क की पुष्टि के लिए गुजरात में कहीं से भी WhatsApp पर संपर्क करें। शुरुआती पूछताछ के लिए कोई अपॉइंटमेंट ज़रूरी नहीं है।',
      whatsappHeading: 'WhatsApp संपर्क',
      coverageHeading: 'पूरे गुजरात में ऑनलाइन सहायता',
      directEnquiryHeading: 'सीधी पूछताछ और सत्यापन सूचना',
      directEnquiryText:
        'शुरुआती पूछताछ के लिए कोई अपॉइंटमेंट ज़रूरी नहीं है। कुछ सरकारी आवेदनों में अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण या किसी अधिकृत सरकारी केंद्र पर व्यक्तिगत रूप से जाने की आवश्यकता हो सकती है। सहायता अनुरोध स्वीकार करने से पहले हम ग्राहकों को इन आवश्यकताओं की जानकारी देते हैं।',
      hoursHeading: 'कार्य समय',
      notGovernmentBanner:
        'स्वतंत्र ऑनलाइन आवेदन सहायता। यह आधिकारिक सरकारी वेबसाइट नहीं है।',
    },
    footer: {
      tagline:
        'पूरे गुजरात के आवेदकों के लिए स्वतंत्र रिमोट ऑनलाइन आवेदन और फॉर्म भरने की सहायता सेवा।',
      quickNavHeading: 'त्वरित नेविगेशन',
      categoriesHeading: 'सेवा श्रेणियाँ',
      portalsHeading: 'आधिकारिक सरकारी पोर्टल',
      contactHeading: 'संपर्क जानकारी',
      legalHeading: 'नीतियाँ और कानूनी जानकारी',
      gujaratAssistanceNote: 'WhatsApp के ज़रिए पूरे गुजरात में रिमोट डिजिटल सहायता',
      whatsappNotConfigured: 'WhatsApp: जल्द उपलब्ध होगा',
      legalLinks: {
        privacy: 'गोपनीयता नीति',
        terms: 'नियम और शर्तें',
        disclaimer: 'स्वतंत्र सेवा अस्वीकरण',
      },
      disclaimerBanner:
        'स्वतंत्र सेवा प्रदाता अस्वीकरण: Digital Sahayak पूरे गुजरात के आवेदकों के लिए एक स्वतंत्र ऑनलाइन आवेदन सहायता सेवा है। यह आधिकारिक सरकारी वेबसाइट नहीं है और न ही गुजरात सरकार या भारत सरकार के किसी विभाग से संबद्ध या अधिकृत है। कुछ सरकारी आवेदनों में अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण या किसी अधिकृत सरकारी केंद्र पर व्यक्तिगत रूप से जाने की आवश्यकता हो सकती है।',
      copyright: `© ${new Date().getFullYear()} Digital Sahayak. सर्वाधिकार सुरक्षित।`,
    },
    legalDocs: {
      privacy: {
        title: 'गोपनीयता नीति (Privacy Policy)',
        paragraphs: [
          'यह वेबसाइट पूरे गुजरात के आवेदकों के लिए Digital Sahayak की केवल जानकारी और पूछताछ हेतु बनाई गई है।',
          'इस वेबसाइट पर कोई ग्राहक खाता, लॉगिन, ऑनलाइन भुगतान या दस्तावेज़ अपलोड की सुविधा नहीं है।',
          'जब आप WhatsApp पर संपर्क करते हैं, तो आपके संदेशों का उपयोग केवल आपकी पूछताछ का उत्तर देने और आपके आवेदन में सहायता करने के लिए किया जाता है।',
        ],
      },
      terms: {
        title: 'नियम और शर्तें (Terms and Conditions)',
        paragraphs: [
          'Digital Sahayak पूरे गुजरात के आवेदकों को केवल डिजिटल दस्तावेज़ों के माध्यम से स्वतंत्र रिमोट ऑनलाइन आवेदन और फॉर्म भरने की सहायता प्रदान करता है।',
          'हमारे पास फिंगरप्रिंट स्कैनर, आइरिस स्कैनर, बायोमेट्रिक उपकरण, प्रिंटर या भौतिक सेवा केंद्र नहीं है। बायोमेट्रिक हार्डवेयर, अधिकृत ऑपरेटर एक्सेस या भौतिक प्रक्रिया वाली सेवाएँ उपलब्ध नहीं हैं।',
          'सहायता शुल्क के लिए हमसे संपर्क करें। हमारा निजी सहायता शुल्क हमेशा किसी भी आधिकारिक सरकारी आवेदन शुल्क से अलग होता है।',
          'कुछ सरकारी आवेदनों में अतिरिक्त सत्यापन, बायोमेट्रिक प्रमाणीकरण या किसी अधिकृत सरकारी केंद्र पर व्यक्तिगत रूप से जाने की आवश्यकता हो सकती है। सहायता अनुरोध स्वीकार करने से पहले हम ग्राहकों को इन आवश्यकताओं की जानकारी देते हैं।',
        ],
      },
      disclaimer: {
        title: 'स्वतंत्र सेवा प्रदाता अस्वीकरण (Disclaimer)',
        paragraphs: [
          'Digital Sahayak एक स्वतंत्र निजी ऑनलाइन आवेदन सहायता सेवा है। यह कोई आधिकारिक सरकारी वेबसाइट, सरकारी विभाग या अधिकृत सरकारी सेवा केंद्र नहीं है।',
          'हम गुजरात सरकार या भारत सरकार के किसी विभाग का प्रतिनिधित्व नहीं करते। नागरिक हमेशा यहाँ दिए गए आधिकारिक सरकारी पोर्टल पर स्वयं सीधे आवेदन कर सकते हैं।',
          'आधिकारिक सरकारी शुल्क, पात्रता नियम, आवश्यक दस्तावेज़ और सत्यापन प्रक्रिया संबंधित सरकारी विभागों द्वारा तय की जाती है और बिना सूचना के बदल सकती है।',
        ],
      },
    },
    closeLabel: 'बंद करें',
  },
};
