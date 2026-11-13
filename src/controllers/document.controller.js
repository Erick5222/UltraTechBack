const documentAnalysisService = require('../services/document-analysis.service');
const { sendSuccess, sendError } = require('../utils/api-response');

async function postAnalyze(req, res) {
  try {
    const result = await documentAnalysisService.analyzeDocument(req.body ?? {});

    return sendSuccess(res, {
      data: result,
      message: 'Document analyzed successfully',
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Unknown document analysis error';
    const statusCode =
      details === 'too_many_pages' || details === 'empty_content' ? 400 : 502;

    console.error('[Document] analyze failed', { details, error });

    return sendError(res, {
      message: 'Document analysis failed.',
      error: details,
      statusCode,
    });
  }
}

module.exports = {
  postAnalyze,
};
