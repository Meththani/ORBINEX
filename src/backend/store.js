import { createHash } from 'node:crypto';
import { kvs, WhereConditions } from '@forge/kvs';

const KEY_ROOT = 'orbinex#';

/**
 * App data is partitioned by Forge installation context. The raw context is
 * never written to storage keys or returned to the browser.
 */
export function tenantKey(context) {
  const installContext = context?.installContext
    || context?.installation?.id
    || context?.workspaceId
    || context?.cloudId;
  if (!installContext || typeof installContext !== 'string') {
    throw new Error('ORBINEX could not identify this Forge installation context. Reopen the app from Atlassian.');
  }
  return createHash('sha256').update(installContext).digest('hex').slice(0, 24);
}

function recordPrefix(tenant, type) {
  return `${KEY_ROOT}${tenant}#${type}#`;
}

function recordKey(tenant, type, id) {
  return `${recordPrefix(tenant, type)}${id}`;
}

export async function putRecord(tenant, type, id, value) {
  await kvs.set(recordKey(tenant, type, id), value);
  return value;
}

export async function getRecord(tenant, type, id) {
  return kvs.get(recordKey(tenant, type, id));
}

export async function removeRecord(tenant, type, id) {
  await kvs.delete(recordKey(tenant, type, id));
}

/**
 * KVS query is eventually consistent. This function follows cursors and caps
 * each call to 1,000 records so a large workspace cannot cause unbounded work.
 */
export async function listRecords(tenant, type, maxRecords = 1000) {
  const prefix = recordPrefix(tenant, type);
  const results = [];
  let cursor;
  const cap = Math.max(1, Math.min(Number(maxRecords) || 1000, 1000));

  do {
    let query = kvs.query().where('key', WhereConditions.beginsWith(prefix)).limit(Math.min(100, cap - results.length));
    if (cursor) query = query.cursor(cursor);
    const page = await query.getMany();
    for (const item of page?.results || []) {
      if (item?.value) results.push(item.value);
      if (results.length >= cap) break;
    }
    cursor = page?.nextCursor;
  } while (cursor && results.length < cap);

  return results;
}

export async function listDecisionEvidence(tenant, decisionId) {
  const evidence = await listRecords(tenant, 'evidence');
  return evidence.filter((item) => item.decisionId === decisionId);
}
