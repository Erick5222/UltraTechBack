const geminiProvider = require('../providers/gemini.provider');
const documentConfig = require('../config/document.config');
const documentPreprocessor = require('./document-preprocessor.service');

function parseJsonResponse(rawText) {
  try {
    return JSON.parse(rawText);
  } catch (error) {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error('invalid_ai_json');
    }

    return JSON.parse(match[0]);
  }
}

function normalizeDashboard(dashboard) {
  if (!dashboard || dashboard.type === 'none') {
    return { type: 'none' };
  }

  return dashboard;
}

async function analyzeDocument(payload = {}) {
  const { normalized, analysisText, visionPart, isImage } =
    await documentPreprocessor.prepareAnalysisInput(payload);

  const parts = [];

  if (visionPart) {
    parts.push(visionPart);
  }

  parts.push({
    text: isImage
      ? `${analysisText}
File: ${normalized.fileName}
Format: ${normalized.sourceFormat}`
      : `Analyze this document for a business intelligence demo.
File: ${normalized.fileName}
Format: ${normalized.sourceFormat}
Pages: ${normalized.pageCount}

Content:
${analysisText}`,
  });

  const rawJson = await geminiProvider.generateJsonFromParts(
    documentConfig.analysisInstruction,
    parts,
  );

  const parsed = parseJsonResponse(rawJson);

  return {
    summary: parsed.summary || {},
    documentType: parsed.documentType || normalized.sourceFormat,
    entities: parsed.entities || null,
    classification: parsed.classification || parsed.summary?.documentClassification || null,
    dashboard: normalizeDashboard(parsed.dashboard),
  };
}

module.exports = {
  analyzeDocument,
};
