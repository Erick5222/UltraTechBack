const healthService = require('../services/health.service');
const { sendSuccess } = require('../utils/api-response');

function getHealth(req, res) {
  const healthStatus = healthService.getHealthStatus();

  return sendSuccess(res, {
    data: healthStatus,
    message: 'UltraTech API is running',
  });
}

module.exports = {
  getHealth,
};
