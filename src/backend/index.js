import Resolver from '@forge/resolver';
import evaluator from '../shared/outcome-evaluator.js';
import {
  getRecord,
  listDecisionEvidence,
  listRecords,
  putRecord,
  removeRecord,
  tenantKey,
} from './store.js';
import { assertId, optionalText, validateDecision, validateEvidence } from './validation.js';
import { fetchJiraIssue } from './integrations/jira.js';
import { fetchConfluencePage } from './integrations/confluence.js';
import { checkTeamworkGraph, discoverDecisionRelationships } from './integrations/teamwork-graph.js';

const resolver = new Resolver();
const now = () => new Date().toISOString();
const uid = (prefix) => `${prefix}-${crypto.randomUUID()}`;

function actor(context) {
  const accountId = context?.accountId || context?.actorAccountId || context?.principal?.accountId;
  return accountId ? `Atlassian user ${String(accountId).slice(0, 8)}` : 'Atlassian user';
}

async function recordActivity(tenant, decisionId, action, details, context) {
  const item = {
    id: uid('act'), decisionId, action,
    actor: actor(context), timestamp: now(), details: optionalText(details, 'Activity details', 1000),
  };
  await putRecord(tenant, 'activity', item.id, item);
  return item;
}

function assertAuthenticated(context) {
  if (!context?.accountId && !context?.actorAccountId && !context?.principal?.accountId) {
    throw new Error('Sign in to Atlassian before using ORBINEX.');
  }
}

async function requireDecision(tenant, id) {
  const decisionId = assertId(id, 'Decision ID');
  const decision = await getRecord(tenant, 'decision', decisionId);
  if (!decision) throw new Error('This decision does not exist or is no longer available.');
  return decision;
}

resolver.define('getBootstrap', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const [decisions, evidence, activity] = await Promise.all([
    listRecords(tenant, 'decision', 1000),
    listRecords(tenant, 'evidence', 2000),
    listRecords(tenant, 'activity', 1000),
  ]);
  decisions.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
  evidence.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  activity.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Resolve the current Atlassian resource when this UI is opened as an issue
  // panel or Confluence macro. Failures are shown as context warnings, not
  // silently substituted with invented data.
  const hostContext = payload?.hostContext || {};
  const extension = hostContext?.extension || context?.extension || {};
  const issueKey = extension?.issue?.key || hostContext?.issueKey || hostContext?.issue?.key || extension?.issueKey || context?.issue?.key;
  const pageId = extension?.content?.id || hostContext?.pageId || hostContext?.content?.id || extension?.contentId || extension?.page?.id;
  let hostResource = null;
  if (issueKey) {
    try {
      hostResource = { type: 'jira', ...(await fetchJiraIssue(String(issueKey))) };
    } catch (error) {
      hostResource = { type: 'jira', key: String(issueKey), message: error?.message || 'Jira issue details could not be loaded.' };
    }
  } else if (pageId) {
    try {
      hostResource = { type: 'confluence', ...(await fetchConfluencePage(String(pageId))) };
    } catch (error) {
      hostResource = { type: 'confluence', id: String(pageId), message: error?.message || 'Confluence page details could not be loaded.' };
    }
  }

  return {
    decisions,
    evidence,
    activity: activity.slice(0, 500),
    workspace: 'Atlassian workspace',
    hostResource,
    mode: 'forge',
  };
});

resolver.define('createDecision', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const validated = validateDecision(payload);
  const timestamp = now();
  const decision = {
    ...validated,
    id: uid('dec'),
    status: 'active',
    createdBy: actor(context),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  await putRecord(tenant, 'decision', decision.id, decision);
  await recordActivity(tenant, decision.id, 'Decision created', 'A new decision and expected outcome were recorded.', context);
  return decision;
});

resolver.define('updateDecision', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.id, 'Decision ID');
  const previous = await requireDecision(tenant, id);
  const validated = validateDecision(payload, previous);
  const decision = { ...previous, ...validated, updatedAt: now() };
  await putRecord(tenant, 'decision', id, decision);
  await recordActivity(tenant, id, 'Decision updated', 'Decision details or delivery references were changed.', context);
  return decision;
});

resolver.define('archiveDecision', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.id, 'Decision ID');
  const previous = await requireDecision(tenant, id);
  const decision = { ...previous, status: previous.status === 'archived' ? 'active' : 'archived', updatedAt: now() };
  await putRecord(tenant, 'decision', id, decision);
  await recordActivity(tenant, id, decision.status === 'archived' ? 'Decision archived' : 'Decision restored', `Status changed to ${decision.status}.`, context);
  return decision;
});

resolver.define('deleteDecision', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.id, 'Decision ID');
  await requireDecision(tenant, id);
  const evidence = await listDecisionEvidence(tenant, id);
  const activity = (await listRecords(tenant, 'activity', 1000)).filter((item) => item.decisionId === id);
  await Promise.all([
    removeRecord(tenant, 'decision', id),
    ...evidence.map((item) => removeRecord(tenant, 'evidence', item.id)),
    ...activity.map((item) => removeRecord(tenant, 'activity', item.id)),
  ]);
  return { ok: true };
});

resolver.define('addEvidence', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const decisionId = assertId(payload?.decisionId, 'Decision ID');
  const decision = await requireDecision(tenant, decisionId);
  const validated = validateEvidence(payload, decision);
  const evidence = {
    ...validated,
    id: uid('ev'),
    decisionId,
    submittedBy: actor(context),
    verificationStatus: 'pending',
    createdAt: now(),
  };
  await putRecord(tenant, 'evidence', evidence.id, evidence);
  await recordActivity(tenant, decisionId, 'Evidence submitted', 'New evidence is awaiting review.', context);
  return evidence;
});

resolver.define('reviewEvidence', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.id, 'Evidence ID');
  const status = payload?.status;
  if (!['accepted', 'rejected', 'pending'].includes(status)) throw new Error('Choose accepted, rejected, or pending as the review status.');
  const evidence = await getRecord(tenant, 'evidence', id);
  if (!evidence) throw new Error('This evidence item does not exist or is no longer available.');
  await requireDecision(tenant, evidence.decisionId);
  const reviewed = { ...evidence, verificationStatus: status, reviewedAt: now(), reviewedBy: actor(context) };
  await putRecord(tenant, 'evidence', id, reviewed);
  await recordActivity(tenant, evidence.decisionId, `Evidence ${status}`, `Evidence ${id} was marked ${status}.`, context);
  return reviewed;
});

resolver.define('evaluateDecision', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.id, 'Decision ID');
  const decision = await requireDecision(tenant, id);
  const evidence = await listDecisionEvidence(tenant, id);
  const result = evaluator.evaluateDecision(decision, evidence, new Date());
  const evaluated = { ...decision, lastEvaluation: result, updatedAt: now() };
  await putRecord(tenant, 'decision', id, evaluated);
  await recordActivity(tenant, id, 'Outcome evaluated', result.explanation, context);
  return result;
});

resolver.define('getJiraIssue', async ({ payload, context }) => {
  assertAuthenticated(context);
  return fetchJiraIssue(payload?.issueKey);
});

resolver.define('getConfluencePage', async ({ payload, context }) => {
  assertAuthenticated(context);
  return fetchConfluencePage(String(payload?.pageId || ''));
});

resolver.define('checkTeamworkGraph', async ({ context }) => {
  assertAuthenticated(context);
  return checkTeamworkGraph();
});

resolver.define('discoverTeamworkGraph', async ({ payload, context }) => {
  assertAuthenticated(context);
  const tenant = tenantKey(context);
  const id = assertId(payload?.decisionId, 'Decision ID');
  const decision = await requireDecision(tenant, id);
  return discoverDecisionRelationships(decision, context?.cloudId);
});

export const handler = resolver.getDefinitions();
