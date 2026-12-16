import api, { route } from '@forge/api';

export async function fetchConfluencePage(pageId) {
  if (typeof pageId !== 'string' || !/^\d{1,30}$/.test(pageId)) {
    throw new Error('Enter a valid Confluence page ID.');
  }
  const response = await api.asUser().requestConfluence(
    route`/wiki/api/v2/pages/${pageId}`,
    { headers: { Accept: 'application/json' } },
  );
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('You do not have permission to view this Confluence page, or the app needs an updated Confluence scope.');
    }
    if (response.status === 404) throw new Error(`Confluence page ${pageId} was not found or is not visible to your account.`);
    throw new Error(`Confluence returned ${response.status}. Try again or check the app permissions.`);
  }
  const body = await response.json();
  const base = body._links?.base || '';
  const webui = body._links?.webui || '';
  return {
    id: body.id,
    title: body.title || `Confluence page ${body.id}`,
    status: body.status || 'current',
    url: base && webui ? new URL(webui, base).toString() : '',
    sourceType: 'confluence',
  };
}
