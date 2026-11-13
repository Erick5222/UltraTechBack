const chatConfig = require('../config/chat.config');
const geminiProvider = require('../providers/gemini.provider');
const geminiConfig = require('../config/gemini.config');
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

function formatAttachmentReply(parsed = {}) {
  const summary = String(parsed.summary || '').trim();
  const ultraTechHelp = String(parsed.ultraTechHelp || parsed.ultraTechSuggestion || '').trim();

  if (!summary) {
    throw new Error('empty_response');
  }

  if (!ultraTechHelp) {
    return summary;
  }

  return `${summary}\n\nUltra Tech can help: ${ultraTechHelp}`;
}

async function summarizeAttachment(payload = {}) {
  const pageCount = Number(payload.pageCount) || 1;

  if (pageCount > chatConfig.maxPages) {
    throw new Error('too_many_pages');
  }

  const { normalized, analysisText, visionPart, isImage } =
    await documentPreprocessor.prepareAnalysisInput(payload);

  const truncatedText = String(analysisText || '').slice(0, chatConfig.maxTextLength);
  const parts = [];

  if (visionPart) {
    parts.push(visionPart);
  }

  parts.push({
    text: isImage
      ? `Summarize this business document image for a chat assistant.
File: ${normalized.fileName}
Format: ${normalized.sourceFormat}
Keep the summary under 100 words.`
      : `Summarize this business document for a chat assistant.
File: ${normalized.fileName}
Format: ${normalized.sourceFormat}
Pages: ${normalized.pageCount}

Content:
${truncatedText}`,
  });

  const rawJson = await geminiProvider.generateJsonFromParts(
    chatConfig.attachmentInstruction,
    parts,
  );

  const parsed = parseJsonResponse(rawJson);

  return {
    reply: formatAttachmentReply(parsed),
    model: geminiConfig.model,
    fileName: normalized.fileName,
    sourceFormat: normalized.sourceFormat,
    pageCount: normalized.pageCount,
  };
}

module.exports = {
  summarizeAttachment,
};
