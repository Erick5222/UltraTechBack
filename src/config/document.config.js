const env = require('./env');

const documentConfig = {
  maxPages: Number(process.env.DOCUMENT_MAX_PAGES) || 8,
  maxTextLength: Number(process.env.DOCUMENT_MAX_TEXT_LENGTH) || 12000,
  analysisInstruction: `You analyze business documents for Ultra Tech case-study demos.
Return ONLY valid JSON with this shape:
{
  "summary": {
    "title": "string",
    "badge": "string",
    "executiveSummary": "string",
    "documentClassification": "string",
    "detectedLanguage": "string",
    "keyFindings": ["string"],
    "importantDates": ["string"],
    "people": ["string"],
    "organizations": ["string"],
    "recommendations": ["string"],
    "riskLevel": "low|medium|high",
    "confidenceScore": 0.0,
    "sections": [{ "title": "string", "items": ["string"], "badges": [{ "label": "string", "level": "string" }], "footer": "string" }]
  },
  "documentType": "string",
  "classification": "string",
  "dashboard": {
    "type": "bar|line|pie|table|kpi|none",
    "title": "string",
    "badge": "string",
    "kpis": [{ "label": "string", "value": "string", "trend": "string", "trendDirection": "up|down|steady" }],
    "categories": ["string"],
    "series": [{ "name": "string", "data": [number] }],
    "labels": ["string"],
    "values": [number],
    "headers": ["string"],
    "rows": [["string"]],
    "insight": "string"
  }
}
Use dashboard.type = "none" when numeric/chart visualization is not justified.
For bank statements, invoices, contracts and reports in images, extract visible values accurately.
Never invent legal/financial numbers unless they appear in the source content.`,
};

module.exports = documentConfig;
