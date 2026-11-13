const env = require('./env');

const sheetsConfig = {
  inquiry: {
    url: env.inquiryWebhookUrl,
    token: env.inquiryWebhookToken,
  },
  dashboard: {
    url: env.dashboardWebhookUrl,
    token: env.dashboardWebhookToken,
  },
};

module.exports = sheetsConfig;
