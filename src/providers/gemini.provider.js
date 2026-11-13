const geminiConfig = require('../config/gemini.config');

class GeminiProvider {
  buildUrl() {
    return `${geminiConfig.baseUrl}/models/${geminiConfig.model}:generateContent`;
  }

  buildHeaders() {
    if (!geminiConfig.apiKey) {
      throw new Error('missing_api_key');
    }

    return {
      'Content-Type': 'application/json',
      'x-goog-api-key': geminiConfig.apiKey,
    };
  }

  buildRequestBody(messages = []) {
    return {
      systemInstruction: {
        parts: [{ text: geminiConfig.systemInstruction }],
      },
      contents: messages.map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }],
      })),
    };
  }

  resolveApiError(payload = {}) {
    const geminiError = payload?.error ?? {};
    const apiMessage = geminiError.message || 'request_failed';
    const reason = Array.isArray(geminiError.details)
      ? geminiError.details.find((detail) => detail?.reason)?.reason
      : undefined;

    if (
      reason === 'API_KEY_INVALID' ||
      /api key not valid|API_KEY_INVALID/i.test(apiMessage)
    ) {
      return 'invalid_api_key';
    }

    if (geminiError.status && apiMessage) {
      return `${geminiError.status}: ${apiMessage}`;
    }

    return apiMessage;
  }

  async generateContent(messages = []) {
    const response = await fetch(this.buildUrl(), {
      method: 'POST',
      headers: this.buildHeaders(),
      body: JSON.stringify(this.buildRequestBody(messages)),
    });

    return this.parseGenerateContentResponse(response);
  }

  async generateJsonFromParts(systemInstruction, parts = []) {
    const response = await fetch(this.buildUrl(), {
      method: 'POST',
      headers: this.buildHeaders(),
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    });

    return this.parseGenerateContentResponse(response);
  }

  async parseGenerateContentResponse(response) {
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const geminiError = payload?.error ?? {};
      const resolvedError = this.resolveApiError(payload);

      console.error('[Gemini] generateContent failed', {
        httpStatus: response.status,
        statusText: response.statusText,
        endpoint: this.buildUrl(),
        code: geminiError.code,
        status: geminiError.status,
        reason: geminiError.details,
        message: geminiError.message,
        resolvedError,
        payload,
      });

      throw new Error(resolvedError);
    }

    const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      throw new Error('empty_response');
    }

    return text;
  }
}

module.exports = new GeminiProvider();
