const { generateComponentCode } = require('./aiService');

const DESIGN_SYSTEM_COVERAGE = {
  material: { name: 'Material UI (v5)', coverage: 91, color: '#1565C0' },
  ant:      { name: 'Ant Design (5.x)', coverage: 88, color: '#1677FF' },
  carbon:   { name: 'IBM Carbon (11)',  coverage: 82, color: '#0F62FE' },
  mantine:  { name: 'Mantine (v7)',     coverage: 81, color: '#228be6' },
  chakra:   { name: 'Chakra UI (v2)',   coverage: 76, color: '#319795' },
};

const COMPONENT_TEMPLATES = {
  dashboard: {
    components: [
      { name: 'TopNavigation',    type: 'navigation',   confidence: 'high',   library: 'primary' },
      { name: 'SidebarNav',       type: 'navigation',   confidence: 'high',   library: 'primary' },
      { name: 'MetricsCard',      type: 'data-display', confidence: 'high',   library: 'primary' },
      { name: 'DataTable',        type: 'data-display', confidence: 'high',   library: 'primary' },
      { name: 'LineChart',        type: 'chart',        confidence: 'medium', library: 'recharts' },
      { name: 'UserAvatarGroup',  type: 'display',      confidence: 'medium', library: 'primary' },
      { name: 'NotificationBell', type: 'interactive',  confidence: 'high',   library: 'primary' },
      { name: 'StatusBadge',      type: 'display',      confidence: 'high',   library: 'primary' },
    ],
    gaps: [],
  },
  crm: {
    components: [
      { name: 'ContactList',       type: 'data-display', confidence: 'high',   library: 'primary' },
      { name: 'ContactDetailPane', type: 'layout',       confidence: 'medium', library: 'primary' },
      { name: 'ActivityTimeline',  type: 'data-display', confidence: 'medium', library: 'third-party' },
      { name: 'PipelineKanban',    type: 'interactive',  confidence: 'low',    library: 'third-party' },
      { name: 'EmailComposer',     type: 'interactive',  confidence: 'medium', library: 'primary' },
      { name: 'TagSelector',       type: 'form',         confidence: 'high',   library: 'primary' },
    ],
    gaps: [
      { component: 'PipelineKanban', suggestion: '@dnd-kit/core', reason: 'Drag-and-drop kanban not in primary library' },
    ],
  },
  analytics: {
    components: [
      { name: 'DateRangePicker', type: 'form',         confidence: 'high',   library: 'primary' },
      { name: 'KPIWidget',       type: 'data-display', confidence: 'high',   library: 'primary' },
      { name: 'BarChart',        type: 'chart',        confidence: 'high',   library: 'recharts' },
      { name: 'FunnelChart',     type: 'chart',        confidence: 'low',    library: 'third-party' },
      { name: 'HeatmapGrid',     type: 'data-display', confidence: 'low',    library: 'third-party' },
      { name: 'ExportMenu',      type: 'interactive',  confidence: 'high',   library: 'primary' },
    ],
    gaps: [
      { component: 'FunnelChart', suggestion: 'recharts (custom)', reason: 'Borrowing from recharts library with custom wrapper' },
      { component: 'HeatmapGrid', suggestion: 'react-heatmap-grid', reason: 'Specialized visualization not in primary library' },
    ],
  },
  admin: {
    components: [
      { name: 'UserManagementTable',   type: 'data-display', confidence: 'high',   library: 'primary' },
      { name: 'RolePermissionsMatrix', type: 'data-display', confidence: 'medium', library: 'primary' },
      { name: 'AuditLogViewer',        type: 'data-display', confidence: 'medium', library: 'primary' },
      { name: 'SettingsForm',          type: 'form',         confidence: 'high',   library: 'primary' },
      { name: 'BillingOverview',       type: 'data-display', confidence: 'medium', library: 'primary' },
    ],
    gaps: [],
  },
};

const GENERATION_STEPS = [
  { id: 1, label: 'Parsing design structure',         duration: 1200 },
  { id: 2, label: 'Mapping to component library',     duration: 1800 },
  { id: 3, label: 'Resolving component gaps',         duration: 1400 },
  { id: 4, label: 'Building component graph',         duration: 2000 },
  { id: 5, label: 'Generating React component tree',  duration: 2500 },
  { id: 6, label: 'Applying design tokens',           duration: 1200 },
  { id: 7, label: 'Validating output structure',      duration: 800  },
  { id: 8, label: 'Finalizing preview assets',        duration: 600  },
];

const resolveTemplate = (projectType, prompt) => {
  const lower = (prompt || '').toLowerCase();
  if (lower.includes('crm') || lower.includes('contact') || lower.includes('sales')) return 'crm';
  if (lower.includes('analytic') || lower.includes('metric') || lower.includes('report')) return 'analytics';
  if (lower.includes('admin') || lower.includes('user management') || lower.includes('settings')) return 'admin';
  return projectType || 'dashboard';
};

const simulateGeneration = async (jobId, projectData, onStep) => {
  const templateKey = resolveTemplate(projectData.projectType, projectData.prompt);
  const template = COMPONENT_TEMPLATES[templateKey] || COMPONENT_TEMPLATES.dashboard;
  const dsInfo = DESIGN_SYSTEM_COVERAGE[projectData.designSystem] || DESIGN_SYSTEM_COVERAGE.material;

  // Start Claude generation in parallel — it runs while steps animate in the UI
  const aiCodePromise = generateComponentCode(
    projectData.projectType,
    projectData.prompt,
    projectData.designSystem
  ).catch((err) => {
    console.error('[AI] Code generation failed:', err.message);
    return null;
  });

  // Walk through generation steps with shortened delays (Claude runs in parallel)
  for (const step of GENERATION_STEPS) {
    await new Promise((r) => setTimeout(r, Math.min(step.duration, 800)));
    if (onStep) onStep(step);
  }

  // Wait for Claude to finish if it hasn't yet
  const generatedCode = await aiCodePromise;

  const hasGaps = template.gaps.length > 0;
  const resolvedGaps = template.gaps.map((g) => ({
    ...g,
    resolved: true,
    strategy: 'borrowed_from_alternative',
  }));

  return {
    jobId,
    status: 'complete',
    templateKey,
    designSystem: dsInfo,
    components: template.components,
    gaps: resolvedGaps,
    hasGaps,
    generatedCode,
    stats: {
      totalComponents: template.components.length,
      mappedComponents: template.components.filter((c) => c.confidence !== 'low').length,
      gapsResolved: resolvedGaps.length,
      coveragePercent: dsInfo.coverage,
    },
    generatedAt: new Date().toISOString(),
    previewUrl: `/project/${jobId}/preview`,
    downloadUrl: `/download/${jobId}`,
  };
};

module.exports = { simulateGeneration, DESIGN_SYSTEM_COVERAGE, GENERATION_STEPS };
