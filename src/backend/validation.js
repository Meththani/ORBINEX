const COMPARATORS = new Set(['lt', 'lte', 'gt', 'gte', 'eq', 'neq']);
const METRIC_TYPES = new Set(['numeric', 'boolean']);
const EVIDENCE_TYPES = new Set(['outcome_measurement', 'implementation_signal', 'supporting_document']);
const SOURCE_TYPES = new Set(['manual', 'monitoring', 'jira', 'confluence', 'bitbucket', 'other']);

export function requiredText(value, label, max = 2000) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${label} is required.`);
  const result = value.trim();
  if (result.length > max) throw new Error(`${label} must be ${max} characters or fewer.`);
  return result;
}

export function optionalText(value, label, max = 2000) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string') throw new Error(`${label} must be text.`);
  const result = value.trim();
  if (result.length > max) throw new Error(`${label} must be ${max} characters or fewer.`);
  return result;
}

export function numericOrNull(value, label) {
  if (value == null || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) throw new Error(`${label} must be a finite number.`);
  return parsed;
}

export function validDate(value, label, required = false) {
  if (!value) {
    if (required) throw new Error(`${label} is required.`);
    return null;
  }
  const result = new Date(value);
  if (Number.isNaN(result.getTime())) throw new Error(`${label} is not a valid date.`);
  return result.toISOString();
}

function cleanReferences(value, kind) {
  if (value == null) return [];
  if (!Array.isArray(value)) throw new Error(`Linked ${kind} references must be a list.`);
  if (value.length > 100) throw new Error(`A decision can have at most 100 linked ${kind} references.`);
  return value.map((item) => {
    if (!item || typeof item !== 'object') throw new Error(`Invalid ${kind} reference.`);
    const title = optionalText(item.title || item.name || item.key || item.id, `${kind} title`, 300);
    const url = optionalText(item.url, `${kind} URL`, 1000);
    if (url && !/^https:\/\//i.test(url)) throw new Error(`${kind} links must use HTTPS.`);
    return {
      id: optionalText(item.id, `${kind} ID`, 150) || undefined,
      key: optionalText(item.key, `${kind} key`, 100) || undefined,
      title,
      status: optionalText(item.status, `${kind} status`, 80) || 'Linked',
      url,
    };
  });
}

export function validateDecision(input, existing = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Decision data is invalid.');
  const metricType = input.metricType || existing.metricType || 'numeric';
  if (!METRIC_TYPES.has(metricType)) throw new Error('Choose a supported metric type.');
  const comparator = metricType === 'boolean' ? 'eq' : (input.comparator || existing.comparator || 'lte');
  if (!COMPARATORS.has(comparator)) throw new Error('Choose a supported comparison operator.');

  let targetValue;
  if (metricType === 'boolean') {
    if (![true, false, 'true', 'false'].includes(input.targetValue)) throw new Error('Choose a true or false target.');
    targetValue = input.targetValue === true || input.targetValue === 'true';
  } else {
    targetValue = numericOrNull(input.targetValue ?? existing.targetValue, 'Target value');
    if (targetValue === null) throw new Error('A valid numeric target is required.');
  }

  const measurementStart = validDate(input.measurementStart ?? existing.measurementStart, 'Measurement start', true);
  const measurementDeadline = validDate(input.measurementDeadline ?? existing.measurementDeadline, 'Measurement deadline', true);
  const reviewDeadline = validDate(input.reviewDeadline ?? existing.reviewDeadline, 'Review deadline', true);
  if (new Date(measurementDeadline) < new Date(measurementStart)) throw new Error('Measurement deadline must be on or after the measurement start.');
  if (new Date(reviewDeadline) < new Date(measurementDeadline)) throw new Error('Review deadline must be on or after the measurement deadline.');

  const decisionDate = validDate(input.decisionDate ?? existing.decisionDate ?? new Date().toISOString(), 'Decision date', true);
  const linkedJiraIssues = cleanReferences(input.linkedJiraIssues ?? existing.linkedJiraIssues, 'Jira');
  const linkedConfluencePages = cleanReferences(input.linkedConfluencePages ?? existing.linkedConfluencePages, 'Confluence');
  const linkedPullRequests = cleanReferences(input.linkedPullRequests ?? existing.linkedPullRequests, 'Bitbucket pull request');

  return {
    title: requiredText(input.title ?? existing.title, 'Decision title', 140),
    description: optionalText(input.description ?? existing.description, 'Description', 5000),
    businessProblem: optionalText(input.businessProblem ?? existing.businessProblem, 'Business problem', 5000),
    expectedOutcome: optionalText(input.expectedOutcome ?? existing.expectedOutcome, 'Expected outcome', 3000),
    metricType,
    comparator,
    baselineValue: metricType === 'boolean' ? null : numericOrNull(input.baselineValue ?? existing.baselineValue, 'Baseline value'),
    targetValue,
    unit: metricType === 'boolean' ? '' : optionalText(input.unit ?? existing.unit, 'Measurement unit', 40),
    owner: optionalText(input.owner ?? existing.owner, 'Owner', 200),
    project: requiredText(input.project ?? existing.project, 'Project or team', 200),
    decisionDate,
    measurementStart,
    measurementDeadline,
    reviewDeadline,
    linkedJiraIssues,
    linkedConfluencePages,
    linkedPullRequests,
  };
}

export function validateEvidence(input, decision) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Evidence data is invalid.');
  const evidenceType = input.evidenceType || 'outcome_measurement';
  const sourceType = input.sourceType || 'manual';
  if (!EVIDENCE_TYPES.has(evidenceType)) throw new Error('Choose a supported evidence type.');
  if (!SOURCE_TYPES.has(sourceType)) throw new Error('Choose a supported evidence source.');
  const measuredAt = validDate(input.measuredAt, 'Measurement date', true);
  let observedValue = null;
  if (evidenceType === 'outcome_measurement') {
    if (decision.metricType === 'boolean') {
      if (![true, false, 'true', 'false'].includes(input.observedValue)) throw new Error('Choose true or false for this measurement.');
      observedValue = input.observedValue === true || input.observedValue === 'true';
    } else {
      observedValue = numericOrNull(input.observedValue, 'Observed value');
      if (observedValue === null) throw new Error('A numeric observed value is required.');
    }
  }
  const sourceReference = optionalText(input.sourceReference, 'Source reference', 1000);
  if (/^https?:\/\//i.test(sourceReference) && !/^https:\/\//i.test(sourceReference)) throw new Error('Evidence links must use HTTPS.');

  return {
    evidenceType,
    sourceType,
    sourceReference,
    observedValue,
    unit: evidenceType === 'outcome_measurement' ? optionalText(input.unit || decision.unit, 'Measurement unit', 40) : '',
    description: requiredText(input.description, 'Evidence explanation', 3000),
    measuredAt,
  };
}

export function assertId(value, label = 'Record ID') {
  if (typeof value !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,119}$/.test(value)) throw new Error(`${label} is invalid.`);
  return value;
}
