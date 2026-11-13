const { sendError } = require('../utils/api-response');

function notFoundHandler(req, res) {
  return sendError(res, {
    message: 'Route not found',
    error: `${req.method} ${req.originalUrl}`,
    statusCode: 404,
  });
}

module.exports = notFoundHandler;
