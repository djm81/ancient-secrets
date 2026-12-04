import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LEGACY_SAVE_KEY, SAVE_KEY } from '../../js/game-core.js';

async function openWorkshop(page, { pair = ['babylon', 'egypt'], sourceVersion = 6 } = {}) {
  await page.goto('/maestros-secret.html');
  await page.evaluate(async ({ key, pair, sourceVersion }) => {
    const game = await import('/js/game-core.js?rev=v24');
    const { ERAS } = await import('/js/era-content.js?rev=v24');
    const state = game.createInitialState(); state.scene = 'cellar';
    state.dialogue.choices.baker = 'compassion'; state.dialogue.ending = 'light';
    const save = game.createSave(state, game.createRun());
    localStorage.clear();
    for (const id of pair) {
      save.expedition.eras[id].status = 'complete';
      save.expedition.eras[id].bestCredit = 4;
      save.expedition.inventions.push(ERAS[id].invention);
    }
    save.version = sourceVersion;
    if (sourceVersion < 7) delete save.expedition.eras.rome;
    if (sourceVersion < 6) delete save.expedition.eras.athens;
    if (sourceVersion < 5) delete save.expedition.eras.egypt;
    localStorage.setItem(key, JSON.stringify(save));
  }, { key: sourceVersion === 6 ? SAVE_KEY.replace(':v7', ':v6') : sourceVersion === 5 ? SAVE_KEY.replace(':v7', ':v5') : LEGACY_SAVE_KEY, pair, sourceVersion });
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
}
async function openRome(page) {
  await openWorkshop(page);
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
}
async function prepare(page) {
  for (let index = 0; index < 3; index++) await page.getByRole('button', { name: /^Study this clue:/ }).first().click();
  await page.getByRole('button', { name: 'Prepare the customs account' }).click();
}
async function trial(page) {
  return page.evaluate(async key => {
    const { createRomeTrial } = await import('/js/expedition-core.js?rev=v24');
    return createRomeTrial(JSON.parse(localStorage.getItem(key)).expedition.eras.rome.attempt.seed);
  }, SAVE_KEY);
}
async function choose(page, t, stage, value) {
  await page.locator('#rome-choice').selectOption(String(t.choices[stage].indexOf(value)));
  await page.getByRole('button', { name: { contract: 'Confirm the collection plan', audit: 'Mark the disputed row', correction: 'Post the corrected charge' }[stage], exact: true }).click();
}
async function resume(page) {
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await page.getByRole('button', { name: 'Resume Rome' }).click();
}
async function finishDebrief(page, { wrongFirst = false } = {}) {
  for (let index = 0; index < 3; index++) {
    const answers = await page.evaluate(async index => {
      const { ROME_CONTENT } = await import('/js/era-content.js?rev=v24');
      return ROME_CONTENT.debrief[index].options;
    }, index);
    const option = answers.find(option => option.correct === !(wrongFirst && index === 0));
    await page.getByRole('button', { name: option.text, exact: true }).click();
    await expect(page.locator('.debrief-options button:enabled')).toHaveCount(0);
    await expect(page.locator('#debrief-feedback')).toBeFocused();
    await expect(page.locator('#debrief-feedback')).toContainText(option.feedback);
    if (wrongFirst && index === 0) {
      await expect(page.locator('#debrief-correction')).toContainText(answers.find(option => option.correct).text);
      await expect(page.locator('#debrief-feedback')).toHaveAttribute('data-result', 'incorrect');
    }
    await page.getByRole('button', { name: index === 2 ? 'Record this learning' : 'Next question', exact: true }).click();
  }
}

test('Rome enters after two folios, rejects wrong decisions and charges, persists, and reveals the cart', async ({ page }, testInfo) => {
  await openRome(page);
  await expect(page.getByRole('heading', { name: 'The Price of a Promise' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Prepare the customs account' })).toHaveCount(0);
  await expect.poll(() => page.getByRole('img', { name: /Aulus, a fictional/ }).evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  await page.evaluate(async () => {
    const { ROME_CONTENT } = await import('/js/era-content.js?rev=v24');
    const image = new Image(); image.src = ROME_CONTENT.art.backdrop; await image.decode();
  });
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-investigation-desktop.png') });
  await prepare(page); const t = await trial(page);
  for (const stage of ['contract', 'audit', 'correction']) {
    await choose(page, t, stage, t.choices[stage].find(value => value !== t.solution[stage]));
    await expect(page.getByRole('status', { name: 'Rome account feedback' })).toContainText({ contract: 'Subtract both annual costs', audit: 'original docket', correction: 'Multiply the docket quantity' }[stage]);
    await expect(page.locator('[data-expedition-action="rome-submit"]')).toBeFocused();
    await resume(page);
    expect((await trial(page)).solution).toEqual(t.solution);
    await choose(page, t, stage, t.solution[stage]);
  }
  await expect(page.getByRole('status', { name: 'Rome account consequence' })).toContainText(String(t.refund));
  await resume(page);
  await expect(page.getByRole('heading', { name: 'The public account answers the claim.' })).toBeVisible();
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page, { wrongFirst: true });
  await page.getByRole('button', { name: 'Inspect the self-propelled cart' }).click();
  await expect(page.getByRole('heading', { name: 'The self-propelled cart' })).toBeVisible();
  await expect(page.getByRole('img', { name: /A schematic cart study/ })).toBeVisible();
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-cart-desktop.png') });
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.mastery.optimize, SAVE_KEY)).toBe(3);
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await expect(page.getByRole('button', { name: 'Inspect the self-propelled cart' })).toBeVisible();
});

test('@a11y Rome narrow offline route works without illustrations and preserves prior-client save isolation', async ({ page, context }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const artRequests = [];
  page.on('request', request => { if (request.url().includes('/era-packs/rome/')) artRequests.push(request.url()); });
  await openWorkshop(page);
  expect(artRequests).toHaveLength(0);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  const old = await context.newPage(); await old.goto('/');
  await old.evaluate(key => { localStorage.setItem(key, 'old-client-write'); localStorage.removeItem(key); }, SAVE_KEY.replace(':v7', ':v6'));
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
  await prepare(page); const t = await trial(page);
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-contract-mobile.png') });
  await expect(page.locator('#expedition')).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('#expedition').analyze();
  expect(axe.violations).toEqual([]);
  await page.evaluate(() => document.body.classList.add('high-contrast'));
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-contract-mobile-contrast.png') });
  await page.evaluate(() => document.body.classList.remove('high-contrast'));
  await page.getByRole('button', { name: 'Reveal Next Step', exact: true }).click();
  await expect(page.getByRole('status', { name: 'Rome guidance' })).toContainText('Five-year net');
  await choose(page, t, 'contract', t.solution.contract); await resume(page);
  await page.keyboard.press('Tab');
  await expect(page.locator('#rome-choice')).toBeFocused();
  for (const stage of ['audit', 'correction']) await choose(page, t, stage, t.solution[stage]);
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Inspect the self-propelled cart' }).click();
  await expect(page.getByRole('heading', { name: 'The self-propelled cart' })).toBeVisible();
  const cached = await page.evaluate(async () => {
    const requests = await Promise.all((await caches.keys()).map(async key => (await caches.open(key)).keys()));
    return requests.flat().filter(request => request.url.includes('/era-packs/rome/')).length;
  });
  expect(cached).toBe(0);
});

test('Rome withdrawal retains notes and changes case, including a completed revisit', async ({ page }) => {
  await openRome(page); await prepare(page); const t = await trial(page);
  await choose(page, t, 'contract', t.choices.contract.find(value => value !== t.solution.contract));
  await page.getByRole('button', { name: 'Withdraw to Leonardo' }).click();
  await expect(page.locator('#expeditioncontent')).toContainText('Subtract both annual costs');
  await resume(page);
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Retry Rome' }).click();
  await expect(page.getByRole('button', { name: 'Recorded in ledger' })).toHaveCount(3);
  await page.getByRole('button', { name: 'Prepare the customs account' }).click();
  const changed = await trial(page); expect(changed.receipts).not.toEqual(t.receipts);
  for (const stage of ['contract', 'audit', 'correction']) await choose(page, changed, stage, changed.solution[stage]);
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Revisit Rome' }).click();
  for (let index = 0; index < 3; index++) await page.getByRole('button', { name: /^Study this clue:/ }).first().click();
  await page.getByRole('button', { name: 'Withdraw to Leonardo' }).click();
  await finishDebrief(page);
  await expect(page.getByRole('button', { name: 'Inspect the self-propelled cart' })).toBeVisible();
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.eras.rome.status, SAVE_KEY)).toBe('complete');
  await page.getByRole('button', { name: 'Retry Rome' }).click();
  await expect(page.getByRole('button', { name: 'Recorded in ledger' })).toHaveCount(3);
});

test('Rome remains locked below two folios and its optional pack downloads only by consent', async ({ page, context }) => {
  await openWorkshop(page, { pair: ['athens'] });
  await expect(page.locator('[data-expedition-action="begin-rome"]')).toHaveCount(0);
  await expect(page.locator('#expeditioncontent')).toContainText('Recover any two Act I folios');
  await expect(page.locator('[data-expedition-action="begin-athens"]')).toBeVisible();
  await page.evaluate(() => localStorage.clear()); await openWorkshop(page, { pair: ['egypt', 'athens'] });
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.getByRole('button', { name: 'Save Rome illustrations offline' }).click();
  await expect(page.locator('#rome-pack-status')).toHaveText('Rome illustrations saved for offline play.');
  const result = await page.evaluate(async () => {
    const { ROME_CONTENT } = await import('/js/era-content.js?rev=v24');
    return Promise.all(['backdrop', 'mentor', 'tableau'].map(async role => {
      const response = await caches.match(new URL(ROME_CONTENT.art[role], location.href));
      return response && (await createImageBitmap(await response.blob())).width;
    }));
  });
  expect(result.every(width => width > 0)).toBe(true);
  await context.setOffline(true); await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
  const portrait = page.getByRole('img', { name: /Aulus, a fictional/ });
  await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});


test('Continue immediately isolates v4, v5, and v6 migration from every older save writer', async ({ page }) => {
  for (const sourceVersion of [4, 5, 6]) {
    await openWorkshop(page, { sourceVersion, pair: sourceVersion === 4 ? ['babylon'] : ['babylon', 'egypt'] });
    const migrated = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), SAVE_KEY);
    expect(migrated?.version).toBe(7);
    expect(migrated.expedition.inventions).toContain('anemometer');
    await page.evaluate(({ legacy, current }) => {
      for (const key of [legacy, current.replace(':v7', ':v5'), current.replace(':v7', ':v6')]) {
        localStorage.setItem(key, 'older writer'); localStorage.removeItem(key);
      }
    }, { legacy: LEGACY_SAVE_KEY, current: SAVE_KEY });
    await page.reload();
    await page.getByRole('button', { name: 'Continue Chronicle' }).click();
    await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
    await expect(page.getByRole('button', { name: 'Revisit Babylon' })).toBeVisible();
  }
});
