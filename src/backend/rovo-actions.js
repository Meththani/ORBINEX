import evaluator from '../shared/outcome-evaluator.js';
import { getRecord, listDecisionEvidence, listRecords, tenantKey } from './store.js';
import { assertId } from './validation.js';

function contextTenant(context) {
  if (!context?.accountId && !context?.actorAccountId && !context?.principal?.accountId) {
    throw new Error('Sign in to Atlassian to use ORBINEX actions.');
  }
  return tenantKey(context);
}

function summarize(decision, evidence) {
  const verdict = evaluator.evaluateDecision(decision, evidence, new Date());
  return {
    id: decision.id,
    title: decision.title,
    project: decision.project,
    owner: decision.owner || 'Unassigned',
    expectedOutcome: decision.expectedOutcome,
    target: `${decision.comparator || 'target'} ${decision.targetValue}${decision.unit ? ` ${decision.unit}` : ''}`,
    verdict: verdict.verdict,
    explanation: verdict.explanation,
    actualValue: verdict.actualValue,
    measuredAt: verdict.measuredAt,
    evidenceIds: verdict.evidenceIds,
    missingRequirements: verdict.missingRequirements,
    jiraIssues: (decision.linkedJiraIssues || []).map((item) => item.key),
    confluencePages: (decision.linkedConfluencePages || []).map((item) => item.id),
  };
}

export async function searchDecisions(payload = {}, context) {
  const tenant = contextTenant(context);
  const query = String(payload?.query || '').trim().toLowerCase();
  const decisions = await listRecords(tenant, 'decision', 1000);
  const matches = decisions.filter((decision) => {
    if (!query) return true;
    return [decision.title, decision.project, decision.owner, decision.expectedOutcome, decision.status]
      .some((field) => String(field || '').toLowerCase().includes(query));
  }).slice(0, 50);
  const records = await Promise.all(matches.map(async (decision) => {
    const evidence = await listDecisionEvidence(tenant, decision.id);
    return summarize(decision, evidence);
  }));
  return { count: records.length, results: records, note: 'Only stored ORBINEX records are returned. Jira completion is not treated as outcome proof.' };
}

export async function getOutcome(payload = {}, context) {
  const tenant = contextTenant(context);
  const id = assertId(payload?.decisionId, 'Decision ID');
  const decision = await getRecord(tenant, 'decision', id);
  if (!decision) throw new Error('Decision not found.');
  const evidence = await listDecisionEvidence(tenant, id);
  return { decision: summarize(decision, evidence), evidence };
}

export async function listUnverified(payload = {}, context) {
  const tenant = contextTenant(context);
  const decisions = await listRecords(tenant, 'decision', 1000);
  const output = [];
  for (const decision of decisions) {
    const evidence = await listDecisionEvidence(tenant, decision.id);
    const summary = summarize(decision, evidence);
    if (['UNVERIFIED', 'DECISION_DEBT', 'MONITORING'].includes(summary.verdict)) output.push(summary);
  }
  return {
    count: output.length,
    results: output.slice(0, 100),
    note: 'Monitoring is included because the measurement window is still active. No missing metric is inferred as a failure.',
  };
}
