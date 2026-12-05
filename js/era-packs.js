export function initialEraPackState(pack) {
  return { id: pack.id, status: 'available-online', bytes: pack.bytes };
}

export function evaluateEraPackDownload(pack, estimate, consented) {
  if (!consented) return { status: 'needs-consent', pack };
  if (!estimate || !Number.isFinite(estimate.quota) || !Number.isFinite(estimate.usage)) return { status: 'storage-unknown', pack };
  return estimate.quota - estimate.usage >= pack.bytes
    ? { status: 'ready', pack }
    : { status: 'insufficient-storage', pack };
}

export function transitionEraPackState(state, event) {
  const allowed = {
    'available-online': { request: 'checking-storage', failed: 'failed' },
    'checking-storage': { ready: 'downloading', failed: 'failed' },
    downloading: { complete: 'available-offline', failed: 'failed' },
    'available-offline': { evicted: 'available-online' },
    failed: { retry: 'checking-storage' }
  };
  const next = allowed[state.status]?.[event];
  return next ? { ...state, status: next } : state;
}

function packFiles({ art, files }) {
  return (files ?? [art.backdrop, art.mentor, art.tableau]).map(path => new URL('../' + path, import.meta.url).href);
}

function packCacheName(content) {
  return 'maestros-secret-era-' + content.pack.id;
}

export async function getEraPackStatus(content, { caches = globalThis.caches } = {}) {
  if (!caches) return 'available-online';
  try {
    const matches = await Promise.all(packFiles(content).map(url => caches.match(url, { cacheName: packCacheName(content) })));
    return matches.every(Boolean) ? 'available-offline' : 'available-online';
  } catch {
    return 'available-online';
  }
}

export async function downloadEraPack(content, { storage = globalThis.navigator?.storage, caches = globalThis.caches } = {}) {
  if (!caches) return 'unavailable';
  if (await getEraPackStatus(content, { caches }) === 'available-offline') return 'available-offline';
  let estimate;
  try {
    estimate = await storage?.estimate?.();
  } catch {
    return 'storage-unknown';
  }
  const { status } = evaluateEraPackDownload(content.pack, estimate, true);
  if (status !== 'ready') return status;
  try {
    const cache = await caches.open(packCacheName(content));
    await cache.addAll(packFiles(content));
    return 'available-offline';
  } catch {
    return 'failed';
  }
}
