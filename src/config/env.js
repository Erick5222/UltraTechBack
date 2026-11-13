require('dotenv').config();

const bytes = require('bytes');

const DEFAULT_JSON_LIMIT = '32mb';
const jsonBodyLimitRaw = process.env.DOCUMENT_JSON_LIMIT || DEFAULT_JSON_LIMIT;
const parsedJsonLimit = bytes.parse(jsonBodyLimitRaw);
const jsonBodyLimitBytes =
  typeof parsedJsonLimit === 'number' && parsedJsonLimit > 0
    ? parsedJsonLimit
    : 32 * 1024 * 1024;

const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  appName: process.env.APP_NAME || 'UltraTech API',
  apiVersion: process.env.API_VERSION || 'v1',
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-flash-latest').trim(),
  geminiApiVersion: (process.env.GEMINI_API_VERSION || 'v1beta').trim(),
  inquiryWebhookUrl: process.env.INQUIRY_WEBHOOK_URL || '',
  inquiryWebhookToken: process.env.INQUIRY_WEBHOOK_TOKEN || '',
  dashboardWebhookUrl: process.env.DASHBOARD_WEBHOOK_URL || '',
  dashboardWebhookToken: process.env.DASHBOARD_WEBHOOK_TOKEN || '',
  allowedOrigins: process.env.ALLOWED_ORIGINS || '',
  jsonBodyLimit: jsonBodyLimitRaw,
  jsonBodyLimitBytes,
};

module.exports = env;
