const sheetsService = require('../services/sheets.service');
const { sendSuccess, sendError } = require('../utils/api-response');

async function postDashboardAction(req, res) {
  try {
    const { action, workbook, interaction } = req.body ?? {};

    if (!action) {
      return sendError(res, {
        message: 'Invalid dashboard payload.',
        error: 'action is required',
        statusCode: 400,
      });
    }

    switch (action) {
      case 'load': {
        const loadedWorkbook = await sheetsService.loadDashboardWorkbook();
        return sendSuccess(res, {
          data: { workbook: loadedWorkbook },
          message: 'Dashboard workbook loaded successfully',
        });
      }
      case 'save': {
        await sheetsService.saveDashboardWorkbook(workbook);
        return sendSuccess(res, {
          data: { saved: true },
          message: 'Dashboard workbook saved successfully',
        });
      }
      case 'recordChat': {
        const updatedWorkbook = await sheetsService.recordDashboardChatInteraction(interaction);
        return sendSuccess(res, {
          data: { workbook: updatedWorkbook },
          message: 'Dashboard chat interaction recorded successfully',
        });
      }
      case 'recordDocumentAnalysis': {
        const analysis = req.body?.analysis;
        if (!analysis?.fileName) {
          return sendError(res, {
            message: 'Invalid dashboard payload.',
            error: 'analysis.fileName is required',
            statusCode: 400,
          });
        }

        const updatedWorkbook = await sheetsService.recordDashboardDocumentAnalysis(analysis);
        return sendSuccess(res, {
          data: { workbook: updatedWorkbook },
          message: 'Document analysis recorded successfully',
        });
      }
      default:
        return sendError(res, {
          message: 'Unsupported dashboard action.',
          error: `Unknown action: ${action}`,
          statusCode: 400,
        });
    }
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Dashboard request failed';

    return sendError(res, {
      message: 'Dashboard request failed.',
      error: details,
      statusCode: 502,
    });
  }
}

module.exports = {
  postDashboardAction,
};
