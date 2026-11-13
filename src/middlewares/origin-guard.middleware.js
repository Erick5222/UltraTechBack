const { isAllowedOrigin } = require('../config/cors.config');
const env = require('../config/env');
const { sendError } = require('../utils/api-response');

function originGuard(req, res, next) {
  if (env.nodeEnv !== 'production') {
    return next();
  }

  if (req.method === 'GET' && req.path === '/health') {
    return next();
  }

  const origin = req.headers.origin;

  if (isAllowedOrigin(origin)) {
    return next();
  }

  return sendError(res, {
    message: 'Forbidden',
    error: origin
      ? `Origin "${origin}" is not allowed`
      : 'Cross-origin requests must come from the published frontend',
    statusCode: 403,
  });
}

module.exports = originGuard;
