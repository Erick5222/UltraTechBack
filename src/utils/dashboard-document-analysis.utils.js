const DASHBOARD_ACTIVITY_LIMIT = 50;
const DASHBOARD_DOCUMENT_ANALYSIS_LIMIT = 200;

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `doc-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function parseMetricValue(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isDocumentsProcessedMetric(metric) {
  if (!metric) {
    return false;
  }

  const id = String(metric.id ?? '')
    .trim()
    .toLowerCase();
  const name = String(metric.metric ?? '')
    .trim()
    .toLowerCase();

  return id === 'documents-processed' || name === 'documents processed';
}

function countCompletedDocumentAnalyses(analyses = []) {
  return analyses.filter((item) => String(item.status ?? 'completed') !== 'failed').length;
}

function isAutomationTasksMetric(metric) {  if (!metric) {
    return false;
  }

  const id = String(metric.id ?? '')
    .trim()
    .toLowerCase();
  const name = String(metric.metric ?? '')
    .trim()
    .toLowerCase();

  return id === 'automation-tasks' || name === 'automation tasks';
}

function syncDocumentsProcessedMetric(metrics = [], documentAnalyses = [], today) {
  const completedCount = countCompletedDocumentAnalyses(documentAnalyses);

  return metrics.map((metric) => {
    if (!isDocumentsProcessedMetric(metric)) {
      return metric;
    }

    return {
      ...metric,
      id: metric.id || 'documents-processed',
      metric: metric.metric || 'Documents Processed',
      value: completedCount,
      lastUpdated: today,
    };
  });
}

function syncAutomationTasksMetric(metrics = [], failed, today) {
  return metrics.map((metric) => {
    if (!isAutomationTasksMetric(metric)) {
      return metric;
    }

    const current = parseMetricValue(metric.value);
    const next = failed
      ? Math.max(0, Math.round((current - 0.2) * 10) / 10)
      : Math.min(99, Math.round((current + 0.1) * 10) / 10);

    return {
      ...metric,
      id: metric.id || 'automation-tasks',
      metric: metric.metric || 'Automation Tasks',
      value: next,
      lastUpdated: today,
    };
  });
}

function syncDocumentAnalysisMetrics(metrics = [], documentAnalyses = [], today, failed) {
  return syncAutomationTasksMetric(
    syncDocumentsProcessedMetric(metrics, documentAnalyses, today),
    failed,
    today,
  );
}

function applyDocumentAnalysis(workbook, input = {}) {
  const failed = input.status === 'failed';
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const record = {
    id: generateId(),
    timestamp: now,
    fileName: input.fileName || 'document',
    extension: input.extension || '',
    sourceFormat: input.sourceFormat || 'pdf',
    fileSizeBytes: Number(input.fileSizeBytes) || 0,
    pageCount: Number(input.pageCount) || 1,
    executionTimeMs: Number(input.executionTimeMs) || 0,
    status: failed ? 'failed' : 'completed',
    errorCode: input.errorCode || undefined,
    documentType: input.documentType || undefined,
    summaryTitle: input.summaryTitle || undefined,
    riskLevel: input.riskLevel || undefined,
    dashboardType: input.dashboardType || undefined,
    source: input.source || 'platform',
  };

  const metrics = syncDocumentAnalysisMetrics(
    workbook.metrics || [],
    [record, ...(workbook.documentAnalyses || [])].slice(0, DASHBOARD_DOCUMENT_ANALYSIS_LIMIT),
    today,
    failed,
  );

  const activity = {
    id: generateId(),
    timestamp: now,
    activityType: failed ? 'Error' : 'Document',
    title: failed ? 'Document analysis failed' : 'Document analyzed',
    status: failed ? 'Failed' : 'Completed',
    details: (failed ? input.errorCode || 'Analysis failed' : `${record.fileName} · ${record.extension}`).slice(
      0,
      120,
    ),
  };

  return {
    metrics,
    activityLog: [activity, ...(workbook.activityLog || [])].slice(0, DASHBOARD_ACTIVITY_LIMIT),
    chatHistory: workbook.chatHistory || [],
    documentAnalyses: [record, ...(workbook.documentAnalyses || [])].slice(0, DASHBOARD_DOCUMENT_ANALYSIS_LIMIT),
  };
}

module.exports = {
  applyDocumentAnalysis,
};
