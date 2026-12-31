import JSZip from 'jszip';
import { CompanyProfile, RegulatoryTemplate } from '../types/regulatory';
import { JURISDICTION_MAP } from '../data/jurisdictions';

export const DEFAULT_COMPANY_PROFILE: CompanyProfile = {
  companyName: '',
  productName: '',
  modelNumber: '',
  deviceClass: '',
  author: '',
  approver: '',
  localRep: '',
  effectiveDate: new Date().toISOString().slice(0, 10),
};

export const SAMPLE_COMPANY_PROFILE: CompanyProfile = {
  companyName: '智醫創新股份有限公司 (MedNova AI Inc.)',
  productName: '肺部結節影像輔助偵測軟體 (LungSight AI)',
  modelNumber: 'LS-AI-v2.1',
  deviceClass: '第二等級 / Class II / Class IIa',
  author: '林佳穎 (RA Manager)',
  approver: '陳志豪 (VP of Quality & PRRC)',
  localRep: '台灣/海外當地授權代理商 (依目標市場指定)',
  effectiveDate: '2026-12-31',
};

const PLACEHOLDER_LABELS: Record<keyof CompanyProfile, string> = {
  companyName: '[請填入公司名稱]',
  productName: '[請填入產品名稱]',
  modelNumber: '[請填入型號 / UDI]',
  deviceClass: '[請填入產品風險等級]',
  author: '[編製人員]',
  approver: '[核准主管]',
  localRep: '[請填入當地代表 / 代理商]',
  effectiveDate: '[YYYY-MM-DD]',
};

export function interpolateTemplate(content: string, profile: CompanyProfile): string {
  return content.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    if (key in PLACEHOLDER_LABELS) {
      const k = key as keyof CompanyProfile;
      const val = profile[k]?.trim();
      return val ? val : PLACEHOLDER_LABELS[k];
    }
    return match;
  });
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInline(text: string): string {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code class="doc-inline-code">$1</code>');
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // Highlight remaining bracketed unfilled placeholders
  out = out.replace(
    /(\[請填入[^\]]+\]|\[編製人員\]|\[核准主管\]|\[YYYY-MM-DD\])/g,
    '<span class="doc-placeholder">$1</span>'
  );
  return out;
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim());
}

/**
 * Safe, zero-XSS Markdown renderer tailored for controlled regulatory documents.
 * Supports headings, pipe tables, task checkboxes, bullet/numbered lists,
 * blockquotes, horizontal rules, inline code, bold, and italic.
 */
export function renderMarkdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line)) {
      html.push('<hr class="doc-hr" />');
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      html.push(`<h${level} class="doc-h${level}">${formatInline(headingMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(formatInline(lines[i].trim().slice(2)));
        i++;
      }
      html.push(`<blockquote class="doc-quote">${quoteLines.join('<br />')}</blockquote>`);
      continue;
    }

    // Pipe Table
    if (line.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(line);
      const sepCells = parseTableRow(lines[i + 1]);
      const aligns = sepCells.map((s) => {
        if (s.startsWith(':') && s.endsWith(':')) return 'center';
        if (s.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;

      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(parseTableRow(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers
        .map((h, idx) => `<th style="text-align:${aligns[idx] || 'left'}">${formatInline(h)}</th>`)
        .join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, idx) => {
                const cell = row[idx] ?? '';
                const formatted =
                  cell === '- [ ]'
                    ? '<span class="doc-check">☐</span>'
                    : cell === '- [x]'
                    ? '<span class="doc-check checked">☑</span>'
                    : formatInline(cell);
                return `<td style="text-align:${aligns[idx] || 'left'}">${formatted}</td>`;
              })
              .join('')}</tr>`
        )
        .join('')}</tbody>`;

      html.push(`<div class="doc-table-wrap"><table class="doc-table">${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered / Checklist list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^[-*]\s+/, '');
        if (itemText.startsWith('[ ] ')) {
          items.push(
            `<li class="doc-task-item"><span class="doc-check">☐</span><span>${formatInline(
              itemText.slice(4)
            )}</span></li>`
          );
        } else if (itemText.startsWith('[x] ') || itemText.startsWith('[X] ')) {
          items.push(
            `<li class="doc-task-item"><span class="doc-check checked">☑</span><span>${formatInline(
              itemText.slice(4)
            )}</span></li>`
          );
        } else {
          items.push(`<li>${formatInline(itemText)}</li>`);
        }
        i++;
      }
      html.push(`<ul class="doc-list">${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+\.\s+/, '');
        items.push(`<li>${formatInline(itemText)}</li>`);
        i++;
      }
      html.push(`<ol class="doc-ol">${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('> ') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim())
    ) {
      paraLines.push(formatInline(lines[i].trim()));
      i++;
    }
    html.push(`<p class="doc-p">${paraLines.join('<br />')}</p>`);
  }

  return html.join('\n');
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function sanitizeFilename(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '_');
}

export function downloadMarkdown(
  template: RegulatoryTemplate,
  profile: CompanyProfile,
  customContent?: string
) {
  const interpolated = interpolateTemplate(customContent ?? template.content, profile);
  const blob = new Blob([interpolated], { type: 'text/markdown;charset=utf-8' });
  const filename = `${template.id}_${sanitizeFilename(template.titleZh)}.md`;
  triggerBlobDownload(blob, filename);
}

export function downloadWordDoc(
  template: RegulatoryTemplate,
  profile: CompanyProfile,
  customContent?: string
) {
  const interpolated = interpolateTemplate(customContent ?? template.content, profile);
  const bodyHtml = renderMarkdownToHtml(interpolated);
  const jInfo = JURISDICTION_MAP[template.jurisdiction];

  const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(template.id)} ${escapeHtml(template.titleZh)}</title>
<style>
  @page { size: A4; margin: 20mm 18mm; }
  body { font-family: "Microsoft JhengHei", "Noto Sans TC", "PingFang TC", Arial, sans-serif; color: #1E293B; line-height: 1.65; font-size: 10.5pt; }
  .banner { border-bottom: 3px solid #0F2942; padding-bottom: 8px; margin-bottom: 16px; color: #0F2942; font-size: 9pt; }
  h1 { font-size: 17pt; color: #0F2942; margin: 8px 0 12px; }
  h2 { font-size: 12.5pt; color: #0F2942; border-bottom: 1px solid #CBD5E1; padding-bottom: 4px; margin-top: 18px; }
  h3 { font-size: 11pt; color: #0D9488; margin-top: 14px; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 9.5pt; }
  th { background: #F1F5F9; color: #0F2942; font-weight: bold; border: 1px solid #94A3B8; padding: 6px 8px; }
  td { border: 1px solid #CBD5E1; padding: 6px 8px; vertical-align: top; }
  ul, ol { margin: 6px 0 12px 20px; }
  li { margin-bottom: 4px; }
  .doc-task-item { list-style: none; margin-left: -18px; }
  .doc-check { margin-right: 6px; font-weight: bold; color: #0D9488; }
  .doc-placeholder { background: #FEF3C7; color: #92400E; padding: 1px 4px; }
  .doc-quote { border-left: 3px solid #0D9488; background: #F0FDFA; padding: 8px 12px; margin: 10px 0; }
  .doc-inline-code { font-family: Consolas, monospace; background: #F1F5F9; padding: 1px 4px; font-size: 9pt; }
  .doc-hr { border: none; border-top: 1px solid #CBD5E1; margin: 14px 0; }
  .footer { margin-top: 28px; border-top: 1px solid #CBD5E1; padding-top: 8px; font-size: 8.5pt; color: #64748B; }
</style>
</head>
<body>
  <div class="banner">
    <strong>MedReg Atlas 全球醫材法規範本中心</strong> &nbsp;|&nbsp;
    ${escapeHtml(jInfo.nameZh)} (${escapeHtml(jInfo.authority)}) &nbsp;|&nbsp;
    文件編號：${escapeHtml(template.id)} (${escapeHtml(template.version)})
  </div>
  ${bodyHtml}
  <div class="footer">
    免責聲明：本範本係供法規教育、架構建置與內部落差分析參考使用，不構成正式法律或認證保證。正式送審與稽核前請由合格法規顧問或主管機關公告複核。
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', docHtml], {
    type: 'application/msword;charset=utf-8',
  });
  const filename = `${template.id}_${sanitizeFilename(template.titleZh)}.doc`;
  triggerBlobDownload(blob, filename);
}

export async function downloadTemplatesZip(
  templates: RegulatoryTemplate[],
  profile: CompanyProfile,
  zipFilename: string
): Promise<void> {
  const zip = new JSZip();

  const indexLines = [
    '# MedReg Atlas 全球醫療器材法規範本包',
    '',
    `- **匯出日期**：${new Date().toISOString().slice(0, 10)}`,
    `- **公司名稱**：${profile.companyName || '[未填寫]'}`,
    `- **產品名稱**：${profile.productName || '[未填寫]'}`,
    `- **型號 / UDI**：${profile.modelNumber || '[未填寫]'}`,
    `- **範本總數**：${templates.length} 份`,
    '',
    '## 包含文件清單',
    '',
    '| 文件編號 | 國家/區域 | 標題 | 版本 | 法規/標準依據 |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...templates.map((t) => {
      const j = JURISDICTION_MAP[t.jurisdiction];
      return `| \`${t.id}\` | ${j.shortName} | ${t.titleZh} | ${t.version} | ${t.standards.join(', ')} |`;
    }),
    '',
    '---',
    '',
    '> 註：本範本包受教育與法規建置參考用途限制，正式查驗登記或第三方稽核前請依貴公司實際產品規格與最新法規修訂。',
  ];

  zip.file('README.md', indexLines.join('\n'));

  for (const template of templates) {
    const folderName = template.jurisdiction;
    const filename = `${template.id}_${sanitizeFilename(template.titleZh)}.md`;
    const interpolated = interpolateTemplate(template.content, profile);
    zip.file(`${folderName}/${filename}`, interpolated);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, zipFilename.endsWith('.zip') ? zipFilename : `${zipFilename}.zip`);
}
