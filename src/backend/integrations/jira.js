import api, { route } from '@forge/api';

const ISSUE_KEY = /^[A-Z][A-Z0-9]+-\d+$/i;

export async function fetchJiraIssue(issueKey) {
  if (typeof issueKey !== 'string' || !ISSUE_KEY.test(issueKey)) {
    throw new Error('Enter a valid Jira issue key, for example PAY-142.');
  }

  // asUser() ensures Jira permissions are evaluated for the current user.
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=summary,status,project,issuetype`,
    { headers: { Accept: 'application/json' } },
  );
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('You do not have permission to view this Jira issue, or the app needs an updated Jira scope.');
    }
    if (response.status === 404) throw new Error(`Jira issue ${issueKey} was not found or is not visible to your account.`);
    throw new Error(`Jira returned ${response.status}. Try again or check the app permissions.`);
  }
  const body = await response.json();
  let url = '';
  try {
    const selfUrl = body.self ? new URL(body.self) : null;
    if (selfUrl) url = `${selfUrl.origin}/browse/${encodeURIComponent(body.key)}`;
  } catch { /* A missing site URL means the issue remains a non-clickable reference. */ }
  return {
    key: body.key,
    id: body.id,
    title: body.fields?.summary || body.key,
    status: body.fields?.status?.name || 'Unknown',
    project: body.fields?.project?.name || '',
    issueType: body.fields?.issuetype?.name || '',
    url,
    sourceType: 'jira',
  };
}
