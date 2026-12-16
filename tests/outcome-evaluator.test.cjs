'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const evaluator = require('../src/shared/outcome-evaluator.js');

const NOW = '2026-12-16T08:00:00.000Z';
function decision(overrides = {}) {
  return {
    id: 'd-1',
    owner: 'A. Owner',
    metricType: 'numeric',
    comparator: 'lte',
    targetValue: 0.5,
    unit: '%',
    measurementStart: '2026-11-01T00:00:00.000Z',
    measurementDeadline: '2026-12-01T00:00:00.000Z',
    reviewDeadline: '2026-12-10T00:00:00.000Z',
    ...overrides,
  };
}
function evidence(overrides = {}) {
  return {
    id: 'e-1',
    decisionId: 'd-1',
    evidenceType: 'outcome_measurement',
    sourceType: 'manual',
    observedValue: 0.42,
    measuredAt: '2026-11-30T00:00:00.000Z',
    verificationStatus: 'accepted',
    ...overrides,
  };
}

test('returns ACHIEVED when accepted evidence satisfies a less-than-or-equal target', () => {
  const result = evaluator.evaluateDecision(decision(), [evidence()], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.ACHIEVED);
  assert.equal(result.actualValue, 0.42);
  assert.deepEqual(result.evidenceIds, ['e-1']);
});

test('returns NOT_ACHIEVED when a valid measurement misses the target', () => {
  const result = evaluator.evaluateDecision(decision(), [evidence({ observedValue: 0.71 })], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.NOT_ACHIEVED);
});

test('does not treat Jira implementation evidence as business outcome evidence', () => {
  const jiraSignal = evidence({ evidenceType: 'implementation_signal', sourceType: 'jira', observedValue: 100 });
  const result = evaluator.evaluateDecision(decision(), [jiraSignal], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.DECISION_DEBT);
  assert.equal(result.evidenceCount, 0);
});

test('returns UNVERIFIED after the measurement window when the review deadline has not passed', () => {
  const d = decision({ reviewDeadline: '2026-12-28T00:00:00.000Z' });
  const result = evaluator.evaluateDecision(d, [], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.UNVERIFIED);
});

test('returns DECISION_DEBT when the review deadline passes without required evidence', () => {
  const result = evaluator.evaluateDecision(decision(), [], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.DECISION_DEBT);
  assert.ok(result.missingRequirements.includes('accepted outcome evidence'));
});

test('returns MONITORING while the measurement period remains open', () => {
  const d = decision({
    measurementDeadline: '2026-12-31T00:00:00.000Z',
    reviewDeadline: '2027-01-10T00:00:00.000Z',
  });
  const result = evaluator.evaluateDecision(d, [], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.MONITORING);
});

test('returns MONITORING even with early evidence until the measurement period closes', () => {
  const d = decision({
    measurementDeadline: '2026-12-31T00:00:00.000Z',
    reviewDeadline: '2027-01-10T00:00:00.000Z',
  });
  const result = evaluator.evaluateDecision(d, [evidence({ measuredAt: '2026-12-12T00:00:00.000Z' })], NOW);
  assert.equal(result.verdict, evaluator.VERDICTS.MONITORING);
});

test('rejects evidence outside the defined measurement window', () => {
  const result = evaluator.evaluateDecision(decision(), [evidence({ measuredAt: '2026-10-01T00:00:00.000Z' })], NOW);
  assert.equal(result.evidenceCount, 0);
  assert.equal(result.verdict, evaluator.VERDICTS.DECISION_DEBT);
});

test('supports boolean outcomes', () => {
  const d = decision({ metricType: 'boolean', targetValue: true });
  const e = evidence({ observedValue: true });
  assert.equal(evaluator.evaluateDecision(d, [e], NOW).verdict, evaluator.VERDICTS.ACHIEVED);
});

test('calculates implementation progress separately from outcome verdicts', () => {
  const result = evaluator.implementationProgress({
    linkedJiraIssues: [{ status: 'Done' }, { status: 'In Progress' }, { status: 'To Do' }],
    linkedPullRequests: [{ status: 'MERGED' }],
  });
  assert.deepEqual(result, { total: 4, done: 2, inProgress: 1, percent: 50, outstanding: 2 });
});


test('evidence completeness reflects four required record components, not the evidence source label', () => {
  const d = decision();
  const withMonitoring = evidence({ sourceType: 'monitoring' });
  const withManual = evidence({ sourceType: 'manual' });
  const monitoringScore = evaluator.evaluateDecision(d, [withMonitoring], NOW).evidenceCompleteness;
  const manualScore = evaluator.evaluateDecision(d, [withManual], NOW).evidenceCompleteness;
  assert.equal(monitoringScore, 100);
  assert.equal(manualScore, 100);
  assert.equal(evaluator.evaluateDecision(decision({ owner: '' }), [withManual], NOW).evidenceCompleteness, 75);
});
