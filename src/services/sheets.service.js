const sheetsProvider = require('../providers/sheets.provider');

async function submitContact(inquiry) {
  await sheetsProvider.submitInquiry(inquiry);
  return { submitted: true };
}

async function loadDashboardWorkbook() {
  const response = await sheetsProvider.postDashboardAction('load');
  return response.workbook ?? null;
}

async function saveDashboardWorkbook(workbook) {
  await sheetsProvider.postDashboardAction('save', { workbook });
  return { saved: true };
}

async function recordDashboardChatInteraction(interaction) {
  const response = await sheetsProvider.postDashboardAction('recordChat', { interaction });
  return response.workbook ?? null;
}

async function recordDashboardDocumentAnalysis(analysis) {
  try {
    const response = await sheetsProvider.postDashboardAction('recordDocumentAnalysis', { analysis });
    if (response.workbook) {
      return response.workbook;
    }
  } catch (error) {
    console.warn('[Dashboard] recordDocumentAnalysis via webhook failed, using load-modify-save', error.message);
  }

  const { applyDocumentAnalysis } = require('../utils/dashboard-document-analysis.utils');
  const seed = require('../config/dashboard.seed');
  const workbook = (await loadDashboardWorkbook()) ?? seed;
  const updated = applyDocumentAnalysis(workbook, analysis);
  await saveDashboardWorkbook(updated);
  return updated;
}

module.exports = {
  submitContact,
  loadDashboardWorkbook,
  saveDashboardWorkbook,
  recordDashboardChatInteraction,
  recordDashboardDocumentAnalysis,
};
