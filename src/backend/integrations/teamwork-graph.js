import api from '@forge/api';
import { fetchJiraIssue } from './jira.js';

const RELATIONSHIP_KINDS = [
  ['PARENT', 'Parent of'],
  ['CHILD', 'Child of'],
  ['BLOCKS', 'Blocks'],
  ['BLOCKED_BY', 'Blocked by'],
  ['LINKED', 'Linked to'],
];
const MAX_ISSUES_PER_DECISION = 12;
const FIRST_PER_CONNECTION = 25;

const HIERARCHY_QUERY = `
  query OrbinexJiraRelationships($workItemAri: ID!) {
    parent: jiraWorkItemHierarchy(id: $workItemAri, kinds: [PARENT], first: ${FIRST_PER_CONNECTION}) {
      edges { node { ... on JiraWorkItem { id key summary status { name } webUrl } } }
      pageInfo { hasNextPage }
    }
    child: jiraWorkItemHierarchy(id: $workItemAri, kinds: [CHILD], first: ${FIRST_PER_CONNECTION}) {
      edges { node { ... on JiraWorkItem { id key summary status { name } webUrl } } }
      pageInfo { hasNextPage }
    }
    blocks: jiraWorkItemHierarchy(id: $workItemAri, kinds: [BLOCKS], first: ${FIRST_PER_CONNECTION}) {
      edges { node { ... on JiraWorkItem { id key summary status { name } webUrl } } }
      pageInfo { hasNextPage }
    }
    blockedBy: jiraWorkItemHierarchy(id: $workItemAri, kinds: [BLOCKED_BY], first: ${FIRST_PER_CONNECTION}) {
      edges { node { ... on JiraWorkItem { id key summary status { name } webUrl } } }
      pageInfo { hasNextPage }
    }
    linked: jiraWorkItemHierarchy(id: $workItemAri, kinds: [LINKED], first: ${FIRST_PER_CONNECTION}) {
      edges { node { ... on JiraWorkItem { id key summary status { name } webUrl } } }
      pageInfo { hasNextPage }
    }
  }
`;

const DEVELOPMENT_ARTIFACTS_QUERY = `
  query OrbinexJiraDevelopmentArtifacts($workItemAri: ID!) {
    jiraWorkItemDevelopmentArtifacts(id: $workItemAri, first: ${FIRST_PER_CONNECTION}) {
      edges {
        node {
          __typename
          ... on ExternalPullRequest {
            id
            title
            displayId
            url
            status
            provider { name }
          }
          ... on ExternalRepository {
            id
            name
          }
        }
      }
      pageInfo { hasNextPage }
    }
  }
`;

function buildJiraWorkItemAri(cloudId, issueId) {
  if (typeof cloudId !== 'string' || !cloudId.trim()) {
    throw new Error('The Atlassian site cloud ID was not available in Forge context.');
  }
  if (!/^\d+$/.test(String(issueId || ''))) {
    throw new Error('Jira returned an invalid numeric issue ID; the Teamwork Graph ARI cannot be created.');
  }
  return `ari:cloud:jira:${cloudId}:issue/${issueId}`;
}

function connectionNodes(connection) {
  return Array.isArray(connection?.edges)
    ? connection.edges.map((edge) => edge?.node).filter(Boolean)
    : [];
}

function normalizeJiraNode(node) {
  return {
    id: String(node.id || ''),
    key: String(node.key || ''),
    title: String(node.title || node.summary || node.key || 'Related Jira work item'),
    status: String(node.status?.name || node.status || 'Unknown'),
    url: String(node.webUrl || ''),
  };
}

async function requestGraph(query, variables) {
  const response = await api.asUser().requestTeamworkGraph(query, variables);
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`Teamwork Graph returned an unreadable response (${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(`Teamwork Graph returned HTTP ${response.status}. Check Forge preview availability and the app's granted graph scopes.`);
  }
  const errors = Array.isArray(body?.errors) ? body.errors : [];
  if (errors.length && !body?.data) {
    const message = errors.map((item) => item?.message).filter(Boolean).join('; ');
    throw new Error(message || 'Teamwork Graph rejected the query. Check the query schema and granted graph scopes.');
  }
  return { data: body?.data || {}, errors };
}

/**
 * Discover Jira hierarchy and linked development artifacts for a decision.
 * All queries run as the currently authenticated Atlassian user. Curated
 * queries are used instead of raw cypherQuery, which is unavailable to new apps.
 */
export async function discoverDecisionRelationships(decision, cloudId) {
  const linkedIssues = Array.isArray(decision?.linkedJiraIssues) ? decision.linkedJiraIssues : [];
  if (!linkedIssues.length) {
    throw new Error('Link at least one Jira issue to this decision before running Teamwork Graph discovery.');
  }

  const issuesToCheck = linkedIssues.slice(0, MAX_ISSUES_PER_DECISION);
  const relationships = [];
  const pullRequests = [];
  const repositories = [];
  const warnings = [];
  const processedSources = [];

  if (linkedIssues.length > MAX_ISSUES_PER_DECISION) {
    warnings.push(`Only the first ${MAX_ISSUES_PER_DECISION} linked Jira issues were queried in this run.`);
  }

  // Sequential requests avoid creating a burst of graph API traffic for one decision.
  for (const linkedIssue of issuesToCheck) {
    const issueKey = String(linkedIssue?.key || '').trim();
    if (!issueKey) continue;

    let jiraIssue;
    try {
      jiraIssue = await fetchJiraIssue(issueKey);
    } catch (error) {
      warnings.push(`${issueKey}: ${error?.message || 'Jira issue could not be read.'}`);
      continue;
    }

    let workItemAri;
    try {
      workItemAri = buildJiraWorkItemAri(cloudId, jiraIssue.id);
    } catch (error) {
      warnings.push(`${issueKey}: ${error.message}`);
      continue;
    }

    try {
      const [hierarchyResult, artifactsResult] = await Promise.all([
        requestGraph(HIERARCHY_QUERY, { workItemAri }),
        requestGraph(DEVELOPMENT_ARTIFACTS_QUERY, { workItemAri }),
      ]);
      processedSources.push({ key: issueKey, ari: workItemAri });

      for (const graphError of [...hierarchyResult.errors, ...artifactsResult.errors]) {
        if (graphError?.message) warnings.push(`${issueKey}: ${String(graphError.message).slice(0, 240)}`);
      }

      const hierarchy = hierarchyResult.data || {};
      for (const [alias, label] of RELATIONSHIP_KINDS) {
        const field = alias === 'BLOCKED_BY' ? 'blockedBy' : alias.toLowerCase();
        const connection = hierarchy[field];
        if (connection?.pageInfo?.hasNextPage) {
          warnings.push(`${issueKey}: more than ${FIRST_PER_CONNECTION} ${label.toLowerCase()} relationships exist; only the first page is shown.`);
        }
        for (const node of connectionNodes(connection)) {
          const target = normalizeJiraNode(node);
          if (!target.id && !target.key) continue;
          relationships.push({ sourceKey: issueKey, kind: alias, label, target });
        }
      }

      const artifactConnection = artifactsResult.data?.jiraWorkItemDevelopmentArtifacts;
      if (artifactConnection?.pageInfo?.hasNextPage) {
        warnings.push(`${issueKey}: more than ${FIRST_PER_CONNECTION} development artifacts exist; only the first page is shown.`);
      }
      for (const node of connectionNodes(artifactConnection)) {
        if (node.__typename === 'ExternalPullRequest') {
          pullRequests.push({
            id: String(node.id || ''),
            sourceKey: issueKey,
            title: String(node.title || 'Untitled pull request'),
            displayId: String(node.displayId || ''),
            url: String(node.url || ''),
            status: String(node.status || 'UNKNOWN'),
            provider: String(node.provider?.name || 'External provider'),
          });
        } else if (node.__typename === 'ExternalRepository') {
          repositories.push({
            id: String(node.id || ''),
            sourceKey: issueKey,
            name: String(node.name || 'Unnamed repository'),
          });
        }
      }
    } catch (error) {
      warnings.push(`${issueKey}: ${error?.message || 'Teamwork Graph query failed.'}`);
    }
  }

  const uniqueBy = (items, getKey) => [...new Map(items.map((item) => [getKey(item), item])).values()];
  const dedupedRelationships = uniqueBy(relationships, (item) => `${item.sourceKey}:${item.kind}:${item.target.id || item.target.key}`);
  const dedupedPullRequests = uniqueBy(pullRequests, (item) => item.id || `${item.sourceKey}:${item.displayId}:${item.title}`);
  const dedupedRepositories = uniqueBy(repositories, (item) => item.id || `${item.sourceKey}:${item.name}`);

  warnings.push('Teamwork Graph results are permission-filtered for the current user. An empty result can mean no indexed relationship or a graph object scope that has not been granted.');
  warnings.push('Pull requests appear only when the relevant source repository is connected and indexed in Teamwork Graph.');

  return {
    sourceIssues: processedSources,
    relationships: dedupedRelationships,
    pullRequests: dedupedPullRequests,
    repositories: dedupedRepositories,
    warnings,
    checkedAt: new Date().toISOString(),
    api: 'Atlassian Teamwork Graph curated queries',
  };
}

/** Lightweight endpoint check shown in Settings. */
export async function checkTeamworkGraph() {
  const query = 'query OrbinexGraphHealth { echo(myString: "ORBINEX Teamwork Graph connection check") }';
  try {
    const { data } = await requestGraph(query, {});
    return {
      connected: Boolean(data?.echo),
      relationships: [],
      message: data?.echo
        ? 'Teamwork Graph API responded. Run discovery from Decision Graph to fetch linked Jira relationships and development artifacts.'
        : 'Teamwork Graph responded, but the health-check field returned no value.',
    };
  } catch (error) {
    return {
      connected: false,
      relationships: [],
      message: error?.message || 'Teamwork Graph is unavailable for this installation or user.',
    };
  }
}
