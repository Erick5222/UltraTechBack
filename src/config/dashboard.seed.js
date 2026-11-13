const DASHBOARD_DATA_SEED = {
  metrics: [
    {
      id: 'ai-conversations',
      metric: 'AI Conversations',
      value: 0,
      description: 'Total conversations',
      detailText: '',
      detailVariant: 'success',
      format: 'number',
      icon: 'assets/images/AiPlatformDashBoard/Icon (24).svg',
      lastUpdated: new Date().toISOString().slice(0, 10),
    },
    {
      id: 'documents-processed',
      metric: 'Documents Processed',
      value: 0,
      description: 'Documents analyzed',
      detailText: '',
      detailVariant: 'info',
      format: 'number',
      icon: 'assets/images/AiPlatformDashBoard/Icon (25).svg',
      lastUpdated: new Date().toISOString().slice(0, 10),
    },
    {
      id: 'automation-tasks',
      metric: 'Automation Tasks',
      value: 0,
      description: 'Workflow success percentage',
      detailText: '',
      detailVariant: 'neutral',
      format: 'percent',
      icon: 'assets/images/AiPlatformDashBoard/Icon (26).svg',
      lastUpdated: new Date().toISOString().slice(0, 10),
    },
  ],
  activityLog: [],
  chatHistory: [],
  documentAnalyses: [],
};

module.exports = DASHBOARD_DATA_SEED;
