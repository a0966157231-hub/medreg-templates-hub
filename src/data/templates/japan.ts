import { RegulatoryTemplate } from '../../types/regulatory';

export const JAPAN_TEMPLATES: RegulatoryTemplate[] = [
  {
    id: 'JP-QMS-01',
    titleZh: '日本厚生勞動省令第169號 (QMS 省令) 品質手冊增補與差異對照',
    titleEn: 'Japan MHLW Ordinance 169 QMS Quality Manual Addendum',
    jurisdiction: 'JP',
    applicableJurisdictions: ['JP'],
    category: 'qms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III', 'Class IV'],
    standards: ['ISO 13485:2016', 'MHLW Ordinance No. 169'],
    statutoryCitations: ['藥機法 (PMD Act)', '厚生勞動省令第169號（醫療機器等製造管理及品質管理基準）'],
    version: 'v1.4',
    reviewCycle: '每年審查一次',
    ownerRoles: 'QA 主管 / 國內品質管理對應窗口',
    summary: '以 ISO 13485:2016 為基礎，逐項補強日本省令第169號專屬要求（包含國內市場放行判定、紀錄保存 5/15 年與 MAH 介面管制）。',
    auditTips: [
      '省令第169號對「紀錄保存年限」規定嚴格：一般醫材至少 5 年，特定保守管理醫材至少 15 年。',
      '若持有 MDSAP 證書且涵蓋日本，可大幅簡化 PMDA/RCB 的 QMS 實地查核負擔。',
      '明確區分「海外製造廠放行」與「日本 MAH 國內市場出貨判定 (Market Release)」之責任邊界。',
    ],
    relatedTemplateIds: ['GL-QMS-01', 'TW-QMS-01', 'US-QMSR-01', 'JP-MAH-01'],
    content: `# 日本厚生勞動省令第169號 (QMS 省令) 品質手冊增補與差異對照

| 文件編號 | JP-QMS-01 | 版本 | v1.4 |
| :--- | :--- | :--- | :--- |
| 海外製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / JMDN 代碼 | {{modelNumber}} | 日本分類 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 日本 MAH | {{localRep}} |

---

## 1. 目的與適用範圍

本增補文件確保 **{{companyName}}** 之品質管理系統完整符合日本《醫藥品、醫療機器等之品質、有效性及安全性確保相關法律》（藥機法 / PMD Act）及厚生勞動省令第169號（QMS 省令）之要求，並涵蓋與日本製造販賣業者（MAH：**{{localRep}}**）之協作介面。

## 2. 法規與標準依據

- 日本藥機法 (PMD Act)
- 厚生勞動省令第169號（改正版對應 ISO 13485:2016）
- GQP（品質管理基準）與 GVP（製造販賣後安全管理基準）

## 3. QMS 省令第169號特定條款對照矩陣

| 省令第169號要求 | ISO 13485 對應 | 日本市場特定補強措施 | 檢核 |
| :--- | :--- | :--- | :---: |
| 文件與紀錄保存期限 | 4.2.4 / 4.2.5 | 一般醫療機器至少保存 **5 年**；特定保守管理醫療機器至少保存 **15 年**（依效期起算）。 | - [ ] |
| 國內品質保證責任者協作 | 5.5 責任與權限 | 明確定義總括製造販賣責任者、國內品質業務運營責任者與本公司之溝通窗口。 | - [ ] |
| 市場出貨判定 (GQP) | 8.2.6 產品監控 | 海外廠出廠放行不等同日本市場上市放行，須由 MAH 執行最終國內出貨判定。 | - [ ] |
| 變更事前通知義務 | 7.3.9 / 4.2.4 | 設計、原料、軟體版本或關鍵供應商變更須依協定事前通知 MAH 評估一部變更申請。 | - [ ] |
| 安全情報與不具合報告 | 8.2.3 通報 | 嚴重不良事件依規定配合 MAH 於 15 日/30 日內向 PMDA 報告。 | - [ ] |

## 4. 紀錄保存期限與稽核查檢點

- [ ] 已保存最新有效之日文/英文《品質管理協定書》(詳見 \`JP-MAH-01\`)。
- [ ] 已確認製造所資訊與外國製造業者登錄 (FMR) 證書完全一致。

## 5. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.4 | {{effectiveDate}} | 對應日本省令第169號與 ISO 13485 差異補強 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'JP-STED-01',
    titleZh: '日本 PMDA 醫療器材承認/認證 STED 技術文件摘要範本',
    titleEn: 'Japan PMDA Shonin/Ninsho STED Technical Summary',
    jurisdiction: 'JP',
    applicableJurisdictions: ['JP'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class II', 'Class III', 'Class IV'],
    standards: ['IMDRF STED', 'JMDN', 'JIS T 0601-1', 'ISO 14971'],
    statutoryCitations: ['PMD Act Article 23-2-5 (承認) / Article 23-2-23 (認證)'],
    version: 'v1.2',
    reviewCycle: '送審或一部變更前',
    ownerRoles: 'RA 主管 / MAH 法規團隊',
    summary: '依日本 PMDA 與第三方認證機構 (RCB) 審查慣例設計之日/英對照 STED 摘要目錄，涵蓋 JMDN 分類、JIS 基準符合性與附件資料準備。',
    auditTips: [
      '先確認目標產品是否屬於「指定管理醫療機器」且有對應認證基準（若有，可走 RCB 認證，時程明顯較 PMDA 承認快）。',
      '日本審查員極度重視 JIS 標準（如 JIS T 0601-1 / JIS T 14971）版本與國際 ISO/IEC 標準的差異聲明。',
      '所有正式送審文件與附帶文書 (Tenpu Bunsho) 皆須為精準日文。',
    ],
    relatedTemplateIds: ['TW-TF-01', 'EU-TF-01', 'US-510K-01'],
    content: `# 日本 PMDA 醫療器材承認/認證 STED 技術文件摘要範本

| 文件編號 | JP-STED-01 | 版本 | v1.2 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / JMDN | {{modelNumber}} | 申請路徑 | {{deviceClass}} (認證/承認) |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 日本 MAH | {{localRep}} |

---

## 1. 目的與適用範圍

本範本規劃 **{{productName}}（{{modelNumber}}）** 向日本第三方認證機構 (RCB) 申請認證（Ninsho）或向 PMDA 申請承認（Shonin）所需之摘要技術資料（STED）。

## 2. 法規與標準依據

- PMD Act Article 23-2-5 / Article 23-2-23
- 厚生勞動省基本要件基準（Essential Principles — 基本要件第1至18條）
- 適用 JIS / ISO / IEC 標準

## 3. STED 申請資料結構檢核表

| STED 章節 | 必備技術資料內容（日文定稿） | 佐證文件編號 | 完成 |
| :--- | :--- | :--- | :---: |
| 1. 品目概要 | 類別、JMDN 代碼、一般的名稱、販賣名、申請區分（新/改良/後發） | JP-OVW-01 | - [ ] |
| 2. 設計與開發經緯 | 使用目的或效果、工作原理、與日本既承認品之比較表 | JP-CMP-01 | - [ ] |
| 3. 基本要件基準適合性 | 基本要件（1–18 條）適合性檢核表與 JIS/ISO 標準引用 | JP-EP-01 | - [ ] |
| 4. 機器特徵與性能試驗 | 電性安規/EMC、生物相容性、滅菌、軟體 (JIS T 2304) 驗證報告 | JP-VER-01 | - [ ] |
| 5. 安定性與耐久性 | 有效期間設定依據、加速老化或軟硬體壽命測試 | JP-STB-01 | - [ ] |
| 6. 風險分析摘要 | 依 JIS T 14971 / ISO 14971 之風險管理實施狀況與殘餘風險評估 | GL-RM-01 | - [ ] |
| 7. 製造方法與品管 | 外國製造業者登錄 (FMR) 編號、製程與檢驗方法、放行規格 | JP-FMR-01 | - [ ] |
| 8. 附帶文書 (IFU) 案 | 日文注意事項等情報（電子附帶文書對應 PMDA 網站揭露） | JP-IFU-01 | - [ ] |

## 4. 紀錄保存期限與稽核查檢點

- [ ] 確認所有外國測試報告皆檢附足夠之機構資質證明（ISO 17025 / GLP）與日文摘要翻譯。
- [ ] 已確認是否須預先申請 PMDA 相談（Consultation），特別是 SaMD / AI 創新產品。

## 5. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.2 | {{effectiveDate}} | 建立日本 PMDA/RCB STED 技術摘要結構 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'JP-MAH-01',
    titleZh: '日本製造販賣業者 (MAH) GQP 品質管理與 GVP 安全管理協定書',
    titleEn: 'Japan MAH Quality (GQP) & Safety (GVP) Agreement Template',
    jurisdiction: 'JP',
    applicableJurisdictions: ['JP'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III', 'Class IV'],
    standards: ['GQP Ordinance 136', 'GVP Ordinance 135', 'QMS Ordinance 169'],
    statutoryCitations: ['厚生勞動省令第136號 (GQP)', '厚生勞動省令第135號 (GVP)'],
    version: 'v1.1',
    reviewCycle: '合約續約或法規變更時',
    ownerRoles: '法務 / QA / MAH 品質安全主管',
    summary: '規範海外製造廠與日本製造販賣業者 (MAH) 間之品質保證 (GQP)、變更事前告知、稽核配合、安全情報收集與不具合通報 (GVP) 責任分工。',
    auditTips: [
      '必須明定重大/一般變更之通知前置時間（建議至少變更前 90 日書面通知 MAH）。',
      '明確約定發生嚴重不具合 (Adverse Event) 時，海外製造廠回覆根本原因調查之時限（如 3–5 日內初覆）。',
    ],
    relatedTemplateIds: ['JP-QMS-01', 'CN-REP-01', 'AU-SPON-01', 'UK-UKCA-01'],
    content: `# 日本製造販賣業者 (MAH) GQP 品質管理與 GVP 安全管理協定書

| 文件編號 | JP-MAH-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 海外製造商 (乙方) | {{companyName}} | 日本 MAH (甲方) | {{localRep}} |
| 適用產品 | {{productName}} ({{modelNumber}}) | 分類等級 | {{deviceClass}} |
| 生效日期 | {{effectiveDate}} | 核准主管 | {{approver}} |

---

## 1. 目的

本協定書明確規範 **{{localRep}}（日本製造販賣業者，以下稱甲方）** 與 **{{companyName}}（外國製造業者，以下稱乙方）** 依據日本藥機法、GQP 省令及 GVP 省令就 **{{productName}}** 執行品質管理與上市後安全管理之權責分工。

## 2. 品質管理責任分工矩陣 (GQP)

| 業務項目 | 甲方 (日本 MAH) | 乙方 (海外製造商) | 時限 / 要求 |
| :--- | :---: | :---: | :--- |
| 製造管理與出廠測試 | 監督/稽核 | 負責 (Responsible) | 每批保存完整 DHR 與 CoA |
| 日本市場最終出荷判定 | 負責 (Responsible) | 提供 CoA/放行證明 | 未經甲方放行不得銷售 |
| 設計與製程變更管理 | 評估法規變更申報 | 事前書面通知 | 至少提前 90 日通知 |
| 定期品質系統查核 | 執行或審閱 MDSAP | 配合接受實地/書面稽核 | 每年至多 1 次定期查核 |
| 品質異常與客訴調查 | 彙整並通報客戶/主管 | 執行根本原因分析與 CAPA | 重大異常 48 小時內回覆 |

## 3. 安全管理責任分工 (GVP)

- [ ] 甲方接到日本境內外醫療機構之不具合報告時，立即通知乙方品保窗口。
- [ ] 乙方知悉其他國家（如美國、歐盟、台灣）發生與 **{{productName}}** 相關之嚴重不良事件或召回時，須於 **3 個工作日內** 通知甲方，俾便甲方評估 PMDA 15/30 日海外安全通報義務。
- [ ] 雙方合作維護最新日文附帶文書及安全警示通知。

## 4. 簽署確認

| 角色 | 單位 | 代表簽章 | 日期 |
| :--- | :--- | :--- | :--- |
| 甲方 (MAH) | {{localRep}} | __________________ | {{effectiveDate}} |
| 乙方 (製造商) | {{companyName}} | __________________ | {{effectiveDate}} |
`,
  },
  {
    id: 'JP-FMR-01',
    titleZh: '日本外國製造業者登錄 (FMR) 申請資料清單與廠區圖說範本',
    titleEn: 'Japan Foreign Manufacturer Registration (FMR) Checklist',
    jurisdiction: 'JP',
    applicableJurisdictions: ['JP'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III', 'Class IV'],
    standards: ['PMD Act Article 23-2-3'],
    statutoryCitations: ['PMD Act Article 23-2-3 (外國製造業者登錄)'],
    version: 'v1.1',
    reviewCycle: '每五年更新或廠址/負責主管變更時',
    ownerRoles: 'RA 主管 / 廠務主管',
    summary: '海外製造廠進入日本市場前必備之 FMR 外國製造業者登錄申請清單，涵蓋責任主管無刑事/精神障礙聲明、製造所履歷與廠區配置圖說明。',
    auditTips: [
      'FMR 是申請日本承認/認證的前置條件，建議在產品送審前至少 3–6 個月先透過 MAH 遞件。',
      '外國製造業者登錄每 **5 年** 必須辦理更新，請提前 6 個月排程提醒。',
    ],
    relatedTemplateIds: ['TW-QMS-02', 'JP-MAH-01', 'JP-QMS-01'],
    content: `# 日本外國製造業者登錄 (FMR) 申請資料清單與廠區圖說範本

| 文件編號 | JP-FMR-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 申請製造廠 | {{companyName}} | 對應產品 | {{productName}} ({{modelNumber}}) |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 代辦 MAH | {{localRep}} |

---

## 1. 目的與適用範圍

本清單協助 **{{companyName}}** 備齊向日本厚生勞動省/PMDA 申請**外國製造業者登錄（Foreign Manufacturer Registration, FMR）** 之全套法定文件，有效期限 5 年。

## 2. FMR 必備申請文件檢核表

| 項次 | 文件名稱 | 內容重點 | 完成狀態 |
| :---: | :--- | :--- | :---: |
| 1 | FMR 申請書 | 登錄區分（一般醫材 / 滅菌 / 設計）、製造廠英文全名與門牌地址 | - [ ] |
| 2 | 責任主管 (Responsible Person) 資訊與履歷 | 姓名、職稱、工作經歷（含英文與日文翻譯） | - [ ] |
| 3 | 欠格事由聲明書 (Medical Certificate / Declaration) | 證明負責人員符合藥機法執業適格條件 | - [ ] |
| 4 | 製造所之建築與設施概要說明 | 樓層面積、潔淨室等級（如適用）、倉儲區或 SaMD 開發伺服器區圖說 | - [ ] |
| 5 | 營業執照/工廠登記證明 | 由當地主管機關核發之公司或工廠設立證明影本 | - [ ] |
| 6 | MAH 代理委任文件 | 委託 {{localRep}} 代為向 PMDA 線上系統遞交之授權說明 | - [ ] |

## 3. 紀錄保存期限與展延提醒

- [ ] 取得 FMR 登錄證（Registration No.）後，立即建檔並設定 **4.5 年後** 展延提醒。
- [ ] 若負責主管離職、公司更名或廠址遷移，須於 **30 日內** 透過 MAH 辦理變更屆出。

## 4. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.1 | {{effectiveDate}} | 建立日本 FMR 登錄申請檢核清單 | {{author}} | {{approver}} |
`,
  },
];
