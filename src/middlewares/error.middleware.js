const env = require('../config/env');
const { sendError } = require('../utils/api-response');

function errorHandler(err, req, res, next) {
  if (err.type === 'entity.too.large') {
    return sendError(res, {
      message: 'Payload too large',
      error: 'payload_too_large',
      statusCode: 413,
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal server error';

  if (env.nodeEnv !== 'production') {
    console.error(err);
  }

  return sendError(res, {
    message,
    error: err.details || message,
    statusCode,
  });
}

module.exports = errorHandler;
