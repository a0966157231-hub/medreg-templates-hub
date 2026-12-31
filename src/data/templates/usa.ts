import { RegulatoryTemplate } from '../../types/regulatory';

export const USA_TEMPLATES: RegulatoryTemplate[] = [
  {
    id: 'US-QMSR-01',
    titleZh: '美國 FDA 21 CFR Part 820 (QMSR) 品質手冊與 ISO 13485 差異增補',
    titleEn: 'US FDA 21 CFR Part 820 (QMSR) Quality Manual Addendum',
    jurisdiction: 'US',
    applicableJurisdictions: ['US'],
    category: 'qms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['ISO 13485:2016', '21 CFR Part 820 (QMSR)', '21 CFR Part 830 (UDI)'],
    statutoryCitations: ['21 CFR Part 820 (QMSR, effective Feb 2, 2026)', '21 CFR Part 807', '21 CFR Part 830'],
    version: 'v2.0',
    reviewCycle: '每年審查一次',
    ownerRoles: 'QA/RA 主管 / Management with Executive Responsibility',
    summary: '針對 2026 年 2 月正式生效之美國 FDA QMSR 新規，補強 ISO 13485:2016 未完全涵蓋之美國特定定義、紀錄查核權、UDI 與抱怨/標籤管制。',
    auditTips: [
      '2026/02/02 起 FDA 稽查員正式有權調閱「管理審查、內部稽核與供應商稽核報告」（舊制 QSR 曾豁免）。',
      '確認「Management with Executive Responsibility（高階責任主管）」與 ISO 13485「Top Management」對等銜接。',
      '確認標籤與包裝紀錄已明確納入 UDI（21 CFR Part 830）與 GUDID 資料庫登錄核對。',
    ],
    relatedTemplateIds: ['GL-QMS-01', 'TW-QMS-01', 'CA-MDSAP-01', 'JP-QMS-01'],
    content: `# 美國 FDA 21 CFR Part 820 (QMSR) 品質手冊與 ISO 13485 差異增補

| 文件編號 | US-QMSR-01 | 版本 | v2.0 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / UDI-DI | {{modelNumber}} | FDA 分級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | US Agent | {{localRep}} |

---

## 1. 目的與適用範圍

本增補文件確保 **{{companyName}}** 之 ISO 13485:2016 品質管理系統，全面符合自 2026 年 2 月 2 日正式生效之美國 FDA **Quality Management System Regulation (QMSR, 21 CFR Part 820)** 及其引用的美國專屬法規要求。

## 2. 法規與標準依據

- 21 CFR Part 820 — Quality Management System Regulation (QMSR，正式以參考引用方式納入 ISO 13485:2016 與 ISO 9000:2015 第 3 節)
- 21 CFR Part 803 (MDR) / Part 806 (Corrections & Removals) / Part 807 (Registration & Listing)
- 21 CFR Part 830 (Unique Device Identification, UDI)
- 21 CFR Part 11 (Electronic Records & Electronic Signatures，適用電子品質系統時)

## 3. 權責分工

- **高階責任主管 (Management with Executive Responsibility)**：負責品質資源配置、定期審查 QMS 有效性並具備決策權。
- **品質保證主管 (QA)**：維護 QMSR 差異矩陣、接待 FDA 查廠（含 BIMO/QSIT 過渡流程）與追蹤 CAPA。
- **US Agent ({{localRep}})**：協助 FDA 溝通、安排美國境外製造廠查廠行程與接收官方信函。

## 4. QMSR (2026 新制) 特定要求對照矩陣

| 21 CFR QMSR 要項 | 與 ISO 13485:2016 之差異補強重點 | 對應內部程序 | 檢核 |
| :--- | :--- | :--- | :---: |
| §820.3 專屬定義 | 明確定義 Customer、Component、Finished Device、Design Validation 與 Manufacturer。 | GL-QMS-01 | - [ ] |
| §820.10 納入特定要求 | 強化跨文件追溯性至 MDR (803)、Corrections & Removals (806) 及 UDI (830)。 | US-PMS-01 | - [ ] |
| §820.35 紀錄管制 | 明確保存抱怨調查欄位、服務紀錄、簽署人日期與 **不再豁免 FDA 調閱內稽/管理審查/供應商稽核報告**。 | GL-AUD-01 | - [ ] |
| §820.45 標籤與包裝管制 | 標籤須完整核對 UDI、預期用途、Rx/OTC 聲明及防混標檢查紀錄。 | WI-LBL-01 | - [ ] |
| 風險管理全面整合 | 將 ISO 14971 風險管理融入整個設計管制、採購、製程確認與 CAPA 流程。 | GL-RM-01 | - [ ] |
| 電子紀錄與簽章 (Part 11) | 若採用電子 eQMS/eDHF，確認系統已完成稽核軌跡 (Audit Trail) 與存取權限確效。 | VAL-CSV-01 | - [ ] |

## 5. 紀錄保存期限與稽核查檢點

- 所有品質紀錄保存期限不得少於產品設計與預期壽命期間，且自製造商放行日起 **至少保存 2 年**。
- [ ] 已執行內部模擬稽查，確認內稽報告、供應商稽核紀錄與管理審查簡報內容完整且可受檢。
- [ ] 已完成 FDA FURLS 年度工廠註冊、產品列名 (Listing) 及 GUDID 資料庫 UDI-DI 登錄核對。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 修訂摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v2.0 | {{effectiveDate}} | 全面轉軌對齊 2026 FDA QMSR (21 CFR Part 820) | {{author}} | {{approver}} |
`,
  },
  {
    id: 'US-510K-01',
    titleZh: 'FDA 510(k) eSTAR 實質等同 (Substantial Equivalence) 比較與送審總表',
    titleEn: 'FDA 510(k) eSTAR Substantial Equivalence & Submission Matrix',
    jurisdiction: 'US',
    applicableJurisdictions: ['US'],
    category: 'techfile',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class II'],
    standards: ['FDA eSTAR', 'ISO 14971', 'ISO 10993', 'IEC 60601-1'],
    statutoryCitations: ['21 CFR Part 807 Subpart E', 'FD&C Act Section 510(k)'],
    version: 'v1.6',
    reviewCycle: '每次 510(k) 送審或重大變更評估時',
    ownerRoles: 'RA 法規專案經理 / R&D 主管',
    summary: '依據 FDA 強制電子化 eSTAR 互動式 PDF 結構設計之 510(k) 實質等同 (SE) 比較矩陣與送審檢核清單，降低 RTA (Refuse to Accept) 退件風險。',
    auditTips: [
      '確認所選 Predicate Device 的 Product Code 與 Regulation Number 明確且未被召回或撤銷。',
      '任何與 Predicate 不同的技術特徵（Technological Characteristics）皆須搭配測試數據證明「未引發新的安全性或有效性問題」。',
      '務必檢查 User Fee 繳費狀態與 eSTAR 驗證燈號全數通過後再上傳 CDRH Portal。',
    ],
    relatedTemplateIds: ['TW-TF-01', 'EU-TF-01', 'US-CYB-01', 'US-AI-01'],
    content: `# FDA 510(k) eSTAR 實質等同 (Substantial Equivalence) 比較與送審總表

| 文件編號 | US-510K-01 | 版本 | v1.6 |
| :--- | :--- | :--- | :--- |
| 申請商 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 | {{modelNumber}} | 分級 / Product Code | {{deviceClass}} / [填入 3 碼] |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | US Agent | {{localRep}} |

---

## 1. 目的與適用範圍

本總表用於規劃 **{{productName}}（{{modelNumber}}）** 之美國 FDA 510(k) eSTAR 上市前通知送審資料，建立清晰之實質等同（Substantial Equivalence, SE）論證架構。

## 2. 法規與標準依據

- FD&C Act Section 510(k) & 21 CFR Part 807 Subpart E
- FDA *Electronic Submission Template for Medical Device 510(k) Submissions (eSTAR)*
- FDA *Evaluating Substantial Equivalence in Premarket Notifications [510(k)]*

## 3. 權責分工

- **RA 主管**：選定 Primary Predicate、維護 eSTAR PDF 填寫與 CDRH Customer Collaboration Portal 上傳。
- **工程與測試團隊**：執行 Bench Testing、軟體確效、EMC/安規與資安測試報告簽核。

## 4. 實質等同比較矩陣 (Predicate Comparison Matrix)

| 比較項目 | 本申請產品 (Subject Device) | 實質等同類似品 (Primary Predicate) | 差異評估與安全有效性影響說明 |
| :--- | :--- | :--- | :--- |
| 510(k) 核准編號 | 待申請 | [填入 Kxxxxxx] | — |
| Regulation / Product Code | [填入 21 CFR 8xx.xxxx] | [填入相同代碼] | 確認一致 |
| 預期用途 (Intended Use) | [填入完整描述] | [填入完整描述] | 須與 Predicate 維持相同預期用途 |
| 適應症 (Indications for Use) | [填入詳細族群與適應症] | [填入原文] | 差異須證實不構成新預期用途 |
| 工作原理 / 演算法 | [填入硬體/軟體機制] | [填入] | 若有差異，對應性能驗證報告編號 |
| 病患接觸材質 / 滅菌 | [填入或 N/A (SaMD)] | [填入] | 引用 ISO 10993 / 滅菌確效 |
| 軟體安全等級 (FDA 2023) | Basic / Enhanced | [填入] | 依 *Content of Premarket Submissions* |
| 性能測試基準 | [例：AUROC / 精度 / 疲勞] | [填入] | 提供頭對頭或標準對照結果 |

## 5. eSTAR 送審完整度檢核表 (RTA 防退件檢查)

- [ ] Administrative Information（含 User Fee 憑證與 Truthful and Accurate Statement）
- [ ] Indications for Use (Form FDA 3881)
- [ ] Device Description & Labeling / IFU（含 Rx Only 聲明與 UDI 範例）
- [ ] Reprocessing / Sterilization / Shelf Life（適用硬體時）
- [ ] Biocompatibility (ISO 10993-1) & EMC / Electrical Safety (IEC 60601-1 / -1-2)
- [ ] Software Documentation（Basic 或 Enhanced Level）
- [ ] Cybersecurity & SBOM（若為 Cyber Device，強制依 Section 524B 附檔 — 詳見 \`US-CYB-01\`）
- [ ] PCCP（若為 AI/ML 動態學習或預定改版產品 — 詳見 \`US-AI-01\`）
- [ ] 510(k) Summary (公開揭露版本，移除機密參數但保留測試結論)

## 6. 紀錄保存期限與稽核查檢點

- 整份 510(k) 提交檔、FDA 互動補件 (AI/SI Letter) 與最終 SE Letter 應永久留存於公司設計歷史檔案 (DHF)。

## 7. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.6 | {{effectiveDate}} | 完備 eSTAR 與實質等同比較架構 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'US-AI-01',
    titleZh: 'FDA AI/ML 醫材預定變更控制計畫 (PCCP) 範本',
    titleEn: 'FDA Predetermined Change Control Plan (PCCP) for AI-Enabled Devices',
    jurisdiction: 'US',
    applicableJurisdictions: ['US', 'CA'],
    category: 'software_ai',
    deviceTypes: ['samd', 'ai_ml'],
    deviceClasses: ['Class II', 'Class III'],
    standards: ['FDA PCCP Guidance (2024)', 'IMDRF GMLP', 'IEC 62304'],
    statutoryCitations: ['FD&C Act Section 515C', 'FDA Final Guidance: Marketing Submission Recommendations for a PCCP for AI-Enabled Device Software Functions'],
    version: 'v1.1',
    reviewCycle: '每次依 PCCP 執行模型更新前',
    ownerRoles: 'AI 工程主管 / QA / RA',
    summary: '依據 FDA Section 515C 最終指引設計之 PCCP 範本，協助 AI 醫材團隊在上市後合法、快速執行模型重新訓練與效能優化，免除每次重複送交 510(k)。',
    auditTips: [
      'PCCP 三大核心缺一不可：① 變更描述 (Description of Modifications)、② 變更協議 (Modification Protocol)、③ 影響評估 (Impact Assessment)。',
      '所有變更範圍必須是「具體、可驗證、邊界明確」的，不可籠統宣稱「允許任何模型改進」。',
      '必須規劃清楚如何對已上市醫院/使用者揭露模型更新狀態與版號變化。',
    ],
    relatedTemplateIds: ['TW-AI-01', 'US-510K-01', 'GL-SW-01'],
    content: `# FDA AI/ML 醫材預定變更控制計畫 (PCCP) 範本

| 文件編號 | US-AI-01 | 版本 | v1.1 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | AI 產品名稱 | {{productName}} |
| 軟體型號 / 版次 | {{modelNumber}} | 產品等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | US Agent | {{localRep}} |

---

## 1. 目的與適用範圍

本預定變更控制計畫（Predetermined Change Control Plan, PCCP）係依據美國 FD&C Act Section 515C 及 FDA 最終指引撰寫，針對 **{{productName}}（{{modelNumber}}）** 界定未來允許免重複送審 510(k)/De Novo 之預期模型更新範圍與驗證協議。

## 2. 法規與標準依據

- FD&C Act Section 515C (Predetermined Change Control Plans for Devices)
- FDA Final Guidance on PCCP for Artificial Intelligence-Enabled Device Software Functions
- FDA / Health Canada / MHRA 聯合發布之 Good Machine Learning Practice (GMLP) 十大原則

## 3. 權責分工

- **AI/資料科學團隊**：依資料管理與訓練協議執行模型更新及偏差檢測。
- **獨立驗證與確效團隊 (V&V)**：於凍結測試集執行回歸測試與性能達標判定。
- **RA/QA 核准委員會**：審核更新是否完全落於已核准 PCCP 邊界內，保留放行紀錄。

## 4. PCCP 三大核心架構

### 4.1 變更描述 (Description of Modifications)
| 允許變更類別 | 具體邊界與規格限制 | 變更模式 |
| :--- | :--- | :--- |
| 新增訓練資料重新訓練 | 僅限於原預期用途內，透過擴大醫院/族群樣本降低假陽性或提升泛化性 | 離線批次更新 (Manual) |
| 新影像機型相容性調整 | 支援 FDA 認可規格內之新增掃描器廠牌/通訊協議 | 離線驗證後部署 |
| **明確排除項目** | 不包含變更預期用途、新增未核准病症、變更輸入資料模態或轉為全自動無人覆核 | 須另行送交 510(k) |

### 4.2 變更協議 (Modification Protocol)
- [ ] **資料管理程序 (Data Management Practices)**：定義新增資料蒐集、去識別化、Ground Truth 標註一致率（Kappa ≥ 0.8）與獨立測試集更新防污染規則。
- [ ] **重新訓練程序 (Re-training Practices)**：記錄模型超參數變更範圍、版本控制及防止災難性遺忘之措施。
- [ ] **性能評估方法 (Performance Evaluation)**：要求更新後模型在鎖定基準測試集之靈敏度與特異度不得低於前版核准下限（且差異具統計顯著性檢定）。
- [ ] **更新 deployment 與透明度 (Update Procedures)**：提供變更摘要、版本更新通知、效能比較說明與一鍵回退 (Rollback) 機制。

### 4.3 影響評估 (Impact Assessment)
- [ ] 已評估模型更新對整體風險管理檔案 (\`GL-RM-01\`) 與可用性 (IEC 62366) 之衝擊。
- [ ] 已確認更新後不影響其他非 AI 模組、網路安全邊界與既有臨床工作流。

## 5. 紀錄保存期限與稽核查檢點

- 每次依據 PCCP 實施之更新皆須建立獨立《PCCP 變更放行卷宗》，保存於 DHF 中並備供 FDA 查廠檢閱。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.1 | {{effectiveDate}} | 建立符合 FDA Section 515C 之 AI/ML PCCP 範本 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'US-CYB-01',
    titleZh: 'FDA Section 524B 醫材網路安全 (Cybersecurity) 與 SBOM 技術文件',
    titleEn: 'FDA Section 524B Medical Device Cybersecurity & SBOM Plan',
    jurisdiction: 'US',
    applicableJurisdictions: ['US', 'EU', 'TW'],
    category: 'software_ai',
    deviceTypes: ['active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class II', 'Class III'],
    standards: ['ISO 14971', 'IEC 81001-5-1', 'AAMI TIR57', 'SPDX / CycloneDX'],
    statutoryCitations: ['FD&C Act Section 524B (Ensuring Cybersecurity of Devices)', 'FDA 2023/2025 Final Cybersecurity Guidance'],
    version: 'v1.4',
    reviewCycle: '每季弱點掃描及每次重大更新時',
    ownerRoles: '資安工程師 / 軟體架構主管',
    summary: '協助連網硬體與 SaMD 產品滿足 FDA Section 524B 強制性「Cyber Device」要求，含威脅建模、SBOM 軟體物料清單、修補計畫與協調性弱點揭露 (CVD)。',
    auditTips: [
      'Section 524B 已成為 RTA 拒絕受理紅線：只要含軟體且具備連網能力（含 Wi-Fi/BLE/USB/雲端 API），缺 SBOM 或資安計畫即直接退件。',
      'SBOM 建議使用機器可讀標準格式（CycloneDX JSON 或 SPDX），並標明已知 CVE 狀態與影響評估。',
      '威脅建模 (Threat Modeling) 必須連結至安全性風險分析（不只是機密性），評估攻擊是否可能造成病患傷害。',
    ],
    relatedTemplateIds: ['US-510K-01', 'GL-SW-01', 'TW-AI-01'],
    content: `# FDA Section 524B 醫材網路安全 (Cybersecurity) 與 SBOM 技術文件

| 文件編號 | US-CYB-01 | 版本 | v1.4 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 軟體/韌體版次 | {{modelNumber}} | 產品等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | US Agent | {{localRep}} |

---

## 1. 目的與適用範圍

本文件依據美國 FD&C Act Section 524B 定義 **{{productName}}（{{modelNumber}}）** 之安全設計架構 (SPDF)、威脅建模、軟體物料清單 (SBOM)、弱點監控與修補更新計畫，確保符合上市前審查與上市後持續維護義務。

## 2. 法規與標準依據

- FD&C Act Section 524B（Ensuring Cybersecurity of Devices）
- FDA Final Guidance: *Cybersecurity in Medical Devices: Quality System Considerations and Content of Premarket Submissions*
- ANSI/AAMI/IEC 81001-5-1 與 AAMI TIR57

## 3. 權責分工

- **資安/軟體團隊**：維護威脅模型、執行 SAST/DAST/滲透測試與產出 CycloneDX/SPDX SBOM。
- **QA/RA 團隊**：追蹤已知 CVE 弱點風險評估、發布安全公告及必要時啟動 FDA 通報。

## 4. 軟體物料清單 (SBOM) 與已知弱點盤點表

| 元件名稱 | 版本 | 來源 / 授權 | 已知 CVE 編號 | CVSS 評分 | 安全影響評估與緩解措施 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [例：OpenSSL] | [3.x.x] | Apache-2.0 | None / CVE-xxxx | — | 定期排程監控 NVD/CISA 漏洞清單 |
| [例：React / FastAPI] | [x.x.x] | MIT | [填入] | — | 限於內網/TLS 1.3 加密通道存取 |
| [例：作業系統基底] | [Ubuntu/Win] | — | [填入] | — | 啟用最小權限原則與自動安全修補確認 |

## 5. Section 524B 必備技術控制檢核清單

- [ ] **安全架構視圖 (Architecture Views)**：已繪製全域系統圖、資料流圖、信任邊界 (Trust Boundaries) 與認證介面。
- [ ] **威脅建模 (Threat Modeling)**：採用 STRIDE/Attack Tree 鑑別未授權存取、中間人攻擊、勒索/阻斷服務等威脅。
- [ ] **資安測試證據**：完成靜態程式碼分析 (SAST)、動態掃描 (DAST)、Fuzzing 與獨立第三方滲透測試。
- [ ] **加密與簽章**：傳輸層採 TLS 1.3、靜態儲存採 AES-256、韌體與軟體更新包強制驗證數位簽章。
- [ ] **協調性弱點揭露 (CVD)**：已設立對外公開之安全通報信箱（security@...）與 SLA 回應時間（重大漏洞 24–72 小時內應變）。
- [ ] **修補與更新計畫**：承諾定期釋出非重大更新，並於發生嚴重威脅時依 Section 524B 及時發布緊急修補程式。

## 6. 紀錄保存期限與稽核查檢點

- 每一正式釋出版本對應之完整 SBOM 檔案、滲透測試報告與 CVE 掃描日誌須留存於 DHF/DMR 內。

## 7. 修訂與核准簽核表

| 版本 | 日期 | 修訂摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.4 | {{effectiveDate}} | 納入 FDA Section 524B SBOM 與資安修補計畫 | {{author}} | {{approver}} |
`,
  },
  {
    id: 'US-PMS-01',
    titleZh: 'FDA 21 CFR Part 803 (MDR) 不良事件通報與 Part 806 矯正/召回 SOP',
    titleEn: 'FDA 21 CFR Part 803 (eMDR) & Part 806 Corrections/Removals SOP',
    jurisdiction: 'US',
    applicableJurisdictions: ['US'],
    category: 'clinical_pms',
    deviceTypes: ['hardware', 'active', 'samd', 'ai_ml', 'ivd'],
    deviceClasses: ['Class I', 'Class II', 'Class III'],
    standards: ['21 CFR Part 803', '21 CFR Part 806', '21 CFR Part 7'],
    statutoryCitations: ['21 CFR Part 803 (Medical Device Reporting)', '21 CFR Part 806 (Corrections & Removals)'],
    version: 'v1.5',
    reviewCycle: '每年審查一次',
    ownerRoles: 'QA/RA 抱怨與警戒主管',
    summary: '建立美國市場客訴判定決策樹、電子不良事件通報 (eMDR 5 個工作日 / 30 個日曆日) 以及現場矯正與召回 (10 個工作日通報) 標準作業程序。',
    auditTips: [
      'FDA 對「5 個工作日緊急通報 (Remedial Action)」與「30 個日曆日一般嚴重事件通報」稽查極為嚴格。',
      '所有客訴紀錄必須清楚記載「為何判定不須通報 (Rationale for Non-reportability)」，不可留白。',
      '確認 ESG (Electronic Submissions Gateway) 憑證有效且至少有兩位備援操作人員。',
    ],
    relatedTemplateIds: ['TW-PMS-01', 'EU-PMS-01', 'UK-PMS-01', 'GL-CAPA-01'],
    content: `# FDA 21 CFR Part 803 (MDR) 不良事件通報與 Part 806 矯正/召回 SOP

| 文件編號 | US-PMS-01 | 版本 | v1.5 |
| :--- | :--- | :--- | :--- |
| 公司名稱 | {{companyName}} | 產品名稱 | {{productName}} |
| 型號 / UDI | {{modelNumber}} | FDA 等級 | {{deviceClass}} |
| 編製人員 | {{author}} | 核准主管 | {{approver}} |
| 生效日期 | {{effectiveDate}} | US Agent | {{localRep}} |

---

## 1. 目的與適用範圍

本程序規定 **{{companyName}}** 處理美國市場銷售之 **{{productName}}（{{modelNumber}}）** 抱怨調查、醫療器材不良事件電子通報（eMDR）及產品矯正/召回（Corrections & Removals）之作業標準與法定時限。

## 2. 法規與標準依據

- 21 CFR Part 803 — Medical Device Reporting (eMDR, Form FDA 3500A)
- 21 CFR Part 806 — Medical Devices; Reports of Corrections and Removals
- 21 CFR Part 7 Subpart C — Recalls

## 3. 權責分工

- **Complaint/MDR 窗口**：接獲事件後記錄 Aware Date、評估通報條件並於 FDA ESG 系統執行電子提交。
- **QA 主管**：覆核不須通報 (Non-MDR) 之書面理由、啟動 CAPA 調查與評估 Part 806 召回分類。

## 4. 法定通報時限矩陣

| 法規項目 | 觸發條件 | 法定通報時限 | 通報管道 |
| :--- | :--- | :--- | :--- |
| Part 803 — 5-Day Report | 需立即採取矯正行動以防對公眾健康造成不合理實質危害 | 知悉後 **5 個工作日內** | FDA ESG (eMDR) |
| Part 803 — 30-Day Report | 導致死亡、嚴重傷害，或再次發生可能導致死亡/嚴重傷害之故障 | 知悉後 **30 個日曆日內** | FDA ESG (eMDR) |
| Part 806 — 矯正/召回 | 為降低健康風險或補救法規違規所採行之矯正或撤回行動 | 啟動後 **10 個工作日內** | FDA District Recall Coordinator |

## 5. 稽核檢核清單

- [ ] 每筆客訴皆具備明確的「Aware Date（知悉日）」與可稽核之 MDR 判定決策紀錄。
- [ ] FDA Electronic Submissions Gateway (ESG) 帳號測試正常並定期更新數位憑證。
- [ ] 已備妥 Health Hazard Evaluation (HHE) 表單以判定 Class I / II / III 召回等級。
- [ ] 補件與追蹤報告 (Supplemental Report) 皆於取得新重大資訊後 30 日內完成提交。

## 6. 修訂與核准簽核表

| 版本 | 日期 | 摘要 | 編製 | 核准 |
| :--- | :--- | :--- | :--- | :--- |
| v1.5 | {{effectiveDate}} | 確立 eMDR 5/30 日與 Part 806 召回通報流程 | {{author}} | {{approver}} |
`,
  },
];
