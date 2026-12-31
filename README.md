# MedReg Atlas｜全球醫療器材法規範本中心

參考 [OpenRegulatory](https://github.com/openregulatory/templates) 的開源醫材法規精神（以及 [Chloe｜醫材法規研究室](https://vocus.cc/article/6afbe613fd897800018b5114) 導讀文章），針對其「以歐盟 MDR 為核心、缺乏台灣與美國等地區法規增補」的限制，擴展打造涵蓋 **8 大醫材市場 + 全球通用 ISO/IEC 核心** 的互動式法規範本網站。

🌐 **線上瀏覽（GitHub Pages）**：https://a0966157231-hub.github.io/medreg-templates-hub/

---

## 核心功能

- **多國法規範本庫（35 份結構化範本）**：依國家/區域、文件分類、產品類型（硬體 / 主動式 / SaMD / AI/ML / IVD）與關鍵字即時篩選。
- **公司資訊一鍵帶入（Auto-Fill）**：輸入一次公司名稱、產品名稱、型號/UDI、風險等級、簽核主管與當地代表（僅存於瀏覽器 `localStorage`），自動套用至全部範本。
- **受控文件預覽與線上編修**：支援正式受控文件預覽與 Markdown 即時編輯。
- **4 種匯出格式**：複製 Markdown、下載 `.md`、下載 Word（`.doc`，含 UTF-8 繁體中文排版）、列印/存成 PDF，以及依國家/篩選結果一鍵打包下載 `.zip`。
- **各國法規對照 & 落差分析（Gap Analysis）**：橫向比較 8 國主管機關、QMS 依據（含 2026 美國 FDA QMSR 與 2025 英國 UK PMS 新制）、通報時限與審查時程，並計算轉軌補齊清單。
- **法規路徑精靈（Wizard）**：4 步產生專屬推薦範本包並一鍵打包匯出。
- **開源與官方資源導覽**：彙整 OpenRegulatory 生態系工具（`templates`、`eudamed-api`、`eudamed-audit`、`notified-body-survey-data`、`BEUDAMED`）與各國官方資料庫（TFDA、openFDA、NANDO、PMDA、NMPA、IMDRF）。

---

## 涵蓋國家與範本總覽

| 區域 | 份數 | 代表文件編號 |
| :--- | :---: | :--- |
| 🇹🇼 台灣 TFDA | 5 | `TW-QMS-01`、`TW-QMS-02`、`TW-TF-01`、`TW-AI-01`、`TW-PMS-01` |
| 🇺🇸 美國 FDA (QMSR / 510(k)) | 5 | `US-QMSR-01`、`US-510K-01`、`US-AI-01`、`US-CYB-01`、`US-PMS-01` |
| 🇪🇺 歐盟 EU MDR | 5 | `EU-GSPR-01`、`EU-TF-01`、`EU-PRRC-01`、`EU-CER-01`、`EU-PMS-01` |
| 🇯🇵 日本 PMDA | 4 | `JP-QMS-01`、`JP-STED-01`、`JP-MAH-01`、`JP-FMR-01` |
| 🇨🇳 中國 NMPA | 4 | `CN-GMP-01`、`CN-PTR-01`、`CN-CER-01`、`CN-REP-01` |
| 🇨🇦🇬🇧🇦🇺 加 / 英 / 澳 | 6 | `CA-MDSAP-01`、`CA-MDL-01`、`UK-UKCA-01`、`UK-PMS-01`、`AU-EP-01`、`AU-SPON-01` |
| 🌐 全球通用 ISO/IEC | 6 | `GL-QMS-01`、`GL-RM-01`、`GL-SW-01`、`GL-UE-01`、`GL-AUD-01`、`GL-CAPA-01` |

---

## 本地開發與啟動方式

### Windows 一鍵啟動
直接雙擊專案根目錄的 **`啟動網站.bat`**，會自動安裝套件（若尚未安裝）、啟動 Vite 伺服器並開啟瀏覽器。

### 命令列啟動
```powershell
npm.cmd install
npm.cmd run dev
```
啟動後開啟 http://127.0.0.1:5173 即可瀏覽。

### 正式打包
```powershell
npm.cmd run build
```

---

## 免責聲明與授權說明

本專案所有法規範本係供醫療器材法規教育、品質系統架構規劃與內部落差分析參考使用，**不構成正式法律意見，亦不保證主管機關查核通過**。正式產品送審與外部稽核前，請由合格法規顧問依據各國主管機關最新公告複核與修訂。
