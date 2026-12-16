import { invoke, router, view } from '@forge/bridge';

type Payload = Record<string, unknown>;

export async function createForgePlatform() {
  const context = await view.getContext();
  const call = <T>(resolverName: string, payload: Payload = {}) => invoke<T>(resolverName, payload);
  return {
    mode: 'forge',
    context,
    openUrl: (url: string) => router.open(url),
    getBootstrap: () => call<{ decisions: unknown[]; evidence: unknown[]; activity: unknown[]; workspace?: string }>('getBootstrap', { hostContext: context }),
    createDecision: (payload: Payload) => call('createDecision', payload),
    updateDecision: (id: string, payload: Payload) => call('updateDecision', { id, ...payload }),
    archiveDecision: (id: string) => call('archiveDecision', { id }),
    deleteDecision: (id: string) => call('deleteDecision', { id }),
    addEvidence: (payload: Payload) => call('addEvidence', payload),
    reviewEvidence: (id: string, status: string) => call('reviewEvidence', { id, status }),
    evaluateDecision: (id: string) => call('evaluateDecision', { id }),
    getJiraIssue: (issueKey: string) => call('getJiraIssue', { issueKey }),
    getConfluencePage: (pageId: string) => call('getConfluencePage', { pageId }),
    checkTeamworkGraph: () => call('checkTeamworkGraph'),
    discoverTeamworkGraph: (decisionId: string) => call('discoverTeamworkGraph', { decisionId }),
  };
}
