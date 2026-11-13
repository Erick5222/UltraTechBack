const app = require('./src/app');
const env = require('./src/config/env');

const port = env.port;

if (!env.geminiApiKey) {
  console.warn('[Gemini] GEMINI_API_KEY is missing. Set it in UltraTechBack/.env');
}

app.listen(port, () => {
  console.log(`${env.appName} listening on http://localhost:${port}`);
  console.log(`JSON body limit: ${env.jsonBodyLimit} (${env.jsonBodyLimitBytes} bytes)`);
  console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
});
