import { Archive, ArrowRight, CheckCircle2, Eye } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BASELINE_OPTIONS, getGapRule, JURISDICTIONS, JURISDICTION_MAP } from '../data/jurisdictions';
import { getTemplatesByIds } from '../data/templates';
import { BaselineFramework, CompanyProfile, JurisdictionId, RegulatoryTemplate } from '../types/regulatory';
import { downloadTemplatesZip } from '../utils/templateEngine';

interface CompareViewProps {
  profile: CompanyProfile;
  onSelectTemplate: (template: RegulatoryTemplate) => void;
  onNotify: (msg: string) => void;
}

const COUNTRY_LIST = JURISDICTIONS.filter(
  (j): j is typeof j & { id: Exclude<JurisdictionId, 'GLOBAL'> } => j.id !== 'GLOBAL'
);

const COMPARE_ROWS: { label: string; key: keyof (typeof COUNTRY_LIST)[number] }[] = [
  { label: '主管機關', key: 'authorityFull' },
  { label: 'QMS 法規依據', key: 'qmsBasis' },
  { label: '產品風險分級', key: 'classification' },
  { label: '技術文件格式', key: 'dossierFormat' },
  { label: '當地代表要求', key: 'localRep' },
  { label: '不良事件通報時限', key: 'vigilanceTimeline' },
  { label: 'SaMD / AI 規範重點', key: 'samdGuideline' },
  { label: '審查途徑與時程', key: 'typicalTimeline' },
];

export function CompareView({ profile, onSelectTemplate, onNotify }: CompareViewProps) {
  const [selectedIds, setSelectedIds] = useState<Exclude<JurisdictionId, 'GLOBAL'>[]>([
    'TW',
    'US',
    'EU',
    'JP',
    'CN',
  ]);
  const [baseline, setBaseline] = useState<BaselineFramework>('EU_MDR');
  const [target, setTarget] = useState<Exclude<JurisdictionId, 'GLOBAL'>>('TW');
  const [zipping, setZipping] = useState(false);

  const toggleCountry = (id: Exclude<JurisdictionId, 'GLOBAL'>) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev;
        return prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  };

  const gapRule = useMemo(() => getGapRule(baseline, target), [baseline, target]);
  const recommendedTemplates = useMemo(
    () => getTemplatesByIds(gapRule.recommendedTemplateIds),
    [gapRule]
  );

  const handleDownloadGapPack = async () => {
    if (!recommendedTemplates.length) return;
    setZipping(true);
    try {
      await downloadTemplatesZip(
        recommendedTemplates,
        profile,
        `MedReg_GapPack_${baseline}_to_${target}.zip`
      );
      onNotify(`已下載落差補齊範本包（${recommendedTemplates.length} 份）`);
    } finally {
      setZipping(false);
    }
  };

  const effortColor =
    gapRule.effortLevel === '高'
      ? { color: '#B91C1C', bg: '#FEE2E2' }
      : gapRule.effortLevel === '中'
      ? { color: '#B45309', bg: '#FEF3C7' }
      : { color: '#0F766E', bg: '#CCFBF1' };

  return (
    <div className="container" style={{ paddingTop: 26 }}>
      {/* Gap Analysis Card */}
      <section className="section-card">
        <div className="section-header">
          <div>
            <h2>跨國法規落差分析 (Gap Analysis)</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              例如：若您已採用 OpenRegulatory 的 EU MDR 範本，一鍵算出進軍「台灣 TFDA」或「美國 FDA QMSR」還缺哪些文件。
            </p>
          </div>
          <button
            type="button"
            className="btn btn-teal"
            disabled={zipping}
            onClick={handleDownloadGapPack}
          >
            <Archive size={15} />
            <span>{zipping ? '打包中...' : `下載補齊範本包 (${recommendedTemplates.length} 份)`}</span>
          </button>
        </div>

        <div className="gap-controls">
          <div className="form-field">
            <label>目前既有合規基礎</label>
            <select
              className="filter-select"
              style={{ width: '100%' }}
              value={baseline}
              onChange={(e) => setBaseline(e.target.value as BaselineFramework)}
            >
              {BASELINE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label} — {opt.desc}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 8 }}>
            <ArrowRight size={22} color="var(--teal)" />
          </div>

          <div className="form-field">
            <label>目標上市國家 / 區域</label>
            <select
              className="filter-select"
              style={{ width: '100%' }}
              value={target}
              onChange={(e) => setTarget(e.target.value as Exclude<JurisdictionId, 'GLOBAL'>)}
            >
              {COUNTRY_LIST.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.nameZh} ({c.authority})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="gap-result">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: '0.78rem',
                fontWeight: 700,
                color: effortColor.color,
                background: effortColor.bg,
              }}
            >
              轉軌負擔：{gapRule.effortLevel}
            </span>
            <span className="std-tag" style={{ fontSize: '0.78rem' }}>
              預估準備期：{gapRule.estimatedWeeks}
            </span>
            <span className="std-tag" style={{ fontSize: '0.78rem' }}>
              目標：{JURISDICTION_MAP[target].flag} {JURISDICTION_MAP[target].nameZh}
            </span>
          </div>

          <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--navy)', fontWeight: 500 }}>
            {gapRule.summary}
          </p>

          <div style={{ marginBottom: 16 }}>
            <strong style={{ fontSize: '0.84rem', color: 'var(--navy)', display: 'block', marginBottom: 8 }}>
              關鍵法規差異與補強步驟：
            </strong>
            <div style={{ display: 'grid', gap: 7 }}>
              {gapRule.deltaPoints.map((pt) => (
                <div
                  key={pt}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.86rem' }}
                >
                  <CheckCircle2 size={16} color="var(--teal)" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <strong style={{ fontSize: '0.84rem', color: 'var(--navy)', display: 'block', marginBottom: 8 }}>
              建議補齊之法規範本（點擊即可預覽與匯出）：
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
              {recommendedTemplates.map((tpl) => {
                const j = JURISDICTION_MAP[tpl.jurisdiction];
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    className="related-link"
                    style={{ margin: 0, background: 'var(--surface)' }}
                    onClick={() => onSelectTemplate(tpl)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: j.accentColor }}>
                        {j.flag} {tpl.id}
                      </div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)' }}>
                        {tpl.titleZh}
                      </div>
                    </div>
                    <Eye size={15} color="var(--teal)" style={{ flexShrink: 0 }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="section-card">
        <div className="section-header">
          <div>
            <h2>全球 8 大醫材市場法規橫向對照表</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              勾選想同時比較的國家或區域（至少保留 2 個）：
            </p>
          </div>
        </div>

        <div className="jurisdiction-strip">
          {COUNTRY_LIST.map((c) => {
            const active = selectedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                className={`j-pill ${active ? 'active' : ''}`}
                onClick={() => toggleCountry(c.id)}
              >
                <span>{c.flag}</span>
                <span>{c.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>比較維度</th>
                {selectedIds.map((id) => {
                  const j = JURISDICTION_MAP[id];
                  return (
                    <th key={id}>
                      {j.flag} {j.nameZh} ({j.authority})
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.key}>
                  <th>{row.label}</th>
                  {selectedIds.map((id) => (
                    <td key={id}>{String(JURISDICTION_MAP[id][row.key])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
