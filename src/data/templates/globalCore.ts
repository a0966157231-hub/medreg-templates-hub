import { RegulatoryTemplate } from '../../types/regulatory';

export const GLOBAL_CORE_TEMPLATES: RegulatoryTemplate[] = [
  {
    id: 'GL-QMS-01',
    titleZh: 'ISO 13485:2016 全球通用主品質手冊與文件/紀錄管制 SOP',
    titleEn: 'ISO 13485:2016 Global Master Quality Manual & Document Control SOP',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'qms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['ISO 13485:2016'],
    statutoryCitations: ['ISO 13485:2016 Clauses 4.1–8.5'],
    version: 'v3.0',
    reviewCycle: '每年管理審查時',
    ownerRoles: '管理代表 / 品質保證 (QA) 主管',
    summary: '多國布局最推薦的「單一母系統」核心品質手冊！涵蓋組織架構、品質政策、文件版控、紀錄保存與外包製程管制，可無縫疊加各國法規增補檔。',
    auditTips: [
      '避免過度複雜的紙本官僚流程：如 OpenRegulatory 強調的精簡原則，每個 SOP 應貼近團隊實際開發與發布工具（如 Git/Jira/eQMS）。',
      '若排除 ISO 13485 任何條款（如 7.5.5 滅菌或 7.5.7 特殊製程），必須在手冊明確記載「不適用理由」。',
    ],
    relatedTemplateIds: ['TW-QMS-01', 'US-QMSR-01', 'JP-QMS-01', 'CN-GMP-01'],
    content: `# ISO 13485:2016 全球通用主品質手冊與文件/紀錄管制 SOP

| 文件編號 | GL-QMS-01 | 版本 | v3.0 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 核心產品 | {{productName}} ({{modelNumber}}) |
| 產品風險等級 | {{deviceClass}} | 編製人員 | {{author}} |
| 核准主管 | {{approver}} | 生效日期 | {{effectiveDate}} |

---

## 1. 品質政策與範圍宣言

**{{companyName}}** 承諾依據 **ISO 13485:2016** 建立、維持並持續改進全球通用醫療器材品質管理系統，確保 **{{productName}}（{{modelNumber}}）** 持續符合病患安全、臨床有效性以及目標市場（TW / US / EU / JP / CN / CA / UK / AU）之法規要求。

## 2. QMS 文件階層架構

1. **一階文件 (Level 1)**：品質手冊 (QM) 與品質政策/品質目標
2. **二階文件 (Level 2)**：跨部門標準作業程序 (SOP) 與各國法規增補檔（Addendum）
3. **三階文件 (Level 3)**：作業指導書 (WI)、檢驗規範、軟體編碼與驗證協議
4. **四階文件 (Level 4)**：受控表單、品質紀錄、設計歷史檔案 (DHF) 與醫療器材檔案 (MDF)

## 3. ISO 13485 條款與母系統程序對照表

| 章節 | 主題 | 對應受控文件 | 各國疊加增補檔 |
| :--- | :--- | :--- | :--- |
| 4.1–4.2 | 總要求、MDF、文件/紀錄管制 | GL-QMS-01 | TW-QMS-01 / US-QMSR-01 |
| 5.1–5.6 | 管理責任、管理代表、管理審查 | GL-AUD-01 | EU-PRRC-01 |
| 6.1–6.4 | 人員資格、基礎設施與工作環境 | SOP-HR-01 | CN-GMP-01 |
| 7.1–7.3 | 風險管理、設計管制與軟體生命週期 | GL-RM-01 / GL-SW-01 | TW-AI-01 / US-AI-01 |
| 7.4–7.6 | 採購/供應商管理、生產放行、儀校 | SOP-PUR-01 | JP-MAH-01 / AU-SPON-01 |
| 8.1–8.5 | 客訴、警戒通報、內稽、CAPA | GL-CAPA-01 | TW-PMS-01 / US-PMS-01 / EU-PMS-01 |

## 4. 文件與電子紀錄管制原則 (ALCOA+)

- [ ] 所有受控文件具備唯一編號、版次、編製/審查/核准簽章及生效日期。
- [ ] 作廢版本明確標記「作廢/OBSOLETE」並立即移離作業現場，防止誤用。
- [ ] 電子紀錄採用 Git / eQMS 存取權限控管、稽核軌跡 (Audit Trail) 與每日異地備份。
- [ ] 紀錄保存期限採「所有目標市場之最嚴格規定」（建議至少保存至產品退市或效期後 **10 年**）。

## 5. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v3.0 | {{effectiveDate}} | 發布全球通用 ISO 13485:2016 主品質手冊 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'GL-RM-01',
    titleZh: 'ISO 14971:2019 醫材風險管理計畫、FMEA 風險矩陣與風險管理報告',
    titleEn: 'ISO 14971:2019 Risk Management Plan, FMEA Matrix & Report',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'risk_usability',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['ISO 14971:2019', 'ISO/TR 24971:2020'],
    statutoryCitations: ['ISO 14971:2019 Clauses 4–10'],
    version: 'v2.1',
    reviewCycle: '每次設計變更、軟體發布或 PMS 新危害發生時',
    ownerRoles: '風險管理負責人 / R&D / 臨床 / QA',
    summary: '全球所有法規體系共通的核心文件！內含嚴重度 (S) × 機率 (P) 可接受性準則矩陣、FMEA 危害分析範例表以及整體殘餘風險利益評估結論。',
    auditTips: [
      '絕對不可透過「單純加上使用說明書警語 (Information for Safety)」就將高風險降級為可接受，必須優先採行固有安全設計與防護措施。',
      '每一項風險控制措施都必須有「① 實施驗證」與「② 有效性驗證」兩份追溯紀錄。',
      '上市後監控 (PMS) 數據必須定期回饋更新本風險管理檔案。',
    ],
    relatedTemplateIds: ['GL-SW-01', 'GL-UE-01', 'EU-GSPR-01', 'TW-TF-01'],
    content: `# ISO 14971:2019 醫材風險管理計畫、FMEA 風險矩陣與報告

| 文件編號 | GL-RM-01 | 版本 | v2.1 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / 版本 | {{modelNumber}} | 風險等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 適用範圍 | 全球全市場 |

---

## 1. 目的與適用範圍

本文件依據 **ISO 14971:2019** 定義 **{{productName}}（{{modelNumber}}）** 全生命週期之風險管理政策、可接受準則、危害識別 (FMEA)、風險控制措施驗證與上市後回饋機制。

## 2. 風險矩陣與可接受準則定義

- **嚴重度 (Severity, S)**：1 (可忽略) / 2 (輕微) / 3 (中度) / 4 (嚴重) / 5 (災難性/死亡)
- **發生機率 (Probability, P)**：1 (極罕見) / 2 (罕見) / 3 (偶爾) / 4 (可能) / 5 (頻繁)
- **風險評級 (RPN = S × P)**：
  - **1–4（低風險 / 綠色）**：廣泛可接受（Broadly Acceptable）
  - **5–12（中風險 / 黃色）**：須實施風險控制將風險降至最低合理可行（ALARP）
  - **15–25（高風險 / 紅色）**：不可接受（Unacceptable），除非利益-風險分析證實臨床利益大於殘餘風險

## 3. 危害分析與 FMEA 風險控制追蹤表

| 風險 ID | 危害情境 | 潛在傷害 | 初始 S×P | 風險控制措施 (優先順序) | 驗證報告 | 殘餘 S×P |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| RM-001 | 系統/軟體輸出偽陰性結果 | 延誤診斷與治療 | 4 × 3 = 12 | ① 設信賴度閾值警報；② IFU 明確標示輔助判讀 | VER-012 | 4 × 1 = 4 |
| RM-002 | 未授權存取或資料竄改 | 誤判或個資外洩 | 4 × 3 = 12 | TLS 1.3 加密、RBAC 權限控管、數位簽章 | US-CYB-01 | 4 × 1 = 4 |
| RM-003 | 使用者誤解操作介面指標 | 臨床處置錯誤 | 3 × 3 = 9 | 可用性工程介面重構與高辨識度色彩警告 | GL-UE-01 | 3 × 1 = 3 |

## 4. 整體殘餘風險評價與結論

- [ ] 所有個別風險控制措施已完成實施驗證與有效性驗證。
- [ ] 已評估新控制措施是否引入「衍生新風險」。
- [ ] 結論：**整體殘餘風險判定為可接受**，預期臨床利益明確大於殘餘風險。

## 5. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v2.1 | {{effectiveDate}} | 發布 ISO 14971:2019 完整風險管理架構 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'GL-SW-01',
    titleZh: 'IEC 62304 醫材軟體生命週期開發計畫、架構設計與 SOUP 清單',
    titleEn: 'IEC 62304 Software Development Plan, Architecture & SOUP List',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'software_ai',
    deviceTypes: ['active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['IEC 62304:2006+A1:2015', 'IEC 82304-1'],
    statutoryCitations: ['IEC 62304 Clauses 5–9'],
    version: 'v2.0',
    reviewCycle: '每個主要軟體版本發布前',
    ownerRoles: '軟體架構主管 / QA / RA',
    summary: '專為 SaMD 與內嵌韌體團隊打造之 IEC 62304 實戰文件，涵蓋軟體安全分類 (Class A/B/C)、SDLC 分支管理、需求追溯矩陣與 SOUP 第三方套件管理表。',
    auditTips: [
      '「需求 → 架構 → 單元/整合/系統測試 → 風險控制」的雙向追溯性 (Traceability) 是稽核員必抽項目。',
      '所有開源套件（如 Python/npm/C++ 函式庫）皆屬於 **SOUP**，須完整列出版本、功能、已知異常與安全影響。',
    ],
    relatedTemplateIds: ['TW-AI-01', 'US-AI-01', 'US-CYB-01', 'GL-RM-01'],
    content: `# IEC 62304 醫材軟體生命週期開發計畫與 SOUP 清單

| 文件編號 | GL-SW-01 | 版本 | v2.0 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 軟體產品名稱 | {{productName}} |
| 軟體版本 | {{modelNumber}} | 安全分類 (A/B/C) | Class B（依風險判定） |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 適用範圍 | 全球全市場 |

---

## 1. 軟體安全分類判定 (IEC 62304 Clause 4.3)

- [ ] **Class A**：軟體失效不可能造成任何傷害。
- [ ] **Class B**：可能造成非嚴重傷害（多數輔助判讀 SaMD 歸於此級）。
- [ ] **Class C**：可能導致死亡或嚴重傷害。

## 2. 軟體開發與驗證流程 (SDLC) 檢核

| 階段 | 對應 IEC 62304 條款 | 執行工具 / 產出紀錄 | 完成 |
| :--- | :--- | :--- | :---: |
| 軟體開發計畫 | 5.1 | Git 工作流、CI/CD 門檻、Code Review 規則 | - [ ] |
| 軟體需求分析 | 5.2 | SRS 需求清單（含功能、性能、資安與 UI 需求） | - [ ] |
| 軟體架構與細部設計 | 5.3 / 5.4 | 系統架構圖、API 規格、模組邊界與風險隔離 | - [ ] |
| 驗證與系統測試 | 5.5–5.7 | 單元測試報告、整合測試、系統驗證報告 | - [ ] |
| 發布與組態管理 | 5.8 / 8.x | Release Note、SHA-256 雜湊、已知異常清單 (Known Anomalies) | - [ ] |

## 3. SOUP（不明來源軟體 / 第三方開源套件）管制清單

| 套件名稱 | 鎖定版本 | 用途與功能 | 來源官網 | 已知異常 / CVE 評估 |
| :--- | :--- | :--- | :--- | :--- |
| [例：PyTorch / ONNX Runtime] | [2.x.x] | AI 模型推論引擎 | github.com/... | 無已知影響臨床輸出之重大異常 |
| [例：PostgreSQL] | [16.x] | 加密紀錄儲存 | postgresql.org | 定期套用次版本安全修補 |

## 4. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v2.0 | {{effectiveDate}} | 確立 IEC 62304 開發計畫與 SOUP 清單 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'GL-UE-01',
    titleZh: 'IEC 62366-1 可用性工程檔案 (UEF) 與危害相關使用情境分析',
    titleEn: 'IEC 62366-1 Usability Engineering File & Hazard-Related Use Scenarios',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'risk_usability',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['IEC 62366-1:2015+A1:2020', 'FDA Human Factors Guidance'],
    statutoryCitations: ['IEC 62366-1 Clauses 5.1–5.9'],
    version: 'v1.2',
    reviewCycle: 'UI/操作介面重大改版前',
    ownerRoles: 'UX/UI 設計主管 / 臨床 / QA',
    summary: '定義預期使用者與使用環境規格、鑑別「危害相關使用情境 (HRUS)」，並提供形成性/總結性可用性驗證計畫骨架。',
    auditTips: [
      'FDA 與 EU MDR 皆要求「總結性驗證 (Summative Evaluation)」必須由至少 **15 名** 代表性預期使用者參與（每類使用者組別）。',
      '評估重點不是「操作順不順手」，而是「是否發生可能導致病患傷害的使用錯誤 (Use Error)」。',
    ],
    relatedTemplateIds: ['GL-RM-01', 'EU-GSPR-01', 'US-510K-01'],
    content: `# IEC 62366-1 可用性工程檔案 (UEF) 與使用情境分析

| 文件編號 | GL-UE-01 | 版本 | v1.2 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / 介面版次 | {{modelNumber}} | 風險等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 適用範圍 | 全球全市場 |

---

## 1. 使用規格書 (Use Specification)

- **預期醫療用途**：[填入]
- **目標病患族群**：[年齡、病況、特殊限制]
- **預期使用者輪廓**：[例：專科醫師、放射師、護理師或居家病患]
- **預期使用環境**：[醫院診間、急診、加護病房或居家低光源環境]

## 2. 危害相關使用情境 (Hazard-Related Use Scenarios, HRUS) 分析表

| HRUS ID | 關鍵操作任務 | 潛在使用錯誤 (Use Error) | 關聯風險 ID | 介面防護措施 | 驗證方式 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| US-01 | 登入與病患資料確認 | 選錯病患影像造成誤判 | RM-001 | 強制雙欄位顯示姓名+病歷號 | 總結性實測 |
| US-02 | 檢視警示與報告輸出 | 忽略系統低信心度提示 | RM-003 | 高對比警告橫幅與確認對話框 | 總結性實測 |

## 3. 總結性驗證 (Summative Evaluation) 檢核清單

- [ ] 受試者符合目標使用者輪廓且未參與產品內部開發（建議每組 ≥ 15 人）。
- [ ] 測試場景模擬真實臨床光線、噪音與工作干擾。
- [ ] 記錄所有「使用錯誤 (Use Error)」、「差點錯誤 (Close Call)」與「操作困難 (Operational Difficulty)」。
- [ ] 確認殘餘使用風險已同步更新至 \`GL-RM-01\`。
`,
  },
  {
    id: 'GL-AUD-01',
    titleZh: 'ISO 13485 內部稽核計畫、查檢表與管理審查會議紀錄範本',
    titleEn: 'ISO 13485 Internal Audit Program & Management Review Minutes',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'rep_audit',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['ISO 13485:2016 5.6 / 8.2.4'],
    statutoryCitations: ['ISO 13485:2016 Clauses 5.6 & 8.2.4', '21 CFR 820.35 (QMSR)'],
    version: 'v1.4',
    reviewCycle: '每年至少執行一次完整循環',
    ownerRoles: '管理代表 / QA 主管 / 內稽員',
    summary: '含年度內部稽核排程、各條款抽樣重點與法定 12 項管理審查輸入/輸出會議紀錄表格，滿足所有外部認證機構與 FDA QMSR 查廠要求。',
    auditTips: [
      '內部稽核員「不得稽核自己負責的工作」（確保客觀與獨立性）。',
      '2026 年 FDA QMSR 生效後，內部稽核報告與管理審查紀錄皆須隨時準備供美國查廠檢閱。',
    ],
    relatedTemplateIds: ['GL-QMS-01', 'GL-CAPA-01', 'US-QMSR-01'],
    content: `# ISO 13485 內部稽核計畫與管理審查會議紀錄範本

| 文件編號 | GL-AUD-01 | 版本 | v1.4 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 核心產品 | {{productName}} ({{modelNumber}}) |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 週期 | 每年至少 1 次 |

---

## 1. 年度內部稽核排程與獨立性查核

| 稽核範圍 / 條款 | 受稽部門 | 預計月份 | 指派稽核員（確認非本科室） | 發現項數 |
| :--- | :--- | :---: | :--- | :---: |
| 4.2 文件與紀錄 / 5 管理責任 | QA / 管理層 | Q2 | [填入姓名] | 0 |
| 7.3 設計開發 / IEC 62304 | R&D / 軟體 | Q2 | [填入姓名] | 0 |
| 7.4 採購 / 供應商管理 | 採購 / 工程 | Q3 | [填入姓名] | 0 |
| 8.2–8.5 客訴、通報、CAPA | QA / 客服 | Q3 | [填入姓名] | 0 |

## 2. 管理審查 (Management Review) 必備輸入檢核 (ISO 13485 Clause 5.6.2)

- [ ] 客戶與醫療院所回饋趨勢（含客訴統計）
- [ ] 上市後監控 (PMS) 報告與主管機關警戒通報狀態
- [ ] 內部與外部稽核結果（含公告機構 / TFDA / FDA 缺失）
- [ ] 過程績效與產品符合性（測試良率、軟體缺陷密度）
- [ ] 矯正與預防措施 (CAPA) 結案率與有效性
- [ ] 法規新變動評估（如 FDA QMSR、UK PMS 2025、EU AI Act）
- [ ] 資源需求評估（人力、伺服器、測試設備與培訓預算）

## 3. 決議事項與責任簽核

| 決議事項 | 負責人 | 預計完成日 | 追蹤狀態 |
| :--- | :--- | :--- | :---: |
| [例：補強 QMSR 內稽模擬演練] | QA 主管 | [YYYY-MM-DD] | 進行中 |

核准代表：{{approver}}　｜　日期：{{effectiveDate}}
`,
  },
  {
    id: 'GL-CAPA-01',
    titleZh: '矯正與預防措施 (CAPA) 及不合格品管制標準作業程序',
    titleEn: 'CAPA & Nonconforming Product Control SOP',
    jurisdiction: 'GLOBAL',
    applicableJurisdictions: ['GLOBAL', 'TW', 'US', 'EU', 'JP', 'CN', 'CA', 'UK', 'AU'],
    category: 'qms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['ISO 13485:2016 8.3 / 8.5.2 / 8.5.3'],
    statutoryCitations: ['ISO 13485:2016 Clauses 8.3, 8.5.2, 8.5.3'],
    version: 'v1.6',
    reviewCycle: '每年審查一次',
    ownerRoles: 'QA 主管 / 各改善責任部門',
    summary: '定義開立 CAPA 之觸發條件、根本原因分析（5-Why / 魚骨圖）、行動實施以及最常被稽核員抓缺失的「有效性驗證 (VoE)」步驟。',
    auditTips: [
      '稽核員最常開出的 CAPA 缺失是「**缺乏客觀的有效性驗證 (Verification of Effectiveness)**」——改完文件不等於 CAPA 有效，必須觀察後續批次/期間是否再發！',
      '切勿對所有雞毛蒜皮的小瑕疵都開 CAPA，建議設定明確分級（一般異常 vs 系統性 CAPA）。',
    ],
    relatedTemplateIds: ['GL-AUD-01', 'TW-PMS-01', 'US-PMS-01', 'EU-PMS-01'],
    content: `# 矯正與預防措施 (CAPA) 及不合格品管制標準作業程序

| 文件編號 | GL-CAPA-01 | 版本 | v1.6 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 適用產品 | {{productName}} ({{modelNumber}}) |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | 適用範圍 | 全球全市場 |

---

## 1. 目的與觸發條件

本程序規範 **{{companyName}}** 針對產品不合格、重大/重複性客訴、稽核重大缺失、嚴重不良事件與 PMS 趨勢警報所執行之矯正與預防措施（CAPA），以徹底消除根本原因並防止再發。

## 2. CAPA 七步驟閉環流程

| 步驟 | 執行內容 | 關鍵產出與核對標準 | 狀態 |
| :---: | :--- | :--- | :---: |
| 1 | 問題描述與即時圍堵 (Containment) | 隔離受影響批次/版本，評估是否需通報主管機關 | - [ ] |
| 2 | 根本原因分析 (Root Cause Analysis) | 採用 **5-Why** 或魚骨圖找出系統性根因（非僅人員疏失） | - [ ] |
| 3 | 擬定矯正/預防行動計畫 | 指派明確負責人、目標完成日與預計驗證方法 | - [ ] |
| 4 | 行動實施與跨文件同步 | 同步檢視風險管理 (\`GL-RM-01\`)、SOP 與訓練紀錄 | - [ ] |
| 5 | 實施確認 (Verification) | 確認所有行動均已完成並具備客觀佐證 | - [ ] |
| 6 | **有效性驗證 (VoE)** | 觀察至少 30–90 日或連續 3 批未再發，方可結案 | - [ ] |
| 7 | 管理審查彙整與結案簽核 | 納入年度管理審查 (\`GL-AUD-01\`) 追蹤趨勢 | - [ ] |

## 3. 紀錄保存期限與簽核

- 所有 CAPA 單據與佐證附件保存至少 **10 年**。
- 核准主管：{{approver}}　｜　日期：{{effectiveDate}}
`,
  },
];
