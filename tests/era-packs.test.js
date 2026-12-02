import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateEraPackDownload, initialEraPackState, transitionEraPackState } from '../js/era-packs.js';

const pack = { id: 'future-florence', title: 'Future Florence', bytes: 120 };

test('OGS-005: an era pack needs consent, a storage estimate, and a safe failure state', () => {
  assert.equal(evaluateEraPackDownload(pack, { quota: 1_000, usage: 100 }, false).status, 'needs-consent');
  assert.equal(evaluateEraPackDownload(pack, { quota: 200, usage: 100 }, true).status, 'insufficient-storage');
  assert.equal(evaluateEraPackDownload(pack, { quota: 1_000, usage: 100 }, true).status, 'ready');
  assert.deepEqual(transitionEraPackState(initialEraPackState(pack), 'failed'), { ...initialEraPackState(pack), status: 'failed' });
});

test('Egypt art downloads only after consent and a successful quota check', async () => {
  const { downloadEraPack, getEraPackStatus } = await import('../js/era-packs.js');
  const content = {
    pack: { id: 'egypt', bytes: 120 },
    art: { backdrop: 'assets/era-packs/egypt/river.webp', mentor: 'assets/era-packs/egypt/merit.webp', tableau: 'assets/era-packs/egypt/gauge.webp' }
  };
  const saved = new Set();
  let downloadCount = 0;
  let downloadsFail = false;
  const dependencies = {
    storage: { estimate: async () => ({ quota: 100, usage: 20 }) },
    caches: {
      match: async href => saved.has(href) ? new Response('art') : undefined,
      open: async () => ({
        addAll: async urls => {
          downloadCount++;
          if (downloadsFail) throw new Error('Offline');
          urls.forEach(url => saved.add(url));
        }
      })
    }
  };

  assert.equal(await getEraPackStatus(content, dependencies), 'available-online');
  assert.equal(await downloadEraPack(content, dependencies), 'insufficient-storage');
  assert.equal(downloadCount, 0);
  dependencies.storage.estimate = async () => ({ quota: 1000, usage: 20 });
  downloadsFail = true;
  assert.equal(await downloadEraPack(content, dependencies), 'failed');
  assert.equal(await getEraPackStatus(content, dependencies), 'available-online');
  downloadsFail = false;
  assert.equal(await downloadEraPack(content, dependencies), 'available-offline');
  assert.equal(saved.size, 3);
  assert.equal(await getEraPackStatus(content, dependencies), 'available-offline');
  assert.equal(await downloadEraPack(content, dependencies), 'available-offline');
  assert.equal(downloadCount, 2);
  saved.delete([...saved][0]);
  assert.equal(await getEraPackStatus(content, dependencies), 'available-online');
});
