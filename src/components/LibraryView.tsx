import { Archive, Download, Eye, Search, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { JURISDICTIONS, JURISDICTION_MAP } from '../data/jurisdictions';
import { ALL_TEMPLATES, CATEGORY_META } from '../data/templates';
import {
  CompanyProfile,
  DeviceType,
  JurisdictionId,
  RegulatoryTemplate,
  TemplateCategory,
} from '../types/regulatory';
import { downloadTemplatesZip, downloadWordDoc } from '../utils/templateEngine';

interface LibraryViewProps {
  profile: CompanyProfile;
  onSelectTemplate: (template: RegulatoryTemplate) => void;
  onNotify: (msg: string) => void;
}

const DEVICE_TYPE_OPTIONS: { id: 'ALL' | DeviceType; label: string }[] = [
  { id: 'ALL', label: '全部產品類型' },
  { id: 'hardware', label: '一般硬體/耗材' },
  { id: 'active', label: '主動式電子醫材' },
  { id: 'samd', label: 'SaMD 獨立軟體' },
  { id: 'ai_ml', label: 'AI / ML 醫材' },
  { id: 'ivd', label: 'IVD 體外診斷' },
];

export function LibraryView({ profile, onSelectTemplate, onNotify }: LibraryViewProps) {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<'ALL' | JurisdictionId>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | TemplateCategory>('ALL');
  const [selectedDeviceType, setSelectedDeviceType] = useState<'ALL' | DeviceType>('ALL');
  const [search, setSearch] = useState('');
  const [zipping, setZipping] = useState(false);

  const jurisdictionCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: ALL_TEMPLATES.length };
    for (const j of JURISDICTIONS) {
      map[j.id] = ALL_TEMPLATES.filter((t) => t.jurisdiction === j.id).length;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_TEMPLATES.filter((t) => {
      if (selectedJurisdiction !== 'ALL' && t.jurisdiction !== selectedJurisdiction) return false;
      if (selectedCategory !== 'ALL' && t.category !== selectedCategory) return false;
      if (selectedDeviceType !== 'ALL' && !t.deviceTypes.includes(selectedDeviceType)) return false;
      if (q) {
        const hay = [
          t.id,
          t.titleZh,
          t.titleEn,
          t.summary,
          ...t.standards,
          ...t.statutoryCitations,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedJurisdiction, selectedCategory, selectedDeviceType, search]);

  const activeCountryInfo =
    selectedJurisdiction !== 'ALL' ? JURISDICTION_MAP[selectedJurisdiction] : null;

  const handleDownloadPack = async (templates: RegulatoryTemplate[], label: string) => {
    if (!templates.length) return;
    setZipping(true);
    try {
      await downloadTemplatesZip(templates, profile, `MedReg_Atlas_${label}.zip`);
      onNotify(`已打包下載 ${templates.length} 份範本（${label}.zip）`);
    } finally {
      setZipping(false);
    }
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <div className="hero-badge">
              <span>參考 OpenRegulatory 開源精神 · 擴展至全球 8 大醫材市場</span>
            </div>
            <h1>全球醫療器材法規範本中心</h1>
            <p>
              解決 OpenRegulatory 僅聚焦歐盟 MDR 且缺乏台灣 TFDA、美國 FDA QMSR、日本 PMDA 與中國 NMPA
              的痛點。一站檢索、自訂公司欄位、線上編修並批次匯出 Markdown / Word / PDF / ZIP。
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-num">8+1</div>
              <div className="stat-label">國家 / 全球核心</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{ALL_TEMPLATES.length}</div>
              <div className="stat-label">結構化法規範本</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">4</div>
              <div className="stat-label">匯出格式 (MD/DOC/PDF/ZIP)</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Jurisdiction Pills */}
        <div className="jurisdiction-strip" role="tablist" aria-label="篩選國家/區域">
          <button
            type="button"
            className={`j-pill ${selectedJurisdiction === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedJurisdiction('ALL')}
          >
            <span>全部區域</span>
            <span className="j-count">{jurisdictionCounts.ALL}</span>
          </button>
          {JURISDICTIONS.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`j-pill ${selectedJurisdiction === j.id ? 'active' : ''}`}
              onClick={() => setSelectedJurisdiction(j.id)}
            >
              <span>{j.flag}</span>
              <span>{j.shortName}</span>
              <span className="j-count">{jurisdictionCounts[j.id] || 0}</span>
            </button>
          ))}
        </div>

        {/* Active Country Summary Strip */}
        {activeCountryInfo && (
          <div className="country-banner" style={{ borderLeftColor: activeCountryInfo.accentColor }}>
            <div className="country-banner-top">
              <div>
                <h2>
                  {activeCountryInfo.flag} {activeCountryInfo.nameZh} ({activeCountryInfo.nameEn})
                </h2>
                <div className="country-banner-sub">{activeCountryInfo.authorityFull}</div>
              </div>
              <button
                type="button"
                className="btn btn-teal btn-sm"
                disabled={zipping}
                onClick={() =>
                  handleDownloadPack(
                    ALL_TEMPLATES.filter((t) => t.jurisdiction === activeCountryInfo.id),
                    `${activeCountryInfo.id}_Full_Pack`
                  )
                }
              >
                <Archive size={14} />
                <span>{zipping ? '打包中...' : '打包下載此區全套範本 (.zip)'}</span>
              </button>
            </div>
            <div className="country-meta-grid">
              <div className="country-meta-item">
                <strong>QMS 品質系統依據</strong>
                {activeCountryInfo.qmsBasis}
              </div>
              <div className="country-meta-item">
                <strong>主要技術文件格式</strong>
                {activeCountryInfo.dossierFormat}
              </div>
              <div className="country-meta-item">
                <strong>當地代表要求</strong>
                {activeCountryInfo.localRep}
              </div>
              <div className="country-meta-item">
                <strong>不良事件通報時限</strong>
                {activeCountryInfo.vigilanceTimeline}
              </div>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="filter-bar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜尋範本名稱、編號 (如 TW-AI-01)、法規條文或標準 (如 QMSR, GSPR, 14971, 62304)..."
            />
          </div>
          <select
            className="filter-select"
            value={selectedDeviceType}
            onChange={(e) => setSelectedDeviceType(e.target.value as 'ALL' | DeviceType)}
            aria-label="產品類型篩選"
          >
            {DEVICE_TYPE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-outline"
            disabled={zipping || filtered.length === 0}
            onClick={() =>
              handleDownloadPack(
                filtered,
                selectedJurisdiction === 'ALL' ? 'Filtered_Pack' : `${selectedJurisdiction}_Pack`
              )
            }
          >
            <Archive size={15} />
            <span>匯出篩選結果 ({filtered.length})</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="cat-pills">
          <button
            type="button"
            className={`cat-pill ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            全部分類
          </button>
          {(Object.keys(CATEGORY_META) as TemplateCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {CATEGORY_META[cat].shortLabel}
            </button>
          ))}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="section-card" style={{ textAlign: 'center', padding: '48px 20px' }}>
            <ShieldAlert size={36} color="var(--text-muted)" />
            <p style={{ margin: '10px 0 14px', color: 'var(--text-secondary)' }}>
              找不到符合條件的法規範本，請嘗試放寬關鍵字或切換篩選條件。
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSelectedJurisdiction('ALL');
                setSelectedCategory('ALL');
                setSelectedDeviceType('ALL');
                setSearch('');
              }}
            >
              重設所有篩選
            </button>
          </div>
        ) : (
          <div className="template-grid">
            {filtered.map((tpl) => {
              const jInfo = JURISDICTION_MAP[tpl.jurisdiction];
              const catMeta = CATEGORY_META[tpl.category];
              return (
                <article key={tpl.id} className="template-card">
                  <div className="card-top">
                    <span className="doc-id-badge">{tpl.id}</span>
                    <span
                      className="jurisdiction-tag"
                      style={{ color: jInfo.accentColor, background: jInfo.bgTint }}
                    >
                      {jInfo.flag} {jInfo.shortName}
                    </span>
                  </div>

                  <div>
                    <h3 className="card-title">{tpl.titleZh}</h3>
                    <div className="card-title-en">{tpl.titleEn}</div>
                  </div>

                  <p className="card-summary">{tpl.summary}</p>

                  <div className="tag-row">
                    <span
                      className="std-tag"
                      style={{ color: catMeta.color, background: catMeta.bg, borderColor: 'transparent' }}
                    >
                      {catMeta.shortLabel}
                    </span>
                    {tpl.standards.slice(0, 3).map((s) => (
                      <span key={s} className="std-tag">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onSelectTemplate(tpl)}
                    >
                      <Eye size={14} />
                      <span>預覽與自訂</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        downloadWordDoc(tpl, profile);
                        onNotify(`已下載 Word 檔：${tpl.id}.doc`);
                      }}
                    >
                      <Download size={14} />
                      <span>Word</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
