export type JurisdictionId =
  | 'TW'
  | 'US'
  | 'EU'
  | 'JP'
  | 'CN'
  | 'CA'
  | 'UK'
  | 'AU'
  | 'GLOBAL';

export type TemplateCategory =
  | 'qms'
  | 'techfile'
  | 'risk_usability'
  | 'software_ai'
  | 'clinical_pms'
  | 'rep_audit';

export type DeviceType = 'hardware' | 'active' | 'samd' | 'ai_ml' | 'ivd';

export type BaselineFramework = 'NONE' | 'ISO13485' | 'EU_MDR' | 'US_FDA' | 'TW_TFDA';

export interface JurisdictionInfo {
  id: JurisdictionId;
  nameZh: string;
  nameEn: string;
  shortName: string;
  flag: string;
  authority: string;
  authorityFull: string;
  qmsBasis: string;
  classification: string;
  dossierFormat: string;
  localRep: string;
  vigilanceTimeline: string;
  samdGuideline: string;
  reviewPathway: string;
  typicalTimeline: string;
  accentColor: string;
  bgTint: string;
  keyHighlights: string[];
  gapNotesFromIso13485: string[];
}

export interface RegulatoryTemplate {
  id: string;
  titleZh: string;
  titleEn: string;
  jurisdiction: JurisdictionId;
  applicableJurisdictions: JurisdictionId[];
  category: TemplateCategory;
  deviceTypes: DeviceType[];
  deviceClasses: string[];
  standards: string[];
  statutoryCitations: string[];
  version: string;
  reviewCycle: string;
  ownerRoles: string;
  summary: string;
  auditTips: string[];
  relatedTemplateIds: string[];
  content: string;
}

export interface CompanyProfile {
  companyName: string;
  productName: string;
  modelNumber: string;
  deviceClass: string;
  author: string;
  approver: string;
  localRep: string;
  effectiveDate: string;
}

export interface GapAnalysisRule {
  baseline: BaselineFramework;
  target: Exclude<JurisdictionId, 'GLOBAL'>;
  effortLevel: '低' | '中' | '高';
  estimatedWeeks: string;
  summary: string;
  deltaPoints: string[];
  recommendedTemplateIds: string[];
}

export interface RegulatoryResource {
  id: string;
  group: 'openregulatory' | 'official_db' | 'standards';
  name: string;
  badge: string;
  url: string;
  jurisdictionLabel: string;
  description: string;
  useCase: string;
  caveat?: string;
}

export type ActiveTab = 'library' | 'compare' | 'wizard' | 'resources';
