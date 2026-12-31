import { AlertTriangle, ExternalLink } from 'lucide-react';
import { REGULATORY_RESOURCES } from '../data/resources';

export function ResourcesView() {
  const orGroup = REGULATORY_RESOURCES.filter((r) => r.group === 'openregulatory');
  const dbGroup = REGULATORY_RESOURCES.filter((r) => r.group !== 'openregulatory');

  return (
    <div className="container" style={{ paddingTop: 26 }}>
      <section className="section-card">
        <div className="section-header">
          <div>
            <h2>OpenRegulatory 開源醫材法規生態系</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              整理自 Chloe｜醫材法規研究室文章介紹之 4 大 GitHub 公開資料庫與 BEUDAMED 搜尋工具。
            </p>
          </div>
        </div>

        <div className="resource-grid">
          {orGroup.map((res) => (
            <div key={res.id} className="resource-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="doc-id-badge" style={{ background: 'var(--teal)' }}>
                  {res.badge}
                </span>
                <span className="std-tag">{res.jurisdictionLabel}</span>
              </div>
              <h3 style={{ margin: '2px 0', fontSize: '1rem', color: 'var(--navy)' }}>{res.name}</h3>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', flex: 1 }}>
                {res.description}
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--navy)' }}>
                <strong>適合用途：</strong>
                {res.useCase}
              </div>
              {res.caveat && (
                <div className="caveat-note">
                  <strong>使用限制：</strong>
                  {res.caveat}
                </div>
              )}
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                style={{ marginTop: 4 }}
              >
                <span>前往外部資源</span>
                <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card">
        <div className="section-header">
          <div>
            <h2>各國官方醫材資料庫與國際調合指引</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              實務撰寫查驗登記與 510(k) 類似品比對必備的官方檢索入口。
            </p>
          </div>
        </div>

        <div className="resource-grid">
          {dbGroup.map((res) => (
            <div key={res.id} className="resource-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="doc-id-badge">{res.badge}</span>
                <span className="std-tag">{res.jurisdictionLabel}</span>
              </div>
              <h3 style={{ margin: '2px 0', fontSize: '1rem', color: 'var(--navy)' }}>{res.name}</h3>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', flex: 1 }}>
                {res.description}
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--navy)' }}>
                <strong>適合用途：</strong>
                {res.useCase}
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ marginTop: 4 }}
              >
                <span>開啟官方網站</span>
                <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card" style={{ background: '#FFFBEB', borderColor: '#FDE68A' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <AlertTriangle size={22} color="#B45309" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.84rem', color: '#78350F' }}>
            <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem' }}>
              免責聲明與授權提醒
            </strong>
            本網站（MedReg Atlas）之多國法規範本係為協助醫療器材團隊進行 QMS 架構規劃、跨國法規落差分析與內部訓練參考而設計，<strong>不構成正式法律意見或保證主管機關查核通過</strong>。OpenRegulatory 原始 GitHub 專案採 <strong>CC BY-NC-SA 4.0（禁止直接商業使用）</strong> 授權；正式產品送審、外部稽核與查驗登記前，請務必由合格法規顧問依據最新主管機關公告複核並完成公司化修訂。
          </div>
        </div>
      </section>
    </div>
  );
}
