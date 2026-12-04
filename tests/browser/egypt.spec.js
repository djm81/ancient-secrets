import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

import { LEGACY_SAVE_KEY, SAVE_KEY } from '../../js/game-core.js';
async function openEgypt(page, { download = false } = {}) {
  await page.goto('/maestros-secret.html');
  await page.evaluate(key => localStorage.setItem(key, JSON.stringify({
    version: 2, savedAt: '2026-12-01T12:00:00+01:00',
    state: { scene: 'cellar', inv: [], selected: null,
      flags: { mirrorTaken: true, noteRead: true, keyTaken: true, breadTaken: true, gearTaken: true, gearInstalled: true, trapdoorShown: true, chestOpen: true, lensTaken: true, cipherSeen: true, boxOpen: true, ornateTaken: true, catClicks: 0, wellUsed: false, duomoSolved: false, galleryVisited: false, bellSteps: [] },
      secrets: { cat: false, pigeon: false, well: false, spiral: false, redbook: false },
      notes: { window: false, easel: false, candle: false, candelabra: false, duomoview: false },
      dialogue: { choices: { matteo: null, baker: 'compassion' }, ending: 'light' } },
    run: { route: 'fresco', gearRoute: 'well', code: [1, 2, 3, 4], bellPattern: [0, 1, 2] }
  })), LEGACY_SAVE_KEY);
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await expect(page.locator('#titlescreen')).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  if(download){
    await expect(page.locator('#act-pack-status')).toContainText('Illustrations are available online');
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    const cachedPaths = await page.evaluate(async () => {
      const entries = await Promise.all((await caches.keys()).map(async key => (await caches.open(key)).keys()));
      return entries.flat().map(request => new URL(request.url).pathname);
    });
    expect(cachedPaths).not.toContain('/assets/era-packs/egypt/nile-granaries.webp');
    expect(cachedPaths.some(path => path.startsWith('/assets/era-packs/egypt/'))).toBe(false);
    await page.getByRole('button', { name: 'Cache Act I illustrations in this browser' }).click();
    await expect(page.locator('#act-pack-status')).toHaveText('Act I illustrations are cached in this browser for offline play.');
  }
  await page.getByRole('button', { name: 'Set the Occhio for Egypt' }).click();
}
async function prepare(page) {
  for (let n = 0; n < 3; n++) await page.getByRole('button', { name: 'Study this clue' }).first().click();
  await page.getByRole('button', { name: 'Prepare the assessment' }).click();
}
async function trial(page) {
  return page.evaluate(async key => {
    const { createEgyptTrial } = await import('/js/expedition-core.js?rev=v25');
    return createEgyptTrial(JSON.parse(localStorage.getItem(key)).expedition.eras.egypt.attempt.seed);
  }, SAVE_KEY);
}
async function choose(page, stage, value) {
  await page.locator('#egypt-choice').selectOption(String(value));
  await page.getByRole('button', { name: { forecast: 'Confirm the forecast', share: 'Confirm the assessment', budget: 'Commit the granary plan' }[stage] }).click();
}
async function finishDebrief(page) {
  for (let n = 0; n < 3; n++) {
    const answer = await page.evaluate(async index => {
      const { EGYPT_CONTENT } = await import('/js/era-content.js?rev=v25');
      return EGYPT_CONTENT.debrief[index].options.find(option => option.correct).text;
    }, n);
    await page.getByRole('button', { name: answer, exact: true }).click();
    await page.getByRole('button', { name: n === 2 ? 'Record this learning' : 'Next question' }).click();
  }
}

test('Egypt: evidence, forecast, assessment, reserve, debrief and inspectable invention', async ({ page }, testInfo) => {
  await openEgypt(page);
  await expect(page.getByRole('heading', { name: 'The Measure of the River' })).toBeVisible();
  const portrait = page.getByRole('img', { name: /Merit stands/ });
  await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('egypt-desktop.png') });
  await prepare(page);
  const t = await trial(page);
  await choose(page, 'forecast', t.solution.forecast);
  await choose(page, 'share', t.solution.share);
  await choose(page, 'budget', t.choices.budget.findIndex(x => JSON.stringify(x) === JSON.stringify(t.solution.budget)));
  await expect(page.getByRole('status', { name: 'Egypt reserve consequence' })).toContainText(String(t.solution.budget.reserve));
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.mastery.value, SAVE_KEY)).toBe(4);
  await page.getByRole('button', { name: 'Inspect the aerial screw' }).click();
  await expect(page.getByRole('heading', { name: 'The aerial screw' })).toBeVisible();
});

test('Egypt: wrong choice, local hints, withdrawal and clue-preserving changed retry', async ({ page }) => {
  await openEgypt(page); await prepare(page);
  const t = await trial(page);
  const seed = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.eras.egypt.attempt.seed, SAVE_KEY);
  await choose(page, 'forecast', t.choices.forecast.find(x => x !== t.solution.forecast));
  await expect(page.getByRole('status', { name: 'Egypt assessment feedback' })).toContainText('different flood mark');
  await expect(page.getByRole('button', { name: 'Confirm the forecast' })).toBeFocused();
  await page.getByRole('button', { name: 'Reveal Next Step' , exact: true }).click();
  await expect(page.getByRole('status', { name: 'Egypt guidance' })).not.toBeEmpty();
  await page.getByRole('button', { name: 'Withdraw to Leonardo' }).click();
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Retry Egypt' }).click();
  await expect(page.getByRole('button', { name: 'Recorded in ledger' })).toHaveCount(3);
  await page.getByRole('button', { name: 'Prepare the assessment' }).click();
  expect((await trial(page)).currentMark).not.toBe(t.currentMark);
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.eras.egypt.attempt.seed, SAVE_KEY)).not.toBe(seed);
});

test('@a11y Egypt: narrow keyboard, local focus, and saved-stage resume', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openEgypt(page); await prepare(page);
  const t = await trial(page); await choose(page, 'forecast', t.solution.forecast);
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await expect(page.locator('#titlescreen')).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  await page.getByRole('button', { name: 'Resume Egypt' }).click();
  await expect(page.locator('#expedition')).toHaveCSS('opacity', '1');
  await expect(page.getByRole('heading', { name: 'Assess the harvest' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#codexmusicbtn')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByText('Historical note and sources', { exact: true })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Reveal Next Step' })).toBeFocused();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => document.getElementById('expedition').contains(document.activeElement))).toBe(true);
  expect(await page.locator('#expeditioncontent').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('egypt-mobile.png') });
  await page.evaluate(() => document.body.classList.add('high-contrast'));
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('egypt-mobile-contrast.png') });
});


test('Egypt: optional illustrations and saved assessment complete after an offline refresh', async ({ page, context }) => {
  await openEgypt(page, { download: true });
  await prepare(page);
  const t = await trial(page);
  await choose(page, 'forecast', t.solution.forecast);
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await expect(page.locator('#titlescreen')).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  await page.getByRole('button', { name: 'Resume Egypt' }).click();
  await expect(page.locator('#expedition')).toHaveCSS('opacity', '1');
  const mediaTypes = await page.evaluate(async () => {
    const { EGYPT_CONTENT } = await import('/js/era-content.js?rev=v25');
    const { backdrop, mentor, tableau } = EGYPT_CONTENT.art;
    return Promise.all([backdrop, mentor, tableau].map(async url => {
      const response = await fetch(url, { cache: 'no-store' });
      return response.ok ? response.headers.get('content-type') : null;
    }));
  });
  expect(mediaTypes).toEqual(['image/webp', 'image/webp', 'image/webp']);
  await expect(page.getByRole('complementary', { name: 'Egypt evidence ledger' })).toContainText('Recorded harvest forecast');
  await choose(page, 'share', t.solution.share);
  await choose(page, 'budget', t.choices.budget.findIndex(x => JSON.stringify(x) === JSON.stringify(t.solution.budget)));
  await expect(page.getByRole('status', { name: 'Egypt reserve consequence' })).toContainText('sacks remain in reserve');
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  await expect(page.getByRole('button', { name: 'Inspect the aerial screw' })).toBeVisible();
});


test('Egypt: a pending withdrawn debrief survives refresh before a clue-preserving retry', async ({ page }) => {
  await openEgypt(page); await prepare(page);
  await page.getByRole('button', { name: 'Withdraw to Leonardo' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await expect(page.locator('#titlescreen')).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  await page.getByRole('button', { name: 'Resume Egypt' }).click();
  await expect(page.locator('#expedition')).toHaveCSS('opacity', '1');
  await expect(page.locator('.debrief-options button')).toHaveCount(3);
  await expect(page.getByText('You found the old records. Next time, match this year’s flood mark to one of them to forecast the harvest.')).toBeVisible();
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Retry Egypt' }).click();
  await expect(page.getByRole('button', { name: 'Recorded in ledger' })).toHaveCount(3);
});

test('Egypt: an older tab writing or removing its legacy save cannot erase the new chronicle', async ({ context, page }) => {
  await openEgypt(page);
  await prepare(page);
  const oldTab = await context.newPage();
  await oldTab.goto('/index.html');
  const legacy = await oldTab.evaluate(key => JSON.parse(localStorage.getItem(key)), LEGACY_SAVE_KEY);
  expect(legacy.version).toBe(2);
  await oldTab.evaluate(({ key, legacy }) => {
    localStorage.setItem(key, JSON.stringify({ ...legacy, version: 4 }));
    localStorage.removeItem(key);
  }, { key: LEGACY_SAVE_KEY, legacy });
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  await page.getByRole('button', { name: 'Resume Egypt' }).click();
  await expect(page.getByRole('heading', { name: 'Read the river' })).toBeVisible();
});
