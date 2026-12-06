import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import vm from 'node:vm';

const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
const gamePage = await readFile(new URL('../maestros-secret.html', import.meta.url), 'utf8');
const lifecycle = await readFile(new URL('../js/pwa-lifecycle.js', import.meta.url), 'utf8');
const eraContent = await readFile(new URL('../js/era-content.js', import.meta.url), 'utf8');
const gameCore = await readFile(new URL('../js/game-core.js', import.meta.url), 'utf8');
const expeditionCore = await readFile(new URL('../js/expedition-core.js', import.meta.url), 'utf8');
const coreAssets = worker.match(/const CORE_ASSETS = \[([\s\S]*?)\];/)[1];

function installWorker(addAll) {
  const handlers = new Map();
  const scope = 'https://example.test/ancient-secrets/';
  vm.runInNewContext(worker, {
    URL,
    Request,
    caches: { open: async () => ({ addAll }) },
    self: {
      registration: { scope },
      addEventListener: (type, handler) => handlers.set(type, handler)
    }
  });
  let installation;
  handlers.get('install')({ waitUntil: work => { installation = work; } });
  return installation;
}

test('OGS-001/003: install bypasses fresh old HTTP-cache entries for every unversioned entry page', async () => {
  const batches = [];
  await installWorker(async inputs => {
    batches.push(Array.from(inputs, input => input instanceof Request
      ? input
      : new Request(new URL(input, 'https://example.test/ancient-secrets/'))));
  });
  assert.equal(batches.length, 1, 'core precache stays one all-of install batch');
  for (const path of ['', 'index.html', 'maestros-secret.html']) {
    const url = `https://example.test/ancient-secrets/${path}`;
    const request = batches[0].find(entry => entry.url === url);
    assert.ok(request, `missing entry page: ${url}`);
    assert.equal(request.cache, 'reload', `${url} must bypass fresh old HTTP-cache HTML`);
  }
  for (const request of batches[0].filter(entry => !['/ancient-secrets/', '/ancient-secrets/index.html', '/ancient-secrets/maestros-secret.html'].includes(new URL(entry.url).pathname))) {
    assert.equal(request.cache, 'default', `${request.url} retains existing cache behavior`);
  }
});

test('OGS-001/003: install rejects when the core precache batch fails', async () => {
  const failure = new Error('one core asset failed');
  let batches = 0;
  await assert.rejects(installWorker(async () => {
    batches += 1;
    throw failure;
  }), error => error === failure);
  assert.equal(batches, 1);
});

test('OGS-001 and OGS-002: the service worker precaches the local shell and excludes unsafe traffic', () => {
  for (const asset of [
    './maestros-secret.html', './index.html', './js/game-core.js?rev=v25', './js/expedition-core.js?rev=v25',
    './js/era-content.js?rev=v25', './js/guidance-client.js?rev=v32', './js/browser-storage.js?rev=v14',
    './js/runtime-config.js?rev=v14', './js/era-packs.js?rev=v25', './js/pwa-lifecycle.js?rev=v36',
    './js/codex-history.js?rev=v28', './js/codex-audio.js?rev=v31', './assets/fonts/fonts.css',
    './assets/icons/app-192.png', './assets/icons/app-512.png', './assets/audio/maestro.mp3?rev=v31'
  ]) assert.match(worker, new RegExp(asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

  assert.doesNotMatch(coreAssets, /assets\/(?:eras|era-packs)\//);
  assert.match(worker, /url\.pathname\.startsWith\(babylonArtPath\(\)\)/);
  assert.match(worker, /cache\.put\(request,response\.clone\(\)\)/);

  assert.match(worker, /request\.method\s*!==\s*['"]GET['"]/);
  assert.match(worker, /url\.origin\s*!==\s*self\.location\.origin/);
  assert.match(worker, /workers/);
  assert.match(worker, /caches\.open\(cacheName\(\)\)/);
  assert.match(worker, /cache\.match\(request,\{ignoreSearch:true\}\)/);
  assert.match(worker, /event\.respondWith\(caches\.match\(request\)\.then/);
  assert.match(worker, /request\.mode\s*===\s*['"]navigate['"]/);
});

test('OGS-001: the six Codex recordings fit the offline shell soundtrack budget', async () => {
  const destinations = ['act-one', 'act-two', 'babylon', 'egypt', 'athens', 'rome'];
  const size = await Promise.all(destinations.map(async destination => {
    const path = `assets/audio/codex/${destination}.mp3`;
    assert.ok(coreAssets.includes(`'./${path}?rev=v30'`), path);
    return (await stat(new URL(`../${path}`, import.meta.url))).size;
  }));
  assert.ok(size.reduce((total, bytes) => total + bytes, 0) <= 2_600_000);
});

test('TH-006 and TH-007: cinematic fetches bypass the service worker in both hosting scopes', async () => {
  const paths = [
    'assets/cinematics/florence/opening.mp4',
    'assets/cinematics/florence/opening.vtt',
    'assets/cinematics/rome/arrival.mp4',
    'assets/cinematics/rome/debrief.mp4'
  ];
  for (const scope of ['https://example.test/', 'https://example.test/ancient-secrets/']) {
    const handlers = new Map();
    const cached = new Response('cached still');
    vm.runInNewContext(worker, {
      URL,
      caches: { match: async () => cached },
      self: {
        registration: { scope },
        location: { origin: 'https://example.test' },
        addEventListener: (type, handler) => handlers.set(type, handler)
      }
    });
    const checkFetch = path => {
      let response;
      handlers.get('fetch')({
        request: new Request(new URL(path, scope), { headers: { Range: 'bytes=0-1' } }),
        respondWith: work => { response = work; }
      });
      return response;
    };
    for (const path of paths) {
      assert.equal(checkFetch(path), undefined, `browser must fetch ${new URL(path, scope)} directly`);
    }
    assert.equal(await checkFetch('assets/dialogue/baker-piazza.webp'), cached);
    assert.equal(await checkFetch('archive/assets/cinematics/florence/opening.mp4'), cached);
  }
});

test('Rome films stay outside the shell and illustration pack and fit their own size limit', async () => {
  assert.doesNotMatch(coreAssets, /assets\/cinematics\//);
  assert.doesNotMatch(eraContent, /assets\/cinematics\//);
  const files = ['arrival', 'debrief'];
  const sizes = await Promise.all(files.map(async file =>
    (await stat(new URL(`../assets/cinematics/rome/${file}.mp4`, import.meta.url))).size
  ));
  assert.ok(sizes.every(size => size > 0) && sizes.reduce((sum, size) => sum + size, 0) <= 4_000_000);
});

test('Florence opening film does not add to the offline shell and fits its own size limit', async () => {
  assert.doesNotMatch(coreAssets, /assets\/cinematics\/florence\//);
  const { size } = await stat(new URL('../assets/cinematics/florence/opening.mp4', import.meta.url));
  assert.ok(size > 0 && size <= 4_000_000);
});

test('OGS-003 and PWA-002: the game registers a waiting worker and only exposes install UI when it is actionable', () => {
  assert.match(gamePage, /startOfflineAppLifecycle\(\)/);
  assert.match(lifecycle, /register\(['"]\.\/service-worker\.js\?rev=v36['"]/);
  assert.match(lifecycle, /beforeinstallprompt/);
  assert.match(lifecycle, /SKIP_WAITING/);
  assert.match(gamePage, /id="installbtn"/);
  assert.match(gamePage, /id="updatebanner"/);
  assert.match(gamePage, /id="restartupdate"/);
});

test('OGS-001 and OGS-003: a refreshed release uses matching revisioned local assets', () => {
  assert.match(gamePage, /\.\/js\/game-core\.js\?rev=v25/);
  assert.match(gamePage, /\.\/js\/era-content\.js\?rev=v25/);
  assert.match(gamePage, /\.\/js\/pwa-lifecycle\.js\?rev=v36/);
  assert.match(lifecycle, /\.\/service-worker\.js\?rev=v36/);
  assert.match(gameCore, /\.\/expedition-core\.js\?rev=v25/);
  assert.match(expeditionCore, /\.\/era-content\.js\?rev=v25/);
  assert.match(eraContent, /grain-tablets\.jpg\?rev=v8/);
  assert.match(worker, /caches\.match\(request\)\.then/);
});

test('OGS-001: offline navigation fallback uses only the active release cache', async () => {
  const handlers = new Map();
  const matches = [];
  let responseWork;
  vm.runInNewContext(worker, {
    URL,
    caches: {
      open: async name => {
        assert.equal(name, 'maestros-secret-shell-v36');
        return { match: async (request, options) => {
          matches.push({ request: String(request), options });
          return request === 'https://example.test/ancient-secrets/maestros-secret.html'
            ? new Response('active shell')
            : undefined;
        } };
      },
      match: async () => { throw new Error('global cache lookup can select an older release'); }
    },
    fetch: async () => { throw new Error('offline'); },
    self: {
      registration: { scope: 'https://example.test/ancient-secrets/' },
      location: { origin: 'https://example.test' },
      addEventListener: (type, handler) => handlers.set(type, handler)
    }
  });

  handlers.get('fetch')({
    request: { method: 'GET', mode: 'navigate', url: 'https://example.test/ancient-secrets/maestros-secret.html?release=v36' },
    respondWith: work => { responseWork = work; }
  });
  const response = await responseWork;
  assert.equal(await response.text(), 'active shell');
  assert.equal(matches.length, 2);
  assert.equal(matches[0].options.ignoreSearch, true);
  assert.equal(matches[1].request, 'https://example.test/ancient-secrets/maestros-secret.html');
  assert.equal(matches[1].options, undefined);
});

test('OGS-001: Babylon artwork enters only the active release cache after its first online request', async () => {
  const handlers = new Map();
  const cached = [];
  let responseWork;
  vm.runInNewContext(worker, {
    URL,
    caches: {
      open: async name => {
        assert.equal(name, 'maestros-secret-shell-v36');
        return {
          match: async () => undefined,
          put: async (request, response) => { cached.push({ request: String(request), text: await response.text() }); }
        };
      },
      match: async (_request, options) => {
        assert.equal(options?.cacheName, 'maestros-secret-era-act-one');
        return undefined;
      }
    },
    fetch: async () => new Response('Babylon artwork'),
    self: {
      registration: { scope: 'https://example.test/ancient-secrets/' },
      location: { origin: 'https://example.test' },
      addEventListener: (type, handler) => handlers.set(type, handler)
    }
  });

  handlers.get('fetch')({
    request: { method: 'GET', mode: 'cors', url: 'https://example.test/ancient-secrets/assets/eras/babylon/grain-tablets.jpg?rev=v8' },
    respondWith: work => { responseWork = work; }
  });
  const response = await responseWork;
  assert.equal(await response.text(), 'Babylon artwork');
  assert.deepEqual(cached, [{ request: '[object Object]', text: 'Babylon artwork' }]);
});

test('OGS-002: a same-origin near-match never enters the era-art runtime cache', async () => {
  const handlers = new Map();
  let cacheOpens = 0;
  let responseWork;
  vm.runInNewContext(worker, {
    URL,
    caches: {
      open: async () => { cacheOpens += 1; return { match: async () => undefined, put: async () => {} }; },
      match: async () => new Response('ordinary static response')
    },
    fetch: async () => { throw new Error('near-match must not fetch through the era-art cache'); },
    self: {
      registration: { scope: 'https://example.test/ancient-secrets/' },
      location: { origin: 'https://example.test' },
      addEventListener: (type, handler) => handlers.set(type, handler)
    }
  });

  handlers.get('fetch')({
    request: { method: 'GET', mode: 'cors', url: 'https://example.test/ancient-secrets/archive/assets/eras/babylon/grain-tablets.jpg' },
    respondWith: work => { responseWork = work; }
  });
  const response = await responseWork;
  assert.equal(await response.text(), 'ordinary static response');
  assert.equal(cacheOpens, 0);
});

test('OGS-003: accepting an update retains other clients’ caches and only notifies the requesting client', async () => {
  const handlers = new Map();
  const notifications = [];
  const cacheDeletes = [];
  let skips = 0;
  vm.runInNewContext(worker, {
    URL,
    caches: {
      open: async () => ({ addAll: async () => {} }),
      match: async () => null,
      keys: async () => ['maestros-secret-shell-v1', 'maestros-secret-shell-v2'],
      delete: async name => { cacheDeletes.push(name); }
    },
    fetch: async () => new Response(),
    self: {
      registration: { scope: 'https://example.test/ancient-secrets/' },
      location: { origin: 'https://example.test' },
      clients: {
        get: async id => ({ postMessage: message => notifications.push({ id, message }) })
      },
      skipWaiting: async () => { skips += 1; },
      addEventListener: (type, handler) => handlers.set(type, handler)
    }
  });

  let messageWork;
  handlers.get('message')({
    data: { type: 'SKIP_WAITING' },
    source: { id: 'restarting-chronicle' },
    waitUntil: work => { messageWork = work; }
  });
  await messageWork;

  let activationWork;
  handlers.get('activate')({ waitUntil: work => { activationWork = work; } });
  await activationWork;

  assert.equal(skips, 1);
  assert.deepEqual(cacheDeletes, []);
  assert.equal(notifications.length, 1);
  assert.equal(notifications[0].id, 'restarting-chronicle');
  assert.equal(notifications[0].message.type, 'UPDATE_READY');
});
