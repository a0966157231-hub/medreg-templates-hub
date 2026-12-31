import { RegulatoryTemplate } from '../../types/regulatory';

export const EU_TEMPLATES: RegulatoryTemplate[] = [
  {
    id: 'EU-GSPR-01',
    titleZh: '歐盟 EU MDR Annex I 通用安全與性能要求 (GSPR) 符合性檢核表',
    titleEn: 'EU MDR Annex I General Safety and Performance Requirements (GSPR) Checklist',
    jurisdiction: 'EU',
    applicableJurisdictions: ['EU'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['EU MDR 2017/745', 'EN ISO 14971', 'EN IEC 62304', 'EN ISO 15223-1'],
    statutoryCitations: ['EU MDR (2017/745) Annex I (GSPR 1–23)'],
    version: 'v2.0',
    reviewCycle: '每次標準改版或技術變更時',
    ownerRoles: 'RA 法規主管 / 研發主管',
    summary: 'OpenRegulatory 最常被引用的核心表格之一，完整覆蓋 EU MDR Annex I 第 1 至 23 條通用安全與性能要求，支援「適用性判定、調和標準對應與受控佐證文件編號」追蹤。',
    auditTips: [
      '「不適用 (Not Applicable)」的每一條 GSPR 都必須寫明具體正當理由，不可只填 N/A。',
      'GSPR 17.2 / 17.4 針對軟體醫材 (SaMD) 與網路安全之要求為公告機構必查重點。',
      'GSPR 23 標籤與使用說明書 (IFU) 須檢查是否完整涵蓋 CE 標誌、EC REP、UDI 及 eIFU 適用條件。',
    ],
    relatedTemplateIds: ['AU-EP-01', 'EU-TF-01', 'TW-TF-01', 'US-510K-01'],
    content: `# 歐盟 EU MDR Annex I 通用安全與性能要求 (GSPR) 符合性檢核表

| 文件編號 | EU-GSPR-01 | 版本 | v2.0 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / Basic UDI-DI | {{modelNumber}} | MDR 等級 / 規則 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | EC REP / PRRC | {{localRep}} |

---

## 1. 目的與適用範圍

本檢核表逐條證明 **{{productName}}（{{modelNumber}}）** 符合歐盟醫療器材法規 **EU MDR (2017/745) Annex I** 之所有通用安全與性能要求（General Safety and Performance Requirements, GSPR 1–23）。

## 2. 法規與標準依據

- Regulation (EU) 2017/745 on Medical Devices (EU MDR) Annex I
- 調和標準與通用規範（EN ISO 14971、EN ISO 13485、EN IEC 62304、EN ISO 15223-1、EN ISO 20417）

## 3. 權責分工

- **RA 主管**：維護本檢核表、追蹤歐盟官方期刊 (OJEU) 調和標準清單更新。
- **研發/品質/臨床團隊**：提供各項測試報告、風險管理紀錄與佐證文件之精確編號與版本。

## 4. GSPR 1–23 逐條符合性對應矩陣

| 條款 | 要求摘要 | 適用性 | 採用之調和標準 / CS | 符合性佐證文件編號 | 狀態 |
| :--- | :--- | :---: | :--- | :--- | :---: |
| GSPR 1–4 | 安全性、性能、利益風險比與全面風險管理系統 | 適用 | EN ISO 14971:2019 | GL-RM-01 | - [ ] |
| GSPR 5 | 消除或降低因使用錯誤造成之風險（可用性工程） | 適用 | EN IEC 62366-1 | GL-UE-01 | - [ ] |
| GSPR 6–8 | 產品預期壽命、運輸/儲存安全及臨床效能達成 | 適用 | ISO 14971 / EN 1041 | EU-CER-01 | - [ ] |
| GSPR 10 | 化學、物理與生物特性（材質、生物相容性、毒物） | 視產品 | EN ISO 10993 系列 | [報告編號 / N/A 理由] | - [ ] |
| GSPR 11 | 感染與微生物污染控制（滅菌、清潔消毒） | 視產品 | EN ISO 11135 / 11137 | [報告編號 / N/A 理由] | - [ ] |
| GSPR 14 | 結構特性與環境互動（EMC、連接安全） | 適用 | EN IEC 60601-1-2 | [報告編號 / N/A 理由] | - [ ] |
| GSPR 15–16 | 具備診斷/量測功能與輻射防護要求 | 視產品 | EN IEC 60601 系列 | [報告編號 / N/A 理由] | - [ ] |
| GSPR 17.1–17.4 | 可程式化系統、軟體重複性、SaMD 資訊安全與硬體平台 | 適用(軟體) | EN IEC 62304 / MDCG 2019-16 | GL-SW-01 / US-CYB-01 | - [ ] |
| GSPR 18 | 主動式醫材與連接安全（電池、警報、防電擊） | 視產品 | EN IEC 60601-1 | [報告編號 / N/A 理由] | - [ ] |
| GSPR 23 | 標籤與使用說明書 (IFU)、CE 標誌、EC REP、UDI | 適用 | EN ISO 15223-1 / 20417 | IFU-EU-001 | - [ ] |

## 5. 紀錄保存期限與稽核查檢點

- 本檢核表屬 Annex II 技術文件核心內容，須保存至最後一台產品上市後 **至少 10 年**（植入式醫材為 15 年）。
- [ ] 所有引述之佐證文件均已核准簽署且版次完全對應現行技術檔案。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v2.0 | {{effectiveDate}} | 完整覆蓋 EU MDR Annex I GSPR 1–23 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'EU-TF-01',
    titleZh: 'EU MDR Annex II & Annex III 技術文件 (Technical Documentation) 總架構',
    titleEn: 'EU MDR Annex II & III Technical Documentation Master Index',
    jurisdiction: 'EU',
    applicableJurisdictions: ['EU'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['EU MDR (2017/745)', 'MDCG Guidance Series'],
    statutoryCitations: ['EU MDR Annex II (Technical Documentation)', 'EU MDR Annex III (PMS)'],
    version: 'v1.8',
    reviewCycle: '每年或設計/法規變更時',
    ownerRoles: 'RA 主管 / PRRC',
    summary: '符合歐盟公告機構 (Notified Body) 審查慣例之 Annex II & III 技術文件總目錄索引，可直接用於管理所有佐證文件與 EUDAMED 對應欄位。',
    auditTips: [
      '公告機構審查員習慣從 Annex II 總索引直接超連結跳轉，保持清晰命名規則可顯著縮短補件往返時間。',
      '確認「Basic UDI-DI」已在符合性聲明 (DoC)、技術文件與 EUDAMED 註冊資料上保持一致。',
      'Class III 與植入式產品須另行準備公開之安全與臨床性能摘要 (SSCP)。',
    ],
    relatedTemplateIds: ['EU-GSPR-01', 'TW-TF-01', 'US-510K-01', 'JP-STED-01'],
    content: `# EU MDR Annex II & Annex III 技術文件 (Technical Documentation) 總架構

| 文件編號 | EU-TF-01 | 版本 | v1.8 |
| :--- | :--- | :--- | :--- |
| 製造商 (SRN) | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / Basic UDI-DI | {{modelNumber}} | MDR 風險等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准 / PRRC | {{approver}} |
| 生效日期 | {{effectiveDate}} | EC REP (SRN) | {{localRep}} |

---

## 1. 目的與適用範圍

本文件作為 **{{productName}}（{{modelNumber}}）** 之歐盟 MDR (2017/745) 技術文件總索引，完整整合 Annex II（上市前設計、風險與驗證）與 Annex III（上市後監控與趨勢報告）。

## 2. 法規與標準依據

- EU MDR (2017/745) Article 10、Annex II、Annex III
- MDCG 2019-11（軟體分類 Rule 11）與 MDCG 2020-6（臨床證據）

## 3. 權責分工

- **PRRC / RA 主管**：確保整份技術文件與歐盟符合性聲明 (EU DoC) 保持最新且可隨時供公告機構查閱。
- **跨部門技術負責人**：維護各自負責章節之設計規格、測試報告與臨床評估文件。

## 4. Annex II & Annex III 技術文件檢核清單

| 章節 | 必備內容項目 | 對應檔案編號 | 完成 |
| :--- | :--- | :--- | :---: |
| II.1 產品描述與規格 | 預期用途、作用原理、Rule 1–22 分類理由、Basic UDI-DI、歷代版本比較 | TD-01 | - [ ] |
| II.2 製造商提供資訊 | 多語言標籤、IFU（或 eIFU 說明）、行銷宣稱清單與包裝樣稿 | TD-02 | - [ ] |
| II.3 設計與製造資訊 | 設計階段紀錄、完整製程圖、關鍵供應商與委外商清單 | TD-03 | - [ ] |
| II.4 GSPR 符合性 | EU MDR Annex I 逐條符合性檢核表與適用標準清單 | EU-GSPR-01 | - [ ] |
| II.5 利益-風險與風險管理 | ISO 14971:2019 風險管理計畫、FMEA/FTA、風險管理報告 | GL-RM-01 | - [ ] |
| II.6 產品驗證與確效 | 生物相容性、安規/EMC、軟體 (IEC 62304)、可用性 (IEC 62366)、資安 | GL-SW-01 / GL-UE-01 | - [ ] |
| II.6.1 臨床評估 | 臨床評估計畫 (CEP)、臨床評估報告 (CER)、PMCF 計畫/報告 | EU-CER-01 | - [ ] |
| III.1 PMS 監控計畫 | 主動與被動回饋蒐集、趨勢指標與警戒判定規則 | EU-PMS-01 | - [ ] |
| III.2 PMS 報告 / PSUR | Class I 備妥 PMSR；Class IIa 以上依週期更新 PSUR 並上傳 EUDAMED | EU-PSUR-01 | - [ ] |

## 5. 紀錄保存期限與稽核查檢點

- 技術文件與 EU 符合性聲明至少保存至最後一批產品投放市場後 **10 年**（植入式 15 年）。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.8 | {{effectiveDate}} | 完備 Annex II & III 技術文件索引架構 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'EU-PRRC-01',
    titleZh: 'EU MDR Article 15 法規遵循負責人 (PRRC) 委任書與職責規範',
    titleEn: 'EU MDR Article 15 PRRC Appointment Letter & Responsibilities',
    jurisdiction: 'EU',
    applicableJurisdictions: ['EU'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['EU MDR Article 15', 'MDCG 2019-7'],
    statutoryCitations: ['EU MDR (2017/745) Article 15'],
    version: 'v1.2',
    reviewCycle: '人員異動或年度審查時',
    ownerRoles: '執行長 / PRRC',
    summary: '符合 EU MDR 第 15 條與 MDCG 2019-7 指引之法規遵循負責人 (PRRC) 正式委任書、學經歷佐證檢核與五項法定核心職責授權書。',
    auditTips: [
      '必須附帶 PRRC 的學位證書與 1–4 年歐盟醫材法規/QMS 實務經歷佐證，公告機構必查。',
      '非微型/小型企業須將 PRRC 設於組織內部；微型/小型企業得長期委外，但須確保隨時可用。',
      'PRRC 姓名與聯絡資訊須同步登錄至 EUDAMED Actor 模組。',
    ],
    relatedTemplateIds: ['JP-MAH-01', 'CN-REP-01', 'UK-UKCA-01', 'AU-SPON-01'],
    content: `# EU MDR Article 15 法規遵循負責人 (PRRC) 委任書與職責規範

| 文件編號 | EU-PRRC-01 | 版本 | v1.2 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 適用產品範圍 | {{productName}} ({{modelNumber}}) |
| 產品等級 | {{deviceClass}} | 生效日期 | {{effectiveDate}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |

---

## 1. 目的與適用範圍

**{{companyName}}** 依據歐盟醫療器材法規 **EU MDR (2017/745) Article 15** 及 **MDCG 2019-7** 指引，正式指派並授權一名具備法定資格之法規遵循負責人（Person Responsible for Regulatory Compliance, PRRC）。

## 2. 法規與標準依據

- EU MDR (2017/745) Article 15
- MDCG 2019-7 (*Guidance on Article 15 regarding PRRC*)

## 3. 法定資格檢核 (Article 15(1))

- [ ] 途徑 A：具備法律、醫學、藥學、工程或其他相關科學領域大學學位/文憑 + 至少 **1 年** 歐盟醫材法規或 QMS 實務經驗。
- [ ] 途徑 B：具備至少 **4 年** 歐盟醫療器材法規或品質管理系統專業實務經驗。
- [ ] 已確認該人員不因履行法定職責而遭受公司內部任何不利處分（保障獨立性）。

## 4. PRRC 五項法定核心職責

1. **放行前合規確認**：確保產品於上市放行前，已依核准之品質管理系統完成符合性查驗。
2. **技術文件與符合性聲明維護**：確保 Annex II 技術文件與歐盟符合性聲明 (EU DoC) 已編製並持續保持最新。
3. **上市後監控義務**：確保依 Article 10(10) 執行 PMS 上市後監控計畫、趨勢分析與 PSUR 編製。
4. **警戒與通報義務**：確保依 Articles 87–91 準時完成嚴重事件、FSCA 與安全趨勢報告。
5. **臨床研究聲明**：（若執行臨床試驗）確保已簽署符合 Annex XV 第 4.1 節之安全聲明。

## 5. 紀錄保存期限與稽核查檢點

- 本委任書、PRRC 履歷、學經歷證明與繼續教育紀錄應長期保存，並於 EUDAMED 維護最新狀態。

## 6. 雙方正式簽署

| 角色 | 姓名 / 職稱 | 簽章 | 日期 |
| :--- | :--- | :--- | :--- |
| 公司法定代表人 | {{approver}} | __________________ | {{effectiveDate}} |
| 受委任 PRRC | [填入 PRRC 姓名] | __________________ | {{effectiveDate}} |
`,
  },
  {
    id: 'EU-CER-01',
    titleZh: 'EU MDR Annex XIV 臨床評估計畫與報告 (CEP/CER) 範本',
    titleEn: 'EU MDR Annex XIV Clinical Evaluation Plan & Report (CEP/CER)',
    jurisdiction: 'EU',
    applicableJurisdictions: ['EU'],
    category: 'clinical_pms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['EU MDR Annex XIV', 'MDCG 2020-5', 'MDCG 2020-6', 'MEDDEV 2.7/1 rev.4'],
    statutoryCitations: ['EU MDR (2017/745) Article 61 & Annex XIV Part A'],
    version: 'v1.5',
    reviewCycle: 'Class IIb/III 每年；其餘每 2–5 年或有新重大安全發現時',
    ownerRoles: '臨床評估專家 / 醫學事務 / RA',
    summary: '結構化歐盟臨床評估計畫 (CEP) 與報告 (CER) 架構，涵蓋等價性 (Equivalence) 嚴格評估、系統性文獻檢索方案、臨床證據評級與 PMCF 銜接。',
    auditTips: [
      'MDR 對「等同性 (Equivalence)」的技術/生物/臨床要求極嚴，必須擁有對該等同產品技術文件的完整存取權。',
      '文獻檢索條件 (PubMed/Embase/Cochrane) 必須具備「可重現性 (Reproducibility)」，清楚保留篩選數量與排除原因。',
      '評估報告撰寫人必須具備足夠臨床學經歷並附具名簽署的 CV 與利益衝突聲明 (CoI)。',
    ],
    relatedTemplateIds: ['CN-CER-01', 'EU-PMS-01', 'EU-TF-01'],
    content: `# EU MDR Annex XIV 臨床評估計畫與報告 (CEP/CER) 範本

| 文件編號 | EU-CER-01 | 版本 | v1.5 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / UDI | {{modelNumber}} | MDR 風險等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 審查週期 | 依等級 1–5 年 |

---

## 1. 目的與適用範圍

本臨床評估報告依據 **EU MDR Article 61 及 Annex XIV Part A** 執行，旨在系統性彙整並客觀評估 **{{productName}}（{{modelNumber}}）** 之臨床安全性、性能與利益-風險比，並確認是否存在尚待釐清之臨床證據缺口。

## 2. 法規與標準依據

- EU MDR (2017/745) Article 61 & Annex XIV Part A
- MDCG 2020-5（等價性評估）、MDCG 2020-6（既有產品臨床證據）、MDCG 2020-13（NB 審查範本）
- MEDDEV 2.7/1 rev. 4 評估方法學

## 3. 評估團隊與利益衝突聲明

- [ ] 主筆評估者已檢附履歷 (CV)、相關臨床領域資格證明與利益衝突聲明 (Declaration of Interest)。

## 4. 臨床評估核心章節架構

| 階段 | 關鍵執行內容 | 關鍵產出與檢核要點 | 狀態 |
| :--- | :--- | :--- | :---: |
| Stage 0: 評估範圍與計畫 (CEP) | 界定目標適應症、族群、臨床安全性能終點 (S&P Endpoints) 與當代醫療水準 (State of the Art, SOTA) | 訂定可量化臨床指標閾值 | - [ ] |
| Stage 1: 資料鑑別 | 系統性文獻檢索（PubMed / Embase）、內部上市前試驗及 PMS 數據 | 保留 PICO 檢索式與 PRISMA 篩選流程圖 | - [ ] |
| Stage 2: 資料評級 (Appraisal) | 評估方法學品質、樣本代表性與偏誤風險（高/中/低證據力分級） | 排除原因逐筆留存表格 | - [ ] |
| Stage 3: 臨床數據分析 | 整合分析是否達成預定臨床效能與可接受之併發症/風險比率 | 連結 ISO 14971 殘餘風險評估 | - [ ] |
| Stage 4: 結論與 PMCF 銜接 | 做出整體利益-風險正向結論，若有剩餘不確定性則指派至 PMCF 計畫驗證 | 明確訂定下次 CER 更新日期 | - [ ] |

## 5. 紀錄保存期限與稽核查檢點

- 每次改版皆須保留歷史版次，並與 PSUR、PMS Plan 與 Risk Management Report 保持邏輯一致。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 臨床評估主筆 | 核准主管 |
| :--- | :--- | :--- | :--- | :--- |
| v1.5 | {{effectiveDate}} | 完備 EU MDR Annex XIV CEP/CER 架構 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'EU-PMS-01',
    titleZh: 'EU MDR 上市後監控計畫 (PMS Plan)、PSUR 與警戒通報 SOP',
    titleEn: 'EU MDR Post-Market Surveillance (PMS), PSUR & Vigilance SOP',
    jurisdiction: 'EU',
    applicableJurisdictions: ['EU'],
    category: 'clinical_pms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class IIa', 'Class IIb', 'Class III'],
    standards: ['EU MDR Articles 83–91', 'MDCG 2022-21 (PSUR)', 'MDCG 2023-3'],
    statutoryCitations: ['EU MDR (2017/745) Articles 83–91 & Annex III'],
    version: 'v1.6',
    reviewCycle: '每年審查一次',
    ownerRoles: 'PRRC / QA 警戒主管',
    summary: '整合 EU MDR 主動/被動上市後監控、定期安全性更新報告 (PSUR) 更新頻率及歐盟嚴重事件警戒通報（2/10/15 日法定時限）。',
    auditTips: [
      '歐盟對「嚴重公共衛生威脅」通報時限僅 **2 日**，務必於組織內建立假日緊急連絡網。',
      'PSUR 頻率：Class IIa 每 **2 年**；Class IIb / III **每年** 更新並納入銷售量估計與使用母數分析。',
      '善用 EUDAMED 或 BEUDAMED 定期檢索同類產品安全警訊與召回趨勢作為外部輸入。',
    ],
    relatedTemplateIds: ['TW-PMS-01', 'US-PMS-01', 'UK-PMS-01', 'EU-CER-01'],
    content: `# EU MDR 上市後監控計畫 (PMS Plan)、PSUR 與警戒通報 SOP

| 文件編號 | EU-PMS-01 | 版本 | v1.6 |
| :--- | :--- | :--- | :--- |
| 製造商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / Basic UDI-DI | {{modelNumber}} | MDR 風險等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准 / PRRC | {{approver}} |
| 生效日期 | {{effectiveDate}} | EC REP | {{localRep}} |

---

## 1. 目的與適用範圍

本程序規範 **{{productName}}（{{modelNumber}}）** 在歐盟市場之主動與被動上市後監控（PMS）、定期安全性更新報告（PSUR）、趨勢分析以及法定警戒通報作業（Vigilance）。

## 2. 法規與標準依據

- EU MDR (2017/745) Articles 83–91 & Annex III
- MDCG 2022-21（Guidance on Periodic Safety Update Report）
- MDCG 2023-3（Vigilance Terms and Concepts）

## 3. 歐盟警戒通報法定時限 (Article 87)

| 事件類別 | 通報定義 | 法定通報時限（知悉後起算） |
| :--- | :--- | :--- |
| 嚴重公共衛生威脅 | 可能導致死亡或嚴重惡化並具廣泛緊急影響之事件 | **立即，不得遲於 2 日** |
| 死亡或未預期嚴重惡化 | 直接或間接導致病患死亡或未預期之健康狀態嚴重惡化 | **立即，不得遲於 10 日** |
| 其他嚴重事件 | 導致住院、功能受損或需醫療介入避免永久傷害 | **立即，不得遲於 15 日** |
| 趨勢報告 (Article 88) | 非嚴重事件或預期副作用之頻率/嚴重度出現統計顯著上升 | 依內部閾值判定後即時通報 |

## 4. PSUR / PMSR 報告產出週期檢核

- [ ] **Class I**：維護 Post-Market Surveillance Report (PMSR)，遇重大變化或要求時更新。
- [ ] **Class IIa**：至少 **每 2 年** 產出一份 PSUR 並納入技術文件。
- [ ] **Class IIb / Class III**：至少 **每年** 產出一份 PSUR；Class III 與植入式產品須提交予公告機構審查。
- [ ] 監控資料來源涵蓋：客訴系統、EUDAMED/MAUDE 公開資料庫、學術文獻、客戶意見調查及 PMCF 研究。

## 5. 紀錄保存期限與稽核查檢點

- 所有警戒報告 (MIR)、現場安全矯正行動 (FSCA)、現場安全通知 (FSN) 及 PSUR 至少保存 **10 年**（植入式 15 年）。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 (PRRC) |
| :--- | :--- | :--- | :--- | :--- |
| v1.6 | {{effectiveDate}} | 確立 EU MDR 2/10/15 日警戒與 PSUR 循環 | {{author}} | {{approver}} |
`,
  },
];
