import { RegulatoryTemplate } from '../../types/regulatory';

export const OTHER_MARKETS_TEMPLATES: RegulatoryTemplate[] = [
  {
    id: 'CA-MDSAP-01',
    titleZh: 'MDSAP 五國單一稽核計畫 (美/加/日/澳/巴) QMS 差異對應程序書',
    titleEn: 'MDSAP Audit Model QMS Mapping Procedure (US/CA/JP/AU/BR)',
    jurisdiction: 'CA',
    applicableJurisdictions: ['CA', 'US', 'JP', 'AU'],
    category: 'qms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class II', 'Class III', 'Class IV'],
    standards: ['ISO 13485:2016', 'MDSAP Audit Model'],
    statutoryCitations: ['Canada SOR/98-282 (CMDR)', 'MDSAP AU P0002'],
    version: 'v1.3',
    reviewCycle: '每年監督稽核前',
    ownerRoles: 'QA 主管 / 多國法規主管',
    summary: '一張 MDSAP 證書一次涵蓋美國、加拿大（強制要求）、日本、澳洲與巴西五大主管機關的 QMS 差異核對流程。',
    auditTips: [
      '加拿大 Class II–IV 強制要求有效 MDSAP 證書，無此證書無法取得或維持 MDL 許可證。',
      'MDSAP 稽核採「過程導向 (Process Approach)」並使用嚴格的 1–5 級不符合項評分，4–5 級將直接觸發主管機關通知。',
    ],
    relatedTemplateIds: ['US-QMSR-01', 'JP-QMS-01', 'AU-EP-01', 'GL-QMS-01'],
    content: `# MDSAP 五國單一稽核計畫 QMS 差異對應程序書

| 文件編號 | CA-MDSAP-01 | 版本 | v1.3 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / UDI | {{modelNumber}} | 適用等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 當地代表 | {{localRep}} |

---

## 1. 目的與適用範圍

本程序將 **{{companyName}}** 之 ISO 13485:2016 品質系統對應至 **MDSAP（Medical Device Single Audit Program）** 稽核模型之七大核心過程與五國法規特定要求（美、加、日、澳、巴）。

## 2. MDSAP 稽核過程與五國差異矩陣

| 核心稽核過程 | 涵蓋重點 | 加拿大 (CMDR) 特定補強 | 檢核 |
| :--- | :--- | :--- | :---: |
| Process 1: 管理 (Management) | 品質政策、管理審查、資源 | 確認已指定合格的加拿大法定代表/聯絡人 | - [ ] |
| Process 2: 上市授權與設施註冊 | 註冊有效性與變更申報 | MDL / MDEL 有效性、年度續證 (Nov 1 前) | - [ ] |
| Process 3: 量測、分析與改善 | 客訴、內稽、CAPA、不良通報 | 強制性問題通報 (10 日 / 30 日) 與召回通知 | - [ ] |
| Process 4: 警戒與召回 | 現場安全通報與國家時限 | 同步追蹤美 (eMDR)、日 (PMDA)、澳 (TGA) | - [ ] |
| Process 5: 設計與開發 | 設計輸入/輸出、風險、V&V | 完整保存設計變更與軟體確認紀錄 | - [ ] |
| Process 6: 生產與服務管制 | 特殊製程、滅菌、放行 | 紀錄保存至少達產品預期壽命且 ≥ 2 年 | - [ ] |
| Process 7: 採購 | 關鍵供應商評鑑與品質協議 | 明確定義委外測試/雲端/代工廠責任 | - [ ] |

## 3. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.3 | {{effectiveDate}} | 建立 MDSAP 五國單一稽核對應矩陣 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'CA-MDL-01',
    titleZh: '加拿大 Health Canada Class II–IV 醫療器材許可證 (MDL) 申請技術摘要',
    titleEn: 'Health Canada Class II–IV Medical Device Licence (MDL) Application Summary',
    jurisdiction: 'CA',
    applicableJurisdictions: ['CA'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class II', 'Class III', 'Class IV'],
    standards: ['CMDR SOR/98-282', 'IMDRF ToC', 'MDSAP'],
    statutoryCitations: ['Medical Devices Regulations (SOR/98-282) Sections 26–32'],
    version: 'v1.1',
    reviewCycle: '送審前及每年續證時',
    ownerRoles: 'RA 主管',
    summary: '整理加拿大衛生部 (Health Canada) MDL 許可證新申請與續證所需之 IMDRF ToC 檔案架構、MDSAP 證書核對及英/法雙語標示要求。',
    auditTips: [
      '確認「MDSAP 證書有效」且已正確包含目標產品與製造廠址，否則申請將直接退件。',
      '非專業用戶或一般市場銷售之標籤與 IFU 須提供英文與法文雙語版本。',
    ],
    relatedTemplateIds: ['CA-MDSAP-01', 'US-510K-01', 'EU-TF-01'],
    content: `# 加拿大 Health Canada MDL 申請技術摘要

| 文件編號 | CA-MDL-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 | {{modelNumber}} | 加拿大分級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 經銷/進口商 (MDEL) | {{localRep}} |

---

## 1. MDL 申請文件檢核表

- [ ] **MDL 申請表 (New Medical Device Licence Application)** 與費用繳納憑證
- [ ] **有效 MDSAP 品質系統證書**（涵蓋 Class II–IV 與完整產品製造地）
- [ ] **安全與有效性證明 (Safety & Effectiveness Standards)**：Class III/IV 依 IMDRF ToC 檢附完整測試報告、風險管理與臨床證據
- [ ] **英/法雙語標籤與使用說明書 (Labeling & IFU)**：符合 CMDR Sections 21–23
- [ ] **重大不良事件通報流程**：死亡/嚴重惡化 10 日內初報；其他潛在嚴重事件 30 日內初報

## 2. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.1 | {{effectiveDate}} | 建立加拿大 MDL 送審檢核摘要 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'UK-UKCA-01',
    titleZh: '英國 MHRA UKCA 符合性聲明 (DoC) 與英國負責人 (UKRP) 委任書',
    titleEn: 'UK MHRA UKCA Declaration of Conformity & UKRP Mandate',
    jurisdiction: 'UK',
    applicableJurisdictions: ['UK'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['UK MDR 2002', 'BS EN ISO 13485'],
    statutoryCitations: ['UK Medical Devices Regulations 2002 (SI 2002 No 618)'],
    version: 'v1.2',
    reviewCycle: '證書異動或法規過渡期檢討時',
    ownerRoles: 'RA 主管 / 法定代表人',
    summary: '提供海外製造商進入大不列顛 (Great Britain) 市場必備之英國負責人 (UKRP) 正式授權條款與 UKCA 符合性聲明 (DoC) 標準範本。',
    auditTips: [
      '所有非英國設立之製造商在 MHRA 完成註冊前，必須先委任一位於英國境內註冊營業之 UKRP。',
      '確認 CE 過渡期資格與長遠 UKCA 認證規劃，並標記英國負責人地址於產品標示上。',
    ],
    relatedTemplateIds: ['EU-PRRC-01', 'UK-PMS-01', 'AU-SPON-01'],
    content: `# 英國 MHRA UKCA 符合性聲明 (DoC) 與英國負責人 (UKRP) 委任書

| 文件編號 | UK-UKCA-01 | 版本 | v1.2 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 | {{modelNumber}} | 英國分類 | {{deviceClass}} |
| 生效日期 | {{effectiveDate}} | 英國負責人 (UKRP) | {{localRep}} |

---

## 1. UKCA 符合性聲明 (Declaration of Conformity)

本公司 **{{companyName}}** 謹此聲明，產品 **{{productName}}（型號：{{modelNumber}}）** 符合英國《Medical Devices Regulations 2002 (SI 2002 No 618, as amended)》之所有適用基本要求（Essential Requirements）。

- **風險分類**：{{deviceClass}}
- **英國負責人 (UKRP)**：{{localRep}}
- **適用英國指定標準 (Designated Standards)**：BS EN ISO 13485、BS EN ISO 14971、BS EN IEC 62304（如適用）
- **核准簽署人**：{{approver}}　｜　日期：{{effectiveDate}}

## 2. UKRP 英國負責人核心授權範圍檢核

- [ ] 確保製造商已編製符合英國法規之技術文件與符合性聲明。
- [ ] 代表製造商向 **MHRA Device Registration** 系統完成產品登錄與更新。
- [ ] 隨時備妥技術文件供 MHRA 要求時調閱，並協助執行不良事件與 FSCA 通報。
- [ ] 若 UKRP 發現製造商違反法規義務且未改善，具法定權利終止委託並通報 MHRA。
`,
  },
  {
    id: 'UK-PMS-01',
    titleZh: '英國 MHRA 2025 上市後監控 (UK PMS Regulations) 遵循程序書',
    titleEn: 'UK MHRA 2025 Post-Market Surveillance (PMS) Compliance SOP',
    jurisdiction: 'UK',
    applicableJurisdictions: ['UK'],
    category: 'clinical_pms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['UK PMS Regulations 2024 (effective June 2025)'],
    statutoryCitations: ['The Medical Devices (Post-market Surveillance Requirements) (Amendment) (Great Britain) Regulations 2024'],
    version: 'v1.1',
    reviewCycle: '每年審查一次',
    ownerRoles: 'QA / UKRP / 安全監視主管',
    summary: '因應 2025 年 6 月於大不列顛正式生效之 UK PMS 新規，整合 PMS 計畫、2/10/15 日嚴重事件通報與 PSUR / 趨勢報告週期。',
    auditTips: [
      '英國 2025 PMS 新制與歐盟 MDR 高度趨同，但將部分通報管道與細節獨立歸屬 MHRA MORE 系統。',
      '確認 Class IIa 每 2 年、Class IIb/III 每年產出符合英國格式之 PSUR。',
    ],
    relatedTemplateIds: ['EU-PMS-01', 'TW-PMS-01', 'US-PMS-01'],
    content: `# 英國 MHRA 2025 上市後監控 (UK PMS) 遵循程序書

| 文件編號 | UK-PMS-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 | {{modelNumber}} | 英國分類 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | UKRP | {{localRep}} |

---

## 1. 法規與適用時程

本程序符合 2025 年 6 月起生效之英國 **Medical Devices (Post-market Surveillance Requirements) Regulations**，適用於投放至大不列顛 (GB) 市場之 **{{productName}}**。

## 2. MHRA 警戒通報時限矩陣

| 事件等級 | 報告時限 | 通報系統 |
| :--- | :--- | :--- |
| 嚴重公共衛生威脅 | 知悉後 **2 日內** | MHRA MORE 系統 |
| 死亡或未預期嚴重惡化 | 知悉後 **10 日內** | MHRA MORE 系統 |
| 其他嚴重事件 | 知悉後 **15 日內** | MHRA MORE 系統 |
| 趨勢報告 (Trend Report) | 偵測到頻率或嚴重度顯著增加時即時通報 | MHRA MORE 系統 |

## 3. 核心 PMS 文件產出檢核

- [ ] 建立並維護專屬 GB 市場之 PMS Plan。
- [ ] Class I / A & B 定期維護 PMSR（至少每 3 年更新）。
- [ ] Class IIa 每 2 年、Class IIb/III 每年產出 PSUR 並備供 MHRA 與 UKRP 查閱。
- [ ] 現場安全通知 (FSN) 發布前經 MHRA 通知與審閱程序。
`,
  },
  {
    id: 'AU-EP-01',
    titleZh: '澳洲 TGA 基本原則 (Essential Principles) 符合性檢核表',
    titleEn: 'Australia TGA Essential Principles Compliance Checklist',
    jurisdiction: 'AU',
    applicableJurisdictions: ['AU'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['TGA Regulations 2002 Schedule 1', 'ISO 14971', 'IEC 62304'],
    statutoryCitations: ['Therapeutic Goods (Medical Devices) Regulations 2002 — Schedule 1 (EP 1–15)'],
    version: 'v1.2',
    reviewCycle: '每次產品變更或法規更新時',
    ownerRoles: 'RA 主管 / Australian Sponsor',
    summary: '對應澳洲 TGA 醫療器材基本原則 (EP 1–15) 之逐條檢核表，特別涵蓋 EP 12.1（軟體與網路安全）與 EP 13（澳洲標示與 Sponsor 資訊）。',
    auditTips: [
      '與 EU MDR GSPR 高度相似，可沿用歐盟技術文件證據但須明確轉換條款編號至 TGA EP 1–15。',
      'EP 12.1 對軟體型醫材 (Software-based Medical Devices) 之版本揭露、資料備份與資安更新要求明確。',
    ],
    relatedTemplateIds: ['EU-GSPR-01', 'AU-SPON-01', 'CA-MDSAP-01'],
    content: `# 澳洲 TGA 基本原則 (Essential Principles) 符合性檢核表

| 文件編號 | AU-EP-01 | 版本 | v1.2 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 | {{modelNumber}} | TGA 等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 澳洲 Sponsor | {{localRep}} |

---

## 1. Essential Principles (EP 1–15) 對應檢核矩陣

| 條款 | 澳洲基本原則摘要 | 適用性 | 佐證文件 / 標準 | 狀態 |
| :--- | :--- | :---: | :--- | :---: |
| EP 1–6 | 安全設計、利益-風險比、適用預期用途、運輸/儲存防護 | 適用 | ISO 14971 / GL-RM-01 | - [ ] |
| EP 7–8 | 化學/物理/生物性質與感染及微生物污染控制 | 視產品 | ISO 10993 / 滅菌確效 | - [ ] |
| EP 9–11 | 結構特性、量測功能與輻射防護 | 視產品 | IEC 60601 系列 | - [ ] |
| EP 12 / 12.1 | 主動式醫材、可程式化軟體生命週期、網路安全與版本揭露 | 適用(軟體) | IEC 62304 / US-CYB-01 | - [ ] |
| EP 13 | 產品標籤、英文 IFU 及 **澳洲 Sponsor 名稱與聯絡方式** | 適用 | IFU-AU-001 | - [ ] |
| EP 14 | 臨床證據 (Clinical Evidence) 符合性要求 | 適用 | EU-CER-01 / 臨床報告 | - [ ] |
| EP 15 | IVD 體外診斷試劑分析與臨床性能 | 視產品 | IVD 性能報告 | - [ ] |

## 2. 紀錄保存期限與核准簽核

- 相關佐證檔案須保存至停產後至少 5 年（植入式 15 年）。
- 核准主管：{{approver}}　｜　日期：{{effectiveDate}}
`,
  },
  {
    id: 'AU-SPON-01',
    titleZh: '澳洲 TGA Sponsor 協議書與 ARTG 登錄技術摘要',
    titleEn: 'Australia TGA Sponsor Agreement & ARTG Inclusion Summary',
    jurisdiction: 'AU',
    applicableJurisdictions: ['AU'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['Therapeutic Goods Act 1989', 'Comparable Overseas Regulator Evidence'],
    statutoryCitations: ['Therapeutic Goods Act 1989 Chapter 4 (ARTG)'],
    version: 'v1.1',
    reviewCycle: '證書變更或年度審查時',
    ownerRoles: 'RA / 法務 / Australian Sponsor',
    summary: '協助海外製造商與澳洲當地 Sponsor 簽訂權責協議並加速以海外認可證書（EU MDR / FDA / MDSAP）完成 ARTG 登錄。',
    auditTips: [
      '澳洲 TGA 嚴重事件通報時限：公衛威脅 **48 小時**、死亡/嚴重傷害 **10 日**、其他潛在嚴重事件 **30 日**。',
      '確認海外比對監管機構 (Comparable Overseas Regulator) 證書尚未過期且品項完全吻合。',
    ],
    relatedTemplateIds: ['AU-EP-01', 'JP-MAH-01', 'UK-UKCA-01'],
    content: `# 澳洲 TGA Sponsor 協議書與 ARTG 登錄技術摘要

| 文件編號 | AU-SPON-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 海外製造商 | {{companyName}} | 澳洲 Sponsor | {{localRep}} |
| 產品名稱 / 型號 | {{productName}} ({{modelNumber}}) | TGA 等級 | {{deviceClass}} |
| 生效日期 | {{effectiveDate}} | 核准主管 | {{approver}} |

---

## 1. ARTG 登錄途徑與海外認可證書檢核

- [ ] **EU MDR / CE 證書**（由認可公告機構核發）
- [ ] **US FDA 510(k) / De Novo / PMA**（含 QMS / MDSAP 佐證）
- [ ] **Health Canada MDL / Japan PMDA Shonin**（視等級適用）
- [ ] 已備妥符合澳洲要求之 \`AU-EP-01\` 基本原則檢核表與 GMDN 代碼

## 2. 不良事件通報與 Sponsor 權責分工

| 事件等級 | TGA 法定通報時限 | 負責主體 |
| :--- | :--- | :--- |
| 嚴重公衛威脅 (Serious Threat) | 知悉後 **48 小時內** | 澳洲 Sponsor ({{localRep}}) |
| 死亡或嚴重健康惡化 | 知悉後 **10 日內** | 澳洲 Sponsor |
| 再次發生可能導致死亡/嚴重傷害之事件 | 知悉後 **30 日內** | 澳洲 Sponsor |

- [ ] 雙方確認可於 TGA 要求後 **20 個工作日內** 提供完整技術文件與測試證據。
- [ ] 產品標示已完整列示 {{localRep}} 名稱與澳洲境內地址。
`,
  },
];
