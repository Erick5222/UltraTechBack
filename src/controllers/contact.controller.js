const sheetsService = require('../services/sheets.service');
const { sendSuccess, sendError } = require('../utils/api-response');

async function postContact(req, res) {
  try {
    const inquiry = req.body ?? {};

    if (!inquiry.name || !inquiry.email || !inquiry.message) {
      return sendError(res, {
        message: 'Invalid contact payload.',
        error: 'name, email and message are required',
        statusCode: 400,
      });
    }

    await sheetsService.submitContact(inquiry);

    return sendSuccess(res, {
      data: { submitted: true },
      message: 'Contact inquiry submitted successfully',
      statusCode: 201,
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Contact submission failed';

    return sendError(res, {
      message: 'Contact submission failed.',
      error: details,
      statusCode: 502,
    });
  }
}

module.exports = {
  postContact,
};
