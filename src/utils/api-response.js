function sendSuccess(res, { data = {}, message = '', statusCode = 200 } = {}) {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  });
}

function sendError(res, { message = 'Unexpected error', error = '', statusCode = 500 } = {}) {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  sendSuccess,
  sendError,
};
