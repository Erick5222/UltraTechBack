function getHealthStatus() {
  const { version } = require('../../package.json');
  const env = require('../config/env');

  return {
    version,
    environment: env.nodeEnv,
  };
}

module.exports = {
  getHealthStatus,
};
