import { Archive, ArrowLeft, ArrowRight, CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { JURISDICTIONS, JURISDICTION_MAP } from '../data/jurisdictions';
import { ALL_TEMPLATES, CATEGORY_META } from '../data/templates';
import { CompanyProfile, DeviceType, JurisdictionId, RegulatoryTemplate } from '../types/regulatory';
import { downloadTemplatesZip } from '../utils/templateEngine';

interface WizardViewProps {
  profile: CompanyProfile;
  onSelectTemplate: (template: RegulatoryTemplate) => void;
  onNotify: (msg: string) => void;
}

const DEVICE_TYPES: { id: DeviceType; title: string; desc: string }[] = [
  { id: 'hardware', title: '一般非主動式硬體 / 耗材', desc: '手術器械、敷料、檢體容器等非供電醫材' },
  { id: 'active', title: '主動式電子醫療器材', desc: '生理監護儀、超音波、雷射或連網硬體設備' },
  { id: 'samd', title: 'SaMD 醫療器材獨立軟體', desc: '無專屬硬體、純軟體執行診斷或輔助決策' },
  { id: 'ai_ml', title: 'AI / ML 人工智慧醫材', desc: '含機器學習、影像辨識或演算法模型之軟體' },
  { id: 'ivd', title: 'IVD 體外診斷試劑/設備', desc: '檢驗試劑、快篩、基因定序分析軟體等' },
];

const RISK_LEVELS = [
  { id: 'low', title: '低風險 (Class I / 第一等級)', desc: '多數可走登錄或自我符合性宣告' },
  { id: 'medium', title: '中風險 (Class II / IIa / 第二等級)', desc: '常見如 510(k)、查驗登記、公告機構審查' },
  { id: 'high', title: '高風險 (Class IIb / III / 第四等級)', desc: '涉及生命維持、植入或重大臨床決策' },
];

const CURRENT_STATES = [
  { id: 'scratch', title: '從零開始建置', desc: '尚未建立正式 QMS，需要包含 ISO 13485 核心' },
  { id: 'iso', title: '已有 ISO 13485 證書', desc: '已有通用品質系統，需補強各國法規增補檔' },
  { id: 'single', title: '已取得單一市場核准', desc: '準備快速擴展並打包目標多國差異文件' },
];

const TARGET_COUNTRIES = JURISDICTIONS.filter(
  (j): j is typeof j & { id: Exclude<JurisdictionId, 'GLOBAL'> } => j.id !== 'GLOBAL'
);

export function WizardView({ profile, onSelectTemplate, onNotify }: WizardViewProps) {
  const [step, setStep] = useState(1);
  const [deviceType, setDeviceType] = useState<DeviceType>('ai_ml');
  const [riskLevel, setRiskLevel] = useState('medium');
  const [targetMarkets, setTargetMarkets] = useState<Exclude<JurisdictionId, 'GLOBAL'>[]>([
    'TW',
    'US',
    'EU',
  ]);
  const [currentState, setCurrentState] = useState('scratch');
  const [zipping, setZipping] = useState(false);

  const toggleMarket = (id: Exclude<JurisdictionId, 'GLOBAL'>) => {
    setTargetMarkets((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((m) => m !== id) : prev) : [...prev, id]
    );
  };

  const recommended = useMemo(() => {
    const matched = ALL_TEMPLATES.filter((t) => {
      const matchesMarket =
        t.jurisdiction === 'GLOBAL' || targetMarkets.includes(t.jurisdiction as Exclude<JurisdictionId, 'GLOBAL'>);
      if (!matchesMarket) return false;

      if (currentState !== 'scratch' && t.jurisdiction === 'GLOBAL' && t.id === 'GL-QMS-01') {
        return false;
      }

      if (t.deviceTypes.includes(deviceType)) return true;
      return false;
    });

    // De-duplicate and sort by phase (GLOBAL -> qms -> techfile -> software_ai -> risk -> clinical -> rep)
    const order = ['qms', 'risk_usability', 'software_ai', 'techfile', 'clinical_pms', 'rep_audit'];
    return matched.sort((a, b) => {
      if (a.jurisdiction === 'GLOBAL' && b.jurisdiction !== 'GLOBAL') return -1;
      if (a.jurisdiction !== 'GLOBAL' && b.jurisdiction === 'GLOBAL') return 1;
      return order.indexOf(a.category) - order.indexOf(b.category);
    });
  }, [deviceType, targetMarkets, currentState]);

  const handleDownloadAll = async () => {
    setZipping(true);
    try {
      await downloadTemplatesZip(
        recommended,
        profile,
        `MedReg_Custom_Roadmap_${targetMarkets.join('-')}.zip`
      );
      onNotify(`已打包下載您的專屬合規範本包（${recommended.length} 份）`);
    } finally {
      setZipping(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 26 }}>
      <section className="section-card">
        <div className="section-header">
          <div>
            <h2>醫材法規路徑與專屬範本精靈</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              靈感來自 OpenRegulatory Wizard，擴展至多國同步上市規劃。只需 4 步，產生專屬階段式路線圖與範本包。
            </p>
          </div>
          {step === 5 && (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setStep(1)}>
              <RotateCcw size={14} />
              <span>重新規劃</span>
            </button>
          )}
        </div>

        <div className="wizard-steps">
          {[
            { n: 1, label: '1. 產品類型' },
            { n: 2, label: '2. 風險等級' },
            { n: 3, label: '3. 目標上市國家' },
            { n: 4, label: '4. 目前合規狀態' },
            { n: 5, label: '5. 專屬範本包' },
          ].map((s) => (
            <div
              key={s.n}
              className={`wizard-step-pill ${step === s.n ? 'active' : step > s.n ? 'done' : ''}`}
            >
              {step > s.n && <CheckCircle2 size={14} />}
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--navy)' }}>您的產品屬於哪一種類型？</h3>
            <div className="option-grid">
              {DEVICE_TYPES.map((dt) => (
                <button
                  key={dt.id}
                  type="button"
                  className={`option-card ${deviceType === dt.id ? 'selected' : ''}`}
                  onClick={() => setDeviceType(dt.id)}
                >
                  <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{dt.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{dt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--navy)' }}>預期之風險等級為？</h3>
            <div className="option-grid">
              {RISK_LEVELS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`option-card ${riskLevel === r.id ? 'selected' : ''}`}
                  onClick={() => setRiskLevel(r.id)}
                >
                  <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{r.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{r.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--navy)' }}>
              目標上市國家或區域（可複選，已選 {targetMarkets.length} 個）：
            </h3>
            <div className="option-grid">
              {TARGET_COUNTRIES.map((c) => {
                const selected = targetMarkets.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`option-card ${selected ? 'selected' : ''}`}
                    onClick={() => toggleMarket(c.id)}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>
                      {c.flag} {c.nameZh} ({c.authority})
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {c.typicalTimeline}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--navy)' }}>團隊目前的合規進度？</h3>
            <div className="option-grid">
              {CURRENT_STATES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`option-card ${currentState === st.id ? 'selected' : ''}`}
                  onClick={() => setCurrentState(st.id)}
                >
                  <div style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{st.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{st.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg, #F0FDFA 0%, #EFF6FF 100%)',
                border: '1px solid #99F6E4',
                borderRadius: 12,
                padding: 18,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                marginBottom: 18,
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px', color: 'var(--navy)' }}>
                  已為您自動篩選出 {recommended.length} 份推薦範本
                </h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  涵蓋目標市場：{targetMarkets.map((m) => `${JURISDICTION_MAP[m].flag} ${JURISDICTION_MAP[m].shortName}`).join('、')}
                  {currentState === 'scratch' ? '（含全球通用 ISO 13485 核心）' : '（已略過既有通用母手冊）'}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-teal"
                disabled={zipping}
                onClick={handleDownloadAll}
              >
                <Archive size={15} />
                <span>{zipping ? '打包中...' : '一鍵下載專屬範本包 (.zip)'}</span>
              </button>
            </div>

            <div className="template-grid">
              {recommended.map((tpl, idx) => {
                const j = JURISDICTION_MAP[tpl.jurisdiction];
                const cat = CATEGORY_META[tpl.category];
                return (
                  <div key={tpl.id} className="template-card" style={{ padding: 15 }}>
                    <div className="card-top">
                      <span className="doc-id-badge">
                        #{idx + 1} · {tpl.id}
                      </span>
                      <span
                        className="jurisdiction-tag"
                        style={{ color: j.accentColor, background: j.bgTint }}
                      >
                        {j.flag} {j.shortName}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--navy)' }}>
                      {tpl.titleZh}
                    </div>
                    <div className="tag-row">
                      <span
                        className="std-tag"
                        style={{ color: cat.color, background: cat.bg, borderColor: 'transparent' }}
                      >
                        {cat.shortLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onSelectTemplate(tpl)}
                    >
                      <Eye size={14} />
                      <span>開啟預覽與編修</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step < 5 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            <button
              type="button"
              className="btn btn-outline"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              <ArrowLeft size={15} />
              <span>上一步</span>
            </button>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => setStep((s) => Math.min(5, s + 1))}
            >
              <span>{step === 4 ? '產生專屬合規範本包' : '下一步'}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
