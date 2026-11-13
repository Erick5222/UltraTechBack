const sheetsConfig = require('../config/sheets.config');

class SheetsProvider {
  async postWebhook(url, payload) {
    if (!url) {
      throw new Error('Webhook URL is not configured');
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    const body = await response.text();

    if (response.status >= 400) {
      this.throwAccessError(response.status, body);
    }

    return this.parseJsonBody(body);
  }

  async submitInquiry(inquiry) {
    const payload = {
      token: sheetsConfig.inquiry.token,
      id: inquiry.id,
      date: inquiry.date,
      status: inquiry.status,
      name: inquiry.name,
      company: inquiry.company,
      email: inquiry.email,
      projectType: inquiry.projectType?.label ?? inquiry.projectType ?? '',
      preferredContactMethod:
        inquiry.preferredContactMethod?.label ?? inquiry.preferredContactMethod ?? '',
      message: inquiry.message,
    };

    return this.postWebhook(sheetsConfig.inquiry.url, payload);
  }

  async postDashboardAction(action, payload = {}) {
    const body = {
      token: sheetsConfig.dashboard.token,
      action,
      ...payload,
    };

    return this.postWebhook(sheetsConfig.dashboard.url, body);
  }

  parseJsonBody(body) {
    if (!body.trim()) {
      return { success: true };
    }

    try {
      const parsed = JSON.parse(body);

      if (parsed.success === false) {
        throw new Error(parsed.error || 'Google Sheets request failed');
      }

      return parsed;
    } catch (error) {
      if (error instanceof SyntaxError) {
        this.throwAccessError(200, body);
      }

      throw error;
    }
  }

  throwAccessError(status, body) {
    const lowerBody = body.toLowerCase();

    if (
      status === 403 ||
      lowerBody.includes('acceso denegado') ||
      lowerBody.includes('access denied') ||
      lowerBody.includes('necesitas acceso')
    ) {
      throw new Error('Webhook access denied. Redeploy the Apps Script as "Anyone".');
    }

    throw new Error(`Webhook request failed with status ${status}`);
  }
}

module.exports = new SheetsProvider();
