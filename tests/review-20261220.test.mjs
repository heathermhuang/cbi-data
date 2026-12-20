import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { freshness } from '../src/core/index.mjs';

const read = async path => JSON.parse(await readFile(path, 'utf8'));
test('December review preserves old records, maps every revision and retains unresolved evidence', async () => {
  const release = '2026-12-20.1';
  const base = 'dist/' + release;
  const changes = await read('data/changes/' + release + '.json');
  const registry = (await read('monitor/sources.json')).sources;
  let count = 0;
  for (const change of changes) {
    const file = '/programmes/' + change.programmeId + '.json';
    const old = await read('dist/' + change.from + file);
    const next = await read(base + file);
    assert.deepEqual(old.claims.map(c => c.revisionId), change.beforeRevisionIds);
    assert.deepEqual(next.claims.map(c => c.revisionId), change.afterRevisionIds);
    for (const c of next.claims) {
      const prior = old.claims.find(p => p.id === c.id);
      assert.notEqual(c.revisionId, prior.revisionId);
      assert.equal(c.reviewedAt,'2026-12-20');
      assert.ok(c.reviewDueAt > c.reviewedAt && c.reviewDueAt <= '2027-01-03');
      for (const e of c.evidence) assert.ok(registry.some(s => s.sourceIds.includes(e.sourceId) && s.claimIds.includes(c.id)), c.id + ' ' + e.sourceId);
      if (c.id === 'cbi-tur-editorial-update') {
        assert.equal(c.verification, 'unverified');
        assert.equal(freshness(c,'2026-12-20T04:00:00Z').requiresRecheck, true);
      }
      if (c.id === 'cbi-nru-keyNote') assert.match(c.value,/30 June 2027.*31 December 2026/);
      if (c.id === 'cbi-grd-keyNote') assert.match(c.value,/proposed, not agreed/);
      if (c.id === 'cbi-lca-keyNote') assert.match(c.value,/board.*negotiations/);
      count++;
    }
  }
  assert.equal(count,354);
});
