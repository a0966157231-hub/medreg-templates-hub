import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  Download,
  Edit3,
  Eye,
  FileCode2,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { JURISDICTION_MAP } from '../data/jurisdictions';
import { CATEGORY_META, getTemplatesByIds } from '../data/templates';
import { CompanyProfile, RegulatoryTemplate } from '../types/regulatory';
import {
  downloadMarkdown,
  downloadWordDoc,
  interpolateTemplate,
  renderMarkdownToHtml,
} from '../utils/templateEngine';

interface TemplateDetailModalProps {
  template: RegulatoryTemplate | null;
  profile: CompanyProfile;
  onClose: () => void;
  onOpenProfile: () => void;
  onSelectTemplate: (next: RegulatoryTemplate) => void;
  onNotify: (msg: string) => void;
}

export function TemplateDetailModal({
  template,
  profile,
  onClose,
  onOpenProfile,
  onSelectTemplate,
  onNotify,
}: TemplateDetailModalProps) {
  const [mode, setMode] = useState<'preview' | 'edit'>('preview');
  const [customContent, setCustomContent] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (template) {
      setCustomContent(template.content);
      setMode('preview');
      setCopied(false);
    }
  }, [template?.id]);

  const interpolated = useMemo(() => {
    if (!template) return '';
    return interpolateTemplate(customContent, profile);
  }, [template, customContent, profile]);

  const renderedHtml = useMemo(() => renderMarkdownToHtml(interpolated), [interpolated]);

  if (!template) return null;

  const jInfo = JURISDICTION_MAP[template.jurisdiction];
  const catMeta = CATEGORY_META[template.category];
  const related = getTemplatesByIds(template.relatedTemplateIds);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(interpolated);
      setCopied(true);
      onNotify('已複製完整 Markdown 內容到剪貼簿');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('無法自動複製，請切換至「編輯模式」手動選取複製');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
              <span className="doc-id-badge">{template.id}</span>
              <span
                className="jurisdiction-tag"
                style={{ color: jInfo.accentColor, background: jInfo.bgTint }}
              >
                {jInfo.flag} {jInfo.nameZh}
              </span>
              <span
                className="std-tag"
                style={{ color: catMeta.color, background: catMeta.bg, borderColor: 'transparent' }}
              >
                {catMeta.label}
              </span>
              <span className="std-tag">版本 {template.version}</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--navy)' }}>
              {template.titleZh}
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{template.titleEn}</div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="關閉">
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="modal-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'preview' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setMode('preview')}
            >
              <Eye size={14} />
              <span>受控文件預覽</span>
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'edit' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setMode('edit')}
            >
              <Edit3 size={14} />
              <span>線上編修 Markdown</span>
            </button>
            {customContent !== template.content && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setCustomContent(template.content);
                  onNotify('已還原為範本原始內容');
                }}
              >
                <RotateCcw size={13} />
                <span>還原預設</span>
              </button>
            )}
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenProfile}>
              <Building2 size={14} />
              <span>修改帶入變數</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? '已複製' : '複製 MD'}</span>
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                downloadMarkdown(template, profile, customContent);
                onNotify(`已下載 Markdown 檔：${template.id}.md`);
              }}
            >
              <FileCode2 size={14} />
              <span>下載 .md</span>
            </button>
            <button
              type="button"
              className="btn btn-teal btn-sm"
              onClick={() => {
                downloadWordDoc(template, profile, customContent);
                onNotify(`已下載 Word 檔：${template.id}.doc`);
              }}
            >
              <Download size={14} />
              <span>下載 Word (.doc)</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              <span>列印 / PDF</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body-grid">
          <div className="doc-canvas">
            <div className="doc-paper">
              <div className="doc-paper-header">
                <span>
                  MedReg Atlas · {jInfo.nameZh} ({jInfo.authority})
                </span>
                <span>
                  {template.id} · {template.version} · 受控範本
                </span>
              </div>

              {mode === 'preview' ? (
                <div dangerouslySetInnerHTML={{ __html: renderedHtml }} />
              ) : (
                <>
                  <p style={{ margin: '0 0 8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    可直接編輯下方 Markdown 內容；保留 <code>{'{{companyName}}'}</code> 等變數會自動套用公司資訊設定。
                  </p>
                  <textarea
                    className="doc-editor"
                    value={customContent}
                    onChange={(e) => setCustomContent(e.target.value)}
                  />
                </>
              )}
            </div>
          </div>

          <aside className="doc-sidebar">
            <div className="sidebar-section">
              <h4>法規條文依據</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {template.statutoryCitations.map((c) => (
                  <div
                    key={c}
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--navy)',
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: 6,
                      padding: '6px 9px',
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h4>維護與權責資訊</h4>
              <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
                <div>
                  <strong style={{ color: 'var(--navy)' }}>負責角色：</strong>
                  {template.ownerRoles}
                </div>
                <div>
                  <strong style={{ color: 'var(--navy)' }}>審查週期：</strong>
                  {template.reviewCycle}
                </div>
                <div>
                  <strong style={{ color: 'var(--navy)' }}>適用等級：</strong>
                  {template.deviceClasses.join('、')}
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <h4>稽核實戰重點 (Audit Tips)</h4>
              <div className="audit-tip-box">
                <ul>
                  {template.auditTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {related.length > 0 && (
              <div className="sidebar-section">
                <h4>跨國對應 / 關聯範本</h4>
                {related.map((r) => {
                  const rj = JURISDICTION_MAP[r.jurisdiction];
                  return (
                    <button
                      key={r.id}
                      type="button"
                      className="related-link"
                      onClick={() => onSelectTemplate(r)}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: rj.accentColor }}>
                          {rj.flag} {r.id}
                        </div>
                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--navy)',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {r.titleZh}
                        </div>
                      </div>
                      <ArrowRight size={14} color="var(--text-muted)" />
                    </button>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
