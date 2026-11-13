const mammoth = require('mammoth');
const { PDFDocument, StandardFonts } = require('pdf-lib');
const documentConfig = require('../config/document.config');

function truncateText(text = '') {
  const normalized = String(text).replace(/\s+/g, ' ').trim();
  return normalized.slice(0, documentConfig.maxTextLength);
}

async function convertDocxBase64ToText(fileBase64) {
  const buffer = Buffer.from(fileBase64, 'base64');

  try {
    const result = await mammoth.extractRawText({ buffer });
    const text = truncateText(result.value);

    if (!text) {
      throw new Error('conversion_failed');
    }

    return text;
  } catch (error) {
    console.error('[DocumentPreprocessor] DOCX conversion failed', error);
    throw new Error('conversion_failed');
  }
}

async function convertDocxBase64ToPdfBase64(fileBase64) {
  const text = await convertDocxBase64ToText(fileBase64);
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const page = pdfDoc.addPage([595, 842]);
  const lines = wrapText(text, 90);
  let y = 790;

  for (const line of lines.slice(0, 45)) {
    page.drawText(line, { x: 40, y, size: 11, font });
    y -= 16;
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes).toString('base64');
}

function wrapText(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function normalizeIncomingPayload(payload = {}) {
  const pageCount = Number(payload.pageCount) || 1;

  if (pageCount > documentConfig.maxPages) {
    throw new Error('too_many_pages');
  }

  return {
    fileName: payload.fileName || 'document',
    mimeType: payload.mimeType || 'application/octet-stream',
    sourceFormat: payload.sourceFormat,
    pageCount,
    content: payload.content || {},
  };
}

function resolveImageMimeType(sourceFormat, mimeType = '') {
  if (mimeType.startsWith('image/')) {
    return mimeType;
  }

  switch (sourceFormat) {
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    default:
      return mimeType || 'image/png';
  }
}

function buildTextFromSheets(sheets = []) {
  return sheets
    .map((sheet) => {
      const headers = (sheet.headers || []).join(' | ');
      const rows = (sheet.rows || []).map((row) => row.join(' | ')).join('\n');
      return `Sheet: ${sheet.name}\n${headers}\n${rows}`;
    })
    .join('\n\n');
}

async function prepareAnalysisInput(payload = {}) {
  const normalized = normalizeIncomingPayload(payload);
  let analysisText = truncateText(normalized.content.text || '');
  let visionPart = null;
  const isImage = ['png', 'jpg', 'jpeg'].includes(normalized.sourceFormat);

  if (
    !analysisText &&
    ['xlsx', 'xls'].includes(normalized.sourceFormat) &&
    Array.isArray(normalized.content.sheets) &&
    normalized.content.sheets.length
  ) {
    analysisText = truncateText(buildTextFromSheets(normalized.content.sheets));
  }

  if (normalized.sourceFormat === 'docx' && normalized.content.fileBase64) {
    analysisText = await convertDocxBase64ToText(normalized.content.fileBase64);
    await convertDocxBase64ToPdfBase64(normalized.content.fileBase64);
  }

  if (isImage && normalized.content.fileBase64) {
    visionPart = {
      inlineData: {
        mimeType: resolveImageMimeType(normalized.sourceFormat, normalized.mimeType),
        data: normalized.content.fileBase64,
      },
    };
    analysisText =
      'Analyze the attached document image. Read all visible text (OCR), identify document type, key figures, dates, people, organizations, risks and recommendations.';
  }

  if (!analysisText && !visionPart) {
    throw new Error('empty_content');
  }

  return {
    normalized,
    analysisText,
    visionPart,
    isImage,
  };
}

module.exports = {
  prepareAnalysisInput,
  truncateText,
};
