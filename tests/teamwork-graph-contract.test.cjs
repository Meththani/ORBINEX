const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const integration = fs.readFileSync(path.join(root, 'src/backend/integrations/teamwork-graph.js'), 'utf8');
const manifest = fs.readFileSync(path.join(root, 'manifest.yml'), 'utf8');

test('Teamwork Graph integration uses Atlassian curated Jira hierarchy and development-artifact fields', () => {
  assert.match(integration, /jiraWorkItemHierarchy\(id: \$workItemAri, kinds:/);
  assert.match(integration, /jiraWorkItemDevelopmentArtifacts\(id: \$workItemAri/);
  assert.match(integration, /\[PARENT\]/);
  assert.match(integration, /\[CHILD\]/);
  assert.match(integration, /\[BLOCKS\]/);
  assert.match(integration, /\[BLOCKED_BY\]/);
  assert.match(integration, /\[LINKED\]/);
});

test('Jira hierarchy selection uses documented JiraWorkItem fields', () => {
  assert.match(integration, /JiraWorkItem \{ id key summary status \{ name \} webUrl \}/);
  assert.doesNotMatch(integration, /JiraWorkItem \{[^}]*\btitle\b/);
});

test('development-artifact selection reads documented pull-request and repository fields', () => {
  assert.match(integration, /ExternalPullRequest \{[\s\S]*?id[\s\S]*?title[\s\S]*?displayId[\s\S]*?url[\s\S]*?status[\s\S]*?provider \{ name \}/);
  assert.match(integration, /ExternalRepository \{[\s\S]*?id[\s\S]*?name/);
});

test('Teamwork Graph calls execute as the current Atlassian user and use Jira ARIs', () => {
  assert.match(integration, /api\.asUser\(\)\.requestTeamworkGraph\(query, variables\)/);
  assert.match(integration, /ari:cloud:jira:\$\{cloudId\}:issue\/\$\{issueId\}/);
  assert.match(integration, /jiraIssue\.id/);
});

test('manifest requests granular graph scopes for Jira issues, pull requests, and repositories', () => {
  assert.match(manifest, /read:graph:issue:jira/);
  assert.match(manifest, /read:graph:pull-request:external/);
  assert.match(manifest, /read:graph:repository:external/);
});
