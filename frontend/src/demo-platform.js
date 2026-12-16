const STORAGE_KEY = 'orbinex.demo.v1';
const TODAY = '2026-12-16T08:00:00.000Z';

function daysFromToday(offset) {
  const date = new Date(TODAY);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString();
}

function seedData() {
  const decisions = [
    {
      id: 'dec-checkout',
      title: 'Reduce checkout incidents below 0.5%',
      description: 'Improve checkout reliability by reducing failed payment and checkout sessions.',
      businessProblem: 'Customers abandon purchases when checkout fails, creating lost revenue and support volume.',
      expectedOutcome: 'Keep the checkout incident rate below 0.5% for a complete 30-day measurement window.',
      metricType: 'numeric', comparator: 'lt', baselineValue: 1.2, targetValue: 0.5, unit: '%',
      owner: 'Maya Chen', project: 'Checkout reliability',
      decisionDate: '2026-10-14', measurementStart: '2026-10-20T00:00:00.000Z',
      measurementDeadline: '2026-11-30T23:59:59.000Z', reviewDeadline: '2026-12-05T23:59:59.000Z',
      linkedJiraIssues: [
        { key: 'PAY-142', title: 'Add idempotency protection to payments', status: 'Done', url: 'https://example.atlassian.net/browse/PAY-142' },
        { key: 'PAY-156', title: 'Improve checkout retry handling', status: 'Done', url: 'https://example.atlassian.net/browse/PAY-156' },
        { key: 'PAY-163', title: 'Add checkout telemetry', status: 'In Progress', url: 'https://example.atlassian.net/browse/PAY-163' },
      ],
      linkedConfluencePages: [{ id: '88421', title: 'Checkout reliability decision record', url: 'https://example.atlassian.net/wiki/spaces/ENG/pages/88421' }],
      linkedPullRequests: [
        { id: 'PR-308', title: 'Payment retry guardrails', status: 'MERGED', url: 'https://bitbucket.org/example/payments/pull-requests/308' },
        { id: 'PR-319', title: 'Checkout metrics instrumentation', status: 'OPEN', url: 'https://bitbucket.org/example/payments/pull-requests/319' },
      ], createdAt: '2026-10-14T08:30:00.000Z', updatedAt: '2026-12-02T14:20:00.000Z', status: 'active', isDemo: true,
    },
    {
      id: 'dec-latency',
      title: 'Bring API p95 latency under 160 ms',
      description: 'Reduce slow API responses on the customer-facing catalogue and search endpoints.',
      businessProblem: 'High response times increase abandonment and degrade the perceived quality of the product.',
      expectedOutcome: 'Reduce p95 response time to 160 ms or lower.',
      metricType: 'numeric', comparator: 'lte', baselineValue: 240, targetValue: 160, unit: 'ms',
      owner: 'Noah Patel', project: 'Platform performance',
      decisionDate: '2026-10-22', measurementStart: '2026-11-01T00:00:00.000Z',
      measurementDeadline: '2026-12-02T23:59:59.000Z', reviewDeadline: '2026-12-08T23:59:59.000Z',
      linkedJiraIssues: [
        { key: 'API-84', title: 'Add catalogue query caching', status: 'Done', url: 'https://example.atlassian.net/browse/API-84' },
        { key: 'API-91', title: 'Review database query plan', status: 'Done', url: 'https://example.atlassian.net/browse/API-91' },
      ],
      linkedConfluencePages: [{ id: '88107', title: 'API latency reduction proposal', url: 'https://example.atlassian.net/wiki/spaces/PLAT/pages/88107' }],
      linkedPullRequests: [{ id: 'PR-327', title: 'Catalogue cache layer', status: 'MERGED', url: 'https://bitbucket.org/example/platform/pull-requests/327' }],
      createdAt: '2026-10-22T09:00:00.000Z', updatedAt: '2026-12-04T10:20:00.000Z', status: 'active', isDemo: true,
    },
    {
      id: 'dec-deploy',
      title: 'Increase deployment success rate to 99%',
      description: 'Improve release pipeline reliability and reduce failed deployments.',
      businessProblem: 'Failed deployments create rework and delay customer-facing improvements.',
      expectedOutcome: 'Achieve at least a 99% successful deployment rate across the measurement window.',
      metricType: 'numeric', comparator: 'gte', baselineValue: 96.8, targetValue: 99, unit: '%',
      owner: 'Avery Brooks', project: 'Developer experience',
      decisionDate: '2026-11-03', measurementStart: '2026-11-10T00:00:00.000Z',
      measurementDeadline: '2026-12-10T23:59:59.000Z', reviewDeadline: '2026-12-28T23:59:59.000Z',
      linkedJiraIssues: [
        { key: 'DX-201', title: 'Add deployment pre-flight checks', status: 'Done', url: 'https://example.atlassian.net/browse/DX-201' },
        { key: 'DX-214', title: 'Add automatic rollback criteria', status: 'In Progress', url: 'https://example.atlassian.net/browse/DX-214' },
      ],
      linkedConfluencePages: [{ id: '89012', title: 'Release health decision', url: 'https://example.atlassian.net/wiki/spaces/DX/pages/89012' }],
      linkedPullRequests: [{ id: 'PR-351', title: 'Deployment pre-flight checks', status: 'MERGED', url: 'https://bitbucket.org/example/devex/pull-requests/351' }],
      createdAt: '2026-11-03T11:15:00.000Z', updatedAt: '2026-12-11T08:30:00.000Z', status: 'active', isDemo: true,
    },
    {
      id: 'dec-support',
      title: 'Reduce support resolution time to 4 hours',
      description: 'Improve routing and knowledge reuse for common customer support requests.',
      businessProblem: 'Long resolution times frustrate customers and create avoidable support escalations.',
      expectedOutcome: 'Bring median first-contact resolution time to four hours or less.',
      metricType: 'numeric', comparator: 'lte', baselineValue: 7.5, targetValue: 4, unit: 'hours',
      owner: 'Jordan Ellis', project: 'Customer experience',
      decisionDate: '2026-12-02', measurementStart: '2026-12-05T00:00:00.000Z',
      measurementDeadline: '2026-12-31T23:59:59.000Z', reviewDeadline: '2027-01-10T23:59:59.000Z',
      linkedJiraIssues: [{ key: 'CX-74', title: 'Pilot smart ticket routing', status: 'In Progress', url: 'https://example.atlassian.net/browse/CX-74' }],
      linkedConfluencePages: [{ id: '89331', title: 'Support workflow improvement', url: 'https://example.atlassian.net/wiki/spaces/CX/pages/89331' }],
      linkedPullRequests: [], createdAt: '2026-12-02T12:00:00.000Z', updatedAt: '2026-12-13T09:40:00.000Z', status: 'active', isDemo: true,
    },
    {
      id: 'dec-coverage',
      title: 'Raise critical-path test coverage to 85%',
      description: 'Increase automated test coverage for the core order and payment journeys.',
      businessProblem: 'Critical flows have inconsistent regression protection before release.',
      expectedOutcome: 'Reach at least 85% line coverage across the agreed critical-path package.',
      metricType: 'numeric', comparator: 'gte', baselineValue: 68, targetValue: 85, unit: '%',
      owner: '', project: 'Quality engineering',
      decisionDate: '2026-10-01', measurementStart: '2026-10-10T00:00:00.000Z',
      measurementDeadline: '2026-11-20T23:59:59.000Z', reviewDeadline: '2026-12-01T23:59:59.000Z',
      linkedJiraIssues: [{ key: 'QA-112', title: 'Add payment edge-case tests', status: 'Done', url: 'https://example.atlassian.net/browse/QA-112' }],
      linkedConfluencePages: [],
      linkedPullRequests: [{ id: 'PR-286', title: 'Payment flow regression suite', status: 'MERGED', url: 'https://bitbucket.org/example/quality/pull-requests/286' }],
      createdAt: '2026-10-01T07:45:00.000Z', updatedAt: '2026-12-01T23:59:00.000Z', status: 'active', isDemo: true,
    },
  ];

  const evidence = [
    { id: 'ev-checkout', decisionId: 'dec-checkout', evidenceType: 'outcome_measurement', sourceType: 'monitoring', sourceReference: 'Grafana · checkout incident dashboard', observedValue: 0.42, unit: '%', description: '30-day checkout failure ratio from the production incident dashboard. Demo data.', measuredAt: '2026-11-30T15:00:00.000Z', submittedBy: 'Maya Chen', verificationStatus: 'accepted', createdAt: '2026-12-01T08:00:00.000Z', isDemo: true },
    { id: 'ev-latency', decisionId: 'dec-latency', evidenceType: 'outcome_measurement', sourceType: 'monitoring', sourceReference: 'Datadog · API latency board', observedValue: 184, unit: 'ms', description: 'p95 latency during the full measurement window. Demo data.', measuredAt: '2026-12-02T16:00:00.000Z', submittedBy: 'Noah Patel', verificationStatus: 'accepted', createdAt: '2026-12-03T08:10:00.000Z', isDemo: true },
    { id: 'ev-deploy', decisionId: 'dec-deploy', evidenceType: 'outcome_measurement', sourceType: 'manual', sourceReference: 'Release engineering summary', observedValue: 98.6, unit: '%', description: 'Submitted release success rate; awaiting evidence review. Demo data.', measuredAt: '2026-12-10T17:00:00.000Z', submittedBy: 'Avery Brooks', verificationStatus: 'pending', createdAt: '2026-12-11T09:00:00.000Z', isDemo: true },
    { id: 'ev-coverage-impl', decisionId: 'dec-coverage', evidenceType: 'implementation_signal', sourceType: 'jira', sourceReference: 'QA-112 · issue completed', observedValue: null, unit: '', description: 'Implementation progress signal only. It does not verify test coverage.', measuredAt: '2026-11-18T10:00:00.000Z', submittedBy: 'ORBINEX Jira connector (demo)', verificationStatus: 'accepted', createdAt: '2026-11-18T10:05:00.000Z', isDemo: true },
  ];

  const activity = [
    { id: 'act-1', decisionId: 'dec-checkout', action: 'Evidence accepted', actor: 'Maya Chen', timestamp: '2026-12-02T14:20:00.000Z', details: 'Production checkout incident metric reviewed and accepted.', isDemo: true },
    { id: 'act-2', decisionId: 'dec-latency', action: 'Outcome evaluated', actor: 'ORBINEX', timestamp: '2026-12-04T10:20:00.000Z', details: 'The accepted p95 latency measurement missed its target.', isDemo: true },
    { id: 'act-3', decisionId: 'dec-deploy', action: 'Evidence submitted', actor: 'Avery Brooks', timestamp: '2026-12-11T09:00:00.000Z', details: 'Deployment success measurement is awaiting review.', isDemo: true },
    { id: 'act-4', decisionId: 'dec-support', action: 'Decision updated', actor: 'Jordan Ellis', timestamp: '2026-12-13T09:40:00.000Z', details: 'Linked the pilot smart-ticket-routing issue.', isDemo: true },
    { id: 'act-5', decisionId: 'dec-coverage', action: 'Review deadline passed', actor: 'ORBINEX', timestamp: '2026-12-02T00:00:00.000Z', details: 'Ownership and outcome evidence are still missing.', isDemo: true },
  ];
  return { decisions, evidence, activity };
}

function uid(prefix) {
  const random = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${random}`;
}

function readState() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return seedData();
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed.decisions) || !Array.isArray(parsed.evidence) || !Array.isArray(parsed.activity)) return seedData();
    return parsed;
  } catch (error) {
    console.warn('ORBINEX demo data could not be read; restoring the sample workspace.', error);
    return seedData();
  }
}

function writeState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createDemoPlatform() {
  let state = readState();
  if (!localStorage.getItem(STORAGE_KEY)) writeState(state);

  const log = (decisionId, action, details, actor = 'You') => {
    state.activity.unshift({ id: uid('act'), decisionId, action, actor, details, timestamp: new Date().toISOString(), isDemo: true });
    state.activity = state.activity.slice(0, 150);
  };
  const persist = () => writeState(state);

  return {
    mode: 'demo',
    openUrl(url) { window.open(url, '_blank', 'noopener,noreferrer'); },
    async getBootstrap() {
      return structuredClone({ ...state, workspace: 'Acme Product Studio', mode: 'demo' });
    },
    async createDecision(input) {
      if (!input.title?.trim()) throw new Error('Add a decision title.');
      if (!input.project?.trim()) throw new Error('Add the project or team this decision belongs to.');
      const now = new Date().toISOString();
      const decision = {
        ...input,
        id: uid('dec'),
        title: input.title.trim(),
        linkedJiraIssues: input.linkedJiraIssues || [],
        linkedConfluencePages: input.linkedConfluencePages || [],
        linkedPullRequests: input.linkedPullRequests || [],
        status: 'active', isDemo: true, createdAt: now, updatedAt: now,
      };
      state.decisions.unshift(decision);
      log(decision.id, 'Decision created', 'A new decision and expected outcome were recorded.');
      persist();
      return structuredClone(decision);
    },
    async updateDecision(id, input) {
      const index = state.decisions.findIndex((item) => item.id === id);
      if (index < 0) throw new Error('This decision no longer exists. Refresh and try again.');
      state.decisions[index] = { ...state.decisions[index], ...input, id, updatedAt: new Date().toISOString() };
      log(id, 'Decision updated', 'Decision details or delivery references were changed.');
      persist();
      return structuredClone(state.decisions[index]);
    },
    async archiveDecision(id) {
      const item = state.decisions.find((decision) => decision.id === id);
      if (!item) throw new Error('This decision no longer exists.');
      item.status = item.status === 'archived' ? 'active' : 'archived';
      item.updatedAt = new Date().toISOString();
      log(id, item.status === 'archived' ? 'Decision archived' : 'Decision restored', `Status changed to ${item.status}.`);
      persist();
      return structuredClone(item);
    },
    async deleteDecision(id) {
      const found = state.decisions.some((item) => item.id === id);
      if (!found) throw new Error('This decision no longer exists.');
      state.decisions = state.decisions.filter((item) => item.id !== id);
      state.evidence = state.evidence.filter((item) => item.decisionId !== id);
      state.activity = state.activity.filter((item) => item.decisionId !== id);
      persist();
      return { ok: true };
    },
    async addEvidence(input) {
      if (!input.decisionId) throw new Error('Choose a decision for this evidence.');
      if (!input.description?.trim()) throw new Error('Add a short explanation of what this evidence shows.');
      if (input.evidenceType === 'outcome_measurement' && input.observedValue === '' && input.observedValue !== false) throw new Error('Enter the observed outcome value.');
      const item = {
        ...input,
        id: uid('ev'),
        evidenceType: input.evidenceType || 'outcome_measurement',
        verificationStatus: 'pending',
        submittedBy: 'You',
        createdAt: new Date().toISOString(),
        isDemo: true,
      };
      state.evidence.unshift(item);
      log(item.decisionId, 'Evidence submitted', 'New evidence is awaiting review.');
      persist();
      return structuredClone(item);
    },
    async reviewEvidence(id, status) {
      if (!['accepted', 'rejected', 'pending'].includes(status)) throw new Error('Unsupported evidence review state.');
      const item = state.evidence.find((evidence) => evidence.id === id);
      if (!item) throw new Error('This evidence item no longer exists.');
      item.verificationStatus = status;
      item.reviewedAt = new Date().toISOString();
      item.reviewedBy = 'You';
      log(item.decisionId, `Evidence ${status}`, `Evidence ${item.id} was marked ${status}.`);
      persist();
      return structuredClone(item);
    },
    async evaluateDecision(id) {
      const decision = state.decisions.find((item) => item.id === id);
      if (!decision) throw new Error('This decision no longer exists.');
      const result = window.OrbinexEvaluator.evaluateDecision(decision, state.evidence, new Date());
      decision.lastEvaluation = result;
      decision.updatedAt = new Date().toISOString();
      log(id, 'Outcome evaluated', result.explanation);
      persist();
      return structuredClone(result);
    },
    async resetDemo() {
      state = seedData();
      persist();
      return structuredClone(state);
    },
    async getJiraIssue(issueKey) {
      const issue = state.decisions.flatMap((d) => d.linkedJiraIssues || []).find((item) => item.key.toLowerCase() === String(issueKey).toLowerCase());
      if (!issue) throw new Error(`No demo Jira reference found for ${issueKey}. Atlassian is not connected in this preview.`);
      return structuredClone(issue);
    },
  };
}

export { seedData };
