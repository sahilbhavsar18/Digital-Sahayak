import type { VerificationStatus, WorkflowClassification } from '../types';

export interface SourceInspectionEntry {
  sourceName: string;
  sourceUrl: string;
  accessOutcome: 'inspected-directly' | 'official-search-citation' | 'unreachable-timeout';
  relevantInformationFound: string;
}

export interface ServiceVerificationRecord {
  serviceId: string;
  listedOnWebsite: boolean;
  officialServiceName: string;
  verificationStatus: VerificationStatus;
  workflowClassification: WorkflowClassification;
  unavailableSubWorkflows: string[];
  dateResearched: string;
  lastVerifiedDate: string;
  sources: SourceInspectionEntry[];
  unresolvedConditions: string[];
}

/**
 * Internal source-traceability audit log for all researched government services.
 * Every factual statement displayed on the public website must trace to an official
 * government source logged here. Never mark information as verified when an official
 * source was unreachable or did not publish the detail.
 */
export const VERIFICATION_RECORDS: ServiceVerificationRecord[] = [
  {
    serviceId: 'income-certificate',
    listedOnWebsite: true,
    officialServiceName: 'Income Certificate',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Physical form printing or offline Jan Seva Kendra / Mamlatdar counter submission (no printer or physical centre).',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Ahmedabad District Collectorate (NIC Gujarat) — Income Certificate',
        sourceUrl: 'https://ahmedabad.nic.in/service/income-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms official service name "Income Certificate", online application via Digital Gujarat CitizenService portal (https://www.digitalgujarat.gov.in/Citizen/CitizenService.aspx), issuing authority Mamlatdar Office / Jan Seva Kendra, and Digital Gujarat helpline 18002335500.',
      },
      {
        sourceName: 'Mehsana District Collectorate (NIC Gujarat) — Widow & Income Certificate Service Page',
        sourceUrl:
          'https://mahesana.nic.in/service/regarding-getting-a-widow-and-income-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms Mamlatdar / Taluka Development Officer authority, Digital Gujarat portal (https://www.digitalgujarat.gov.in/), Talati face-to-face verification/Panchnamu, residence proof (electricity/telephone/municipal tax bill), age proof, income proof, affidavit, and ration card copy.',
      },
      {
        sourceName: 'Digital Gujarat Portal & Gujarat Revenue Department',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct HTTP connection timed out during verification; live statewide online fee schedule, exact current validity duration, and OTP/biometric portal steps could not be independently inspected.',
      },
    ],
    unresolvedConditions: [
      'Current statewide online government application fee on Digital Gujarat could not be directly verified.',
      'Exact current processing timeline and validity period across all Gujarat districts could not be directly verified on digitalgujarat.gov.in.',
      'Whether live Digital Gujarat submission requires OTP-only login or additional e-KYC verification could not be directly inspected.',
    ],
  },
  {
    serviceId: 'caste-certificate',
    listedOnWebsite: true,
    officialServiceName: 'SC/ST Caste Certificate & SEBC Certificate',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Physical form printing, affidavit notarization, or in-person Mamlatdar/Jan Seva Kendra visits.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Morbi District Collectorate (NIC Gujarat) — Caste Certificate',
        sourceUrl: 'https://morbi.nic.in/service/caste-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Publishes official document categories: Resident Proof (Ration Card, Electricity Bill, Telephone Bill, Election Card, Passport, Bank/Post Office Passbook, Driving License, Govt/PSU Photo ID, Water Bill not older than 3 months); Identity Proof (Election Card, PAN Card, Passport, Driving License, Govt/PSU Photo ID, Educational Institution Photo ID); Caste Proof (School Leaving Certificate, family member Caste Certificate with Talati Pedhinamu or Ration Card); Relationship Proof (School Leaving Certificate, Affidavit, Father/Uncle/Aunt School Leaving Certificate). Links to Digital Gujarat portal.',
      },
      {
        sourceName: 'Surat & Ahmedabad District Collectorates (NIC Gujarat)',
        sourceUrl: 'https://surat.nic.in/service/caste-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms SC/ST Caste Certificate and SEBC Certificate are online services on Digital Gujarat (https://www.digitalgujarat.gov.in/), with helpdesk 18002335500 and Mamlatdar / Jan Seva Kendra processing.',
      },
      {
        sourceName: 'Digital Gujarat Portal',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; current online fee, statutory processing days, and live portal OTP workflow could not be directly inspected.',
      },
    ],
    unresolvedConditions: [
      'Current official government application fee on Digital Gujarat could not be independently verified.',
      'Published processing timeline and community-specific eligibility notifications could not be directly verified.',
    ],
  },
  {
    serviceId: 'ncl-certificate',
    listedOnWebsite: true,
    officialServiceName:
      'Non-Creamy Layer Certificate (For Gujarat Government & For Central Government)',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Physical form printing, offline affidavit preparation, or in-person Mamlatdar / Jan Seva Kendra submission.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Ahmedabad District Collectorate (NIC Gujarat) — NCL (Gujarat & Central)',
        sourceUrl:
          'https://ahmedabad.nic.in/service/non-creamy-layer-certificate-for-gujarat-government/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms separate official services for "Non-Creamy Layer Certificate For Gujarat Government" and "Non-Creamy Layer Certificate For Central Government" via Digital Gujarat (https://www.digitalgujarat.gov.in/Citizen/CitizenService.aspx), Mamlatdar Office / Jan Seva Kendra, helpline 18002335500.',
      },
      {
        sourceName: 'Surat District Collectorate (NIC Gujarat) — Caste & NCL Services',
        sourceUrl: 'https://surat.nic.in/service/caste-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms Non-Creamy Layer Certificate For Gujarat Government is available online through Digital Gujarat portal.',
      },
      {
        sourceName: 'Digital Gujarat Portal & Gujarat Revenue Department',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; current creamy-layer income limits, required document list, application fee, validity period, and processing time could not be independently verified.',
      },
    ],
    unresolvedConditions: [
      'Official creamy-layer income ceiling, validity period, exact document list, fee, and processing time could not be independently verified on digitalgujarat.gov.in.',
    ],
  },
  {
    serviceId: 'ews-certificate',
    listedOnWebsite: true,
    officialServiceName:
      'Unreserved Economically Weaker Section (For Job and Education Purpose)',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Physical form printing, notarized affidavit preparation, or physical Mamlatdar / Talati land/asset verification.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Ahmedabad District Collectorate (NIC Gujarat) — EWS Certificate',
        sourceUrl: 'https://ahmedabad.nic.in/service/unreserved-economically-weaker-section/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms official service name "Unreserved Economically Weaker Section (For Job and Education Purpose)", online application via Digital Gujarat (https://www.digitalgujarat.gov.in/Citizen/CitizenService.aspx), Mamlatdar Office / Jan Seva Kendra, helpline 18002335500.',
      },
      {
        sourceName: 'Digital Gujarat Portal & Gujarat Revenue Department',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; current income and asset eligibility limits, required documents, government fee, validity, and processing days could not be independently inspected.',
      },
    ],
    unresolvedConditions: [
      'Exact current income and property/land-holding limits, required document checklist, official fee, and processing timeline could not be independently verified.',
    ],
  },
  {
    serviceId: 'ration-card',
    listedOnWebsite: true,
    officialServiceName: 'Ration Card Services (New, Separate, Addition, Removal, Change, Transfer)',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Biometric Ration Card e-KYC / fingerprint or iris authentication at Fair Price Shops or authorized centres (Class C — business has no biometric scanner or authorized operator access).',
      'Physical document submission or printed application filing at Mamlatdar / Zonal Supply Office.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Mehsana District Collectorate (NIC Gujarat) — Getting a New Ration Card',
        sourceUrl: 'https://mahesana.nic.in/service/getting-a-new-ration-card/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms official category-wise new Ration Card fees (Antyodaya: Free, BPL: Rs. 5, APL-1: Rs. 10, APL-2: Rs. 20), 7-day disposal time limit, Taluka Mamlatdar Office & Digital Gujarat portal (https://www.digitalgujarat.gov.in), and required proofs (salary certificate if employed, Income Tax PAN if filing ITR, canceled ration card / name deletion certificate, proof of accommodation, gas connection receipt if applicable).',
      },
      {
        sourceName: 'Ahmedabad District Collectorate (NIC Gujarat) — Ration Card Services Directory',
        sourceUrl: 'https://ahmedabad.nic.in/services/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms online Ration Card services on Digital Gujarat (https://www.digitalgujarat.gov.in/Citizen/CitizenService.aspx): New Ration Card, Separate Ration Card, Duplicate Ration Card, Addition of Name, Removal of Name, Change in Ration Card, Transfer of Taluka/District, and Cancellation.',
      },
      {
        sourceName: 'Gujarat Food & Civil Supplies Department & Digital Gujarat',
        sourceUrl: 'https://dcs-dof.gujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; current statewide fee schedules for modification sub-services and latest biometric e-KYC circulars could not be directly inspected.',
      },
    ],
    unresolvedConditions: [
      'Current fees and exact document lists for modification sub-services (addition, removal, correction, transfer) on dcs-dof.gujarat.gov.in could not be independently verified.',
      'Latest biometric e-KYC directives from Food & Civil Supplies Department could not be directly inspected.',
    ],
  },
  {
    serviceId: 'domicile-certificate',
    listedOnWebsite: true,
    officialServiceName: 'Domicile Certificate',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Obtaining Talati Certificate, Panchnamu, Police Station NOC/Character Certificate, or physical submission at Mamlatdar / Jan Seva Kendra.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Morbi District Collectorate (NIC Gujarat) — Domicile Certificate',
        sourceUrl: 'https://morbi.nic.in/service/domicile-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Publishes official proof list: Panchnamu, Talati Certificate, Applicant Answer, Domicile by Birth (Birth Certificate), Proof of Parent’s Job/Business, Police Station No Objection Certificate, Character Certificate, Affidavit, Last 10 years residence proof, Identity Proof, Resident Proof. Links to Digital Gujarat portal and Taluka Mamlatdar / Jan Seva Kendra.',
      },
      {
        sourceName: 'Ahmedabad District Collectorate (NIC Gujarat) — Domicile Certificate',
        sourceUrl: 'https://ahmedabad.nic.in/service/domicile-certificate/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms online availability via Digital Gujarat (https://www.digitalgujarat.gov.in/Citizen/CitizenService.aspx) and Mamlatdar / Jan Seva Kendra authority, helpline 18002335500.',
      },
      {
        sourceName: 'Digital Gujarat Portal',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; official government fee, processing timeline, and exceptions to the 10-year residence rule could not be independently verified.',
      },
    ],
    unresolvedConditions: [
      'Official government application fee and processing timeline on Digital Gujarat could not be directly verified.',
      'District-specific exceptions for Police NOC or residency duration should be confirmed with the local Mamlatdar office.',
    ],
  },
  {
    serviceId: 'scholarship-applications',
    listedOnWebsite: true,
    officialServiceName:
      'National Scholarship Portal (NSP) & Digital Gujarat Scholarship Applications',
    verificationStatus: 'partially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Completing Aadhaar Face Authentication on behalf of the student (must be completed personally by the student/parent on an Android smartphone using the NSP OTR and AadhaarFaceRD apps).',
      'Printing signed application copies for physical submission to schools/colleges (no printer).',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'National Scholarship Portal (NSP) — Students Portal',
        sourceUrl: 'https://scholarships.gov.in/Students',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Directly confirms mandatory 14-digit One Time Registration (OTR) issued based on Aadhaar / Aadhaar EID for the entire academic career, login with OTR ID and password to fill and track Fresh and Renewal applications, and eligibility for one merit-based scheme and one or more welfare-based schemes subject to scheme criteria.',
      },
      {
        sourceName: 'National Scholarship Portal (NSP) — Official OTR & Face Authentication Guidelines',
        sourceUrl: 'https://scholarships.gov.in/',
        accessOutcome: 'official-search-citation',
        relevantInformationFound:
          'Confirms One Student–One OTR rule, Aadhaar Face Authentication via NSP OTR App and AadhaarFaceRD Android app to convert Reference Number into 14-digit OTR, and parent/legal guardian Aadhaar option for minor students without Aadhaar (up to 2 OTRs per parent).',
      },
      {
        sourceName: 'Digital Gujarat Scholarship Portal',
        sourceUrl: 'https://www.digitalgujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct connection timed out; Gujarat state scholarship scheme-specific eligibility, income limits, document checklists, and closing dates could not be independently verified.',
      },
    ],
    unresolvedConditions: [
      'Digital Gujarat state scholarship portal requirements, income thresholds, and scheme deadlines could not be directly accessed.',
      'Scheme-specific documents vary by Central or State scholarship scheme and must be verified per active scheme notification.',
    ],
  },
  {
    serviceId: 'govt-job-applications',
    listedOnWebsite: true,
    officialServiceName: 'Government Job Online Applications (OJAS, GSSSB, GPSC)',
    verificationStatus: 'verification-unavailable',
    workflowClassification: 'A',
    unavailableSubWorkflows: [
      'Printing hall tickets, application receipts, or offline Post Office fee challans (no printer).',
      'Any recruitment step requiring biometric attendance or in-person document verification.',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Vadodara District Collectorate (NIC Gujarat) — Citizen Services Directory',
        sourceUrl: 'https://vadodara.nic.in/services/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Confirms OJAS (Online Job Application System) as an official Gujarat government citizen service.',
      },
      {
        sourceName: 'OJAS Gujarat Portal',
        sourceUrl: 'https://ojas.gujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct HTTP connection timed out during verification; live OTR steps, photo/signature specifications, and current advertisements could not be independently inspected.',
      },
      {
        sourceName: 'GSSSB & GPSC Official Portals',
        sourceUrl: 'https://gsssb.gujarat.gov.in/',
        accessOutcome: 'unreachable-timeout',
        relevantInformationFound:
          'Direct HTTP connections to gsssb.gujarat.gov.in and gpsc.gujarat.gov.in timed out; current exam fee schedules, category exemptions, and age/qualification criteria could not be independently verified.',
      },
    ],
    unresolvedConditions: [
      'Live OJAS, GSSSB, and GPSC portals could not be directly accessed to verify current OTR rules, exam fee schedules, refund rules, and advertisement-specific document requirements.',
    ],
  },
  {
    serviceId: 'voter-id',
    listedOnWebsite: false,
    officialServiceName: 'Voter ID Services (ECI Form 6 & Form 8 / e-EPIC)',
    verificationStatus: 'officially-verified',
    workflowClassification: 'B',
    unavailableSubWorkflows: [
      'Physical PVC card printing or offline BLO paper form submission (no printer or physical centre).',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Election Commission of India — Voters’ Service Portal',
        sourceUrl: 'https://voters.eci.gov.in/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Official ECI portal confirmed reachable (HTTP 200) for Form 6, Form 8, application tracking, and digital e-EPIC download.',
      },
      {
        sourceName: 'Election Commission of India (eci.gov.in)',
        sourceUrl: 'https://www.eci.gov.in/',
        accessOutcome: 'official-search-citation',
        relevantInformationFound:
          'Confirms Form 6 (new registration for Indian citizens aged 18+ across four qualifying dates—Jan 1, Apr 1, Jul 1, Oct 1—ordinarily resident in the constituency; photo, age proof, address proof), Form 8 (shifting residence, correction of entries, replacement EPIC, PwD marking; existing EPIC number + proof), zero government application fee, e-EPIC download, and BLO/ERO verification.',
      },
    ],
    unresolvedConditions: [
      'Processing time varies by constituency Electoral Registration Officer (ERO) and Booth Level Officer (BLO) verification schedule.',
    ],
  },
  {
    serviceId: 'pan-card',
    listedOnWebsite: false,
    officialServiceName: 'PAN Card Services (Instant e-PAN, Protean & UTIITSL)',
    verificationStatus: 'officially-verified',
    workflowClassification: 'A',
    unavailableSubWorkflows: [
      'Physical-mode PAN applications requiring printed signed forms, pasted photos, and courier dispatch to Protean/UTIITSL (Class C — no printer or physical centre).',
      'Biometric e-KYC PAN workflows (Class C — no fingerprint or iris scanner).',
    ],
    dateResearched: '2026-12-06',
    lastVerifiedDate: '2026-12-06',
    sources: [
      {
        sourceName: 'Income Tax Department of India (e-Filing Portal)',
        sourceUrl: 'https://www.incometax.gov.in/iec/foportal/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Official portal confirmed reachable (HTTP 200). Official incometax.gov.in citations confirm Instant e-PAN is free, paperless, pre-login, for eligible adult individuals with Aadhaar linked to an active mobile number, using Aadhaar OTP e-KYC and DigiLocker Date of Birth verification.',
      },
      {
        sourceName: 'UTIITSL Official PAN Portal',
        sourceUrl: 'https://www.pan.utiitsl.com/PAN/newA.html',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Directly inspected (HTTP 200): confirms official Indian citizen PAN application forms (Form No. 93 & 94; Changes/Corrections CR-01 & CR-02). Official UTIITSL citations confirm fees for Indian addresses: Rs. 107 (Physical PAN + e-PAN) and Rs. 72 (e-PAN only), plus paperless Aadhaar e-KYC / e-Sign vs Physical Mode requiring printed signed documents by post/courier.',
      },
      {
        sourceName: 'Protean eGov Technologies Official PAN Portal',
        sourceUrl: 'https://tinpan.proteantech.in/',
        accessOutcome: 'inspected-directly',
        relevantInformationFound:
          'Directly inspected (HTTP 200): confirms authorized PAN application portal, Rs. 107 (Physical + e-PAN) Indian dispatch fee, paperless Aadhaar e-KYC/e-Sign option, and Physical Mode requiring couriered hard copies.',
      },
    ],
    unresolvedConditions: [
      'Only paperless Aadhaar OTP e-KYC / e-Sign and Instant e-PAN workflows are suitable for remote laptop-only assistance; minor/entity/non-Aadhaar physical-mode and biometric workflows are not supported.',
    ],
  },
];
