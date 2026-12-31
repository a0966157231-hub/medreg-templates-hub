import { RotateCcw, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CompanyProfile } from '../types/regulatory';
import { DEFAULT_COMPANY_PROFILE, SAMPLE_COMPANY_PROFILE } from '../utils/templateEngine';

interface CompanyProfileModalProps {
  open: boolean;
  profile: CompanyProfile;
  onSave: (next: CompanyProfile) => void;
  onClose: () => void;
}

export function CompanyProfileModal({ open, profile, onSave, onClose }: CompanyProfileModalProps) {
  const [draft, setDraft] = useState<CompanyProfile>(profile);

  useEffect(() => {
    if (open) setDraft(profile);
  }, [open, profile]);

  if (!open) return null;

  const update = (key: keyof CompanyProfile, val: string) => {
    setDraft((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel modal-panel-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--navy)' }}>
              公司與產品資訊自動帶入設定
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              填寫一次即可自動套用至全部 35 份各國法規範本的受控文件表頭與簽核欄，資料僅儲存於您的瀏覽器本機。
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="關閉">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body-simple">
          <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setDraft(SAMPLE_COMPANY_PROFILE)}
            >
              <Sparkles size={14} />
              <span>套用範例資料 (AI 影像 SaMD)</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setDraft(DEFAULT_COMPANY_PROFILE)}
            >
              <RotateCcw size={14} />
              <span>清空重填</span>
            </button>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label>公司 / 製造商名稱</label>
              <input
                value={draft.companyName}
                onChange={(e) => update('companyName', e.target.value)}
                placeholder="例：智醫創新股份有限公司"
              />
            </div>
            <div className="form-field">
              <label>產品名稱</label>
              <input
                value={draft.productName}
                onChange={(e) => update('productName', e.target.value)}
                placeholder="例：肺部結節影像輔助偵測軟體"
              />
            </div>
            <div className="form-field">
              <label>型號 / UDI / 軟體版本</label>
              <input
                value={draft.modelNumber}
                onChange={(e) => update('modelNumber', e.target.value)}
                placeholder="例：LS-AI-v2.1"
              />
            </div>
            <div className="form-field">
              <label>產品風險等級</label>
              <input
                value={draft.deviceClass}
                onChange={(e) => update('deviceClass', e.target.value)}
                placeholder="例：第二等級 / Class II / Class IIa"
              />
            </div>
            <div className="form-field">
              <label>編製人員 (Author)</label>
              <input
                value={draft.author}
                onChange={(e) => update('author', e.target.value)}
                placeholder="例：林佳穎 (RA Manager)"
              />
            </div>
            <div className="form-field">
              <label>核准主管 (Approver / PRRC)</label>
              <input
                value={draft.approver}
                onChange={(e) => update('approver', e.target.value)}
                placeholder="例：陳志豪 (VP of Quality)"
              />
            </div>
            <div className="form-field">
              <label>當地代表 / 代理商 / MAH / EC REP</label>
              <input
                value={draft.localRep}
                onChange={(e) => update('localRep', e.target.value)}
                placeholder="例：當地授權醫材商或 EC REP"
              />
            </div>
            <div className="form-field">
              <label>生效日期</label>
              <input
                type="date"
                value={draft.effectiveDate}
                onChange={(e) => update('effectiveDate', e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              取消
            </button>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => {
                onSave(draft);
                onClose();
              }}
            >
              儲存並套用至全部範本
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
