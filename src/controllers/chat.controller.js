const geminiService = require('../services/gemini.service');
const chatAttachmentService = require('../services/chat-attachment.service');
const { sendSuccess, sendError } = require('../utils/api-response');

async function postChat(req, res) {
  try {
    const { messages } = req.body ?? {};
    const result = await geminiService.sendChatMessage(messages);

    return sendSuccess(res, {
      data: result,
      message: 'Chat response generated successfully',
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Unknown Gemini error';
    const statusCode = details === 'missing_api_key' ? 503 : 502;

    console.error('[Chat] Gemini request failed', {
      message: details,
      error,
    });

    return sendError(res, {
      message: 'Gemini returned an error.',
      error: details,
      statusCode,
    });
  }
}

async function postChatAttachment(req, res) {
  try {
    const payload = req.body ?? {};
    const result = await chatAttachmentService.summarizeAttachment(payload);

    return sendSuccess(res, {
      data: result,
      message: 'Attachment summarized successfully',
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Attachment summary failed';
    const statusCode =
      details === 'missing_api_key'
        ? 503
        : ['too_many_pages', 'empty_content', 'unsupported_file'].includes(details)
          ? 400
          : 502;

    console.error('[Chat] Attachment summary failed', {
      message: details,
      error,
    });

    return sendError(res, {
      message: 'Could not summarize the attachment.',
      error: details,
      statusCode,
    });
  }
}

module.exports = {
  postChat,
  postChatAttachment,
};
