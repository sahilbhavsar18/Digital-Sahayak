export type Language = 'en' | 'gu' | 'hi';

export interface LocalizedText {
  en: string;
  gu: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  gu: string[];
  hi: string[];
}

export type ServiceCategory =
  | 'all'
  | 'certificates'
  | 'family-documents'
  | 'education'
  | 'employment';

export type ServiceIconKey =
  | 'income'
  | 'caste'
  | 'ncl'
  | 'ews'
  | 'ration'
  | 'domicile'
  | 'scholarship'
  | 'jobs';

export type VerificationStatus =
  | 'officially-verified'
  | 'partially-verified'
  | 'verification-unavailable';

/**
 * Business operating suitability classification (laptop + internet + digital documents only;
 * no biometric scanner, iris scanner, printer, or physical service centre):
 * - A: Suitable for remote digital assistance.
 * - B: Suitable only when the applicant personally completes additional verification.
 * - C: Not suitable for current business (requires biometric hardware, authorized operator access, or physical processing).
 */
export type WorkflowClassification = 'A' | 'B' | 'C';

export interface DocumentGuidance {
  name: LocalizedText;
  whereToObtain: LocalizedText;
}

export interface OfficialPortalInfo {
  name: LocalizedText;
  url: string;
}

export interface OfficialSourceReference {
  sourceName: LocalizedText;
  url: string;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  icon: ServiceIconKey;
  title: LocalizedText;
  shortDescription: LocalizedText;
  whatIsThisService: LocalizedText;
  verificationStatus: VerificationStatus;
  /** Concise note explaining verified facts vs items requiring direct confirmation. */
  verificationSummary: LocalizedText;
  lastVerifiedDate: string;
  officialSources: OfficialSourceReference[];
  workflowClassification: WorkflowClassification;
  workflowGuidance: LocalizedText;
  /** Clearly lists any sub-workflows that are unavailable due to equipment/operator limits. */
  unavailableWorkflowNote: LocalizedText | null;
  /** Verified eligibility points if confirmed; null when eligibility could not be independently verified. */
  eligibilityPoints: LocalizedList | null;
  eligibilityOverview: LocalizedText;
  /** Official document list confirmed from official sources; null if unverified. */
  documentsList: DocumentGuidance[] | null;
  procedureSteps: LocalizedList;
  statusTracking: LocalizedText;
  officialPortal: OfficialPortalInfo;
  /** Official government application fee if verified; null means category-dependent / unverified. */
  verifiedGovernmentFee: LocalizedText | null;
  /** Official processing time only if published on an inspected official source; null otherwise. */
  verifiedProcessingTime: LocalizedText | null;
  mayRequirePhysicalVisit: boolean;
  importantNotes: LocalizedList;
  keywords: string[];
}

export type LegalDocKey = 'privacy' | 'terms' | 'disclaimer';
