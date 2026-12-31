import { JurisdictionId, RegulatoryTemplate, TemplateCategory } from '../../types/regulatory';
import { CHINA_TEMPLATES } from './china';
import { EU_TEMPLATES } from './eu';
import { GLOBAL_CORE_TEMPLATES } from './globalCore';
import { JAPAN_TEMPLATES } from './japan';
import { OTHER_MARKETS_TEMPLATES } from './otherMarkets';
import { TAIWAN_TEMPLATES } from './taiwan';
import { USA_TEMPLATES } from './usa';

export const ALL_TEMPLATES: RegulatoryTemplate[] = [
  ...TAIWAN_TEMPLATES,
  ...USA_TEMPLATES,
  ...EU_TEMPLATES,
  ...JAPAN_TEMPLATES,
  ...CHINA_TEMPLATES,
  ...OTHER_MARKETS_TEMPLATES,
  ...GLOBAL_CORE_TEMPLATES,
];

export const TEMPLATE_MAP: Record<string, RegulatoryTemplate> = ALL_TEMPLATES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, RegulatoryTemplate>
);

export const CATEGORY_META: Record<
  TemplateCategory,
  { label: string; shortLabel: string; color: string; bg: string }
> = {
  qms: {
    label: 'QMS 品質系統與增補',
    shortLabel: 'QMS 品質系統',
    color: '#0F766E',
    bg: '#F0FDFA',
  },
  techfile: {
    label: '技術文件 / STED / GSPR',
    shortLabel: '技術文件',
    color: '#1D4ED8',
    bg: '#EFF6FF',
  },
  risk_usability: {
    label: '風險管理與可用性',
    shortLabel: '風險與可用性',
    color: '#B45309',
    bg: '#FFFBEB',
  },
  software_ai: {
    label: '軟體 SaMD / AI / 資安',
    shortLabel: '軟體 AI 資安',
    color: '#6D28D9',
    bg: '#F5F3FF',
  },
  clinical_pms: {
    label: '臨床評估與上市後監控',
    shortLabel: '臨床與 PMS',
    color: '#BE123C',
    bg: '#FFF1F2',
  },
  rep_audit: {
    label: '當地代表 / 登錄 / 稽核',
    shortLabel: '代表與稽核',
    color: '#334155',
    bg: '#F1F5F9',
  },
};

export function getTemplatesByJurisdiction(jurisdiction: JurisdictionId): RegulatoryTemplate[] {
  return ALL_TEMPLATES.filter((t) => t.jurisdiction === jurisdiction);
}

export function getTemplatesByIds(ids: string[]): RegulatoryTemplate[] {
  return ids.map((id) => TEMPLATE_MAP[id]).filter((t): t is RegulatoryTemplate => Boolean(t));
}
