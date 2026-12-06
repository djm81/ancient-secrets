import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LEGACY_SAVE_KEY, SAVE_KEY } from '../../js/game-core.js';

async function openWorkshop(page, { pair = ['babylon', 'egypt'], sourceVersion = 6 } = {}) {
  await page.goto('/maestros-secret.html');
  await page.evaluate(async ({ key, pair, sourceVersion }) => {
    const game = await import('/js/game-core.js?rev=v25');
    const { ERAS } = await import('/js/era-content.js?rev=v25');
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
  await resumeWorkshop(page);
}
async function resumeWorkshop(page) {
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
}
async function travelToAct(page, act) {
  await page.getByRole('button', { name: `Travel to Act ${act}`, exact: true }).click();
}
async function openRome(page) {
  await openWorkshop(page);
  await travelToAct(page, 'II');
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
}
async function prepare(page) {
  for (let index = 0; index < 3; index++) await page.getByRole('button', { name: /^Study this clue:/ }).first().click();
  await page.getByRole('button', { name: 'Prepare the customs account' }).click();
}
async function trial(page) {
  return page.evaluate(async key => {
    const { createRomeTrial } = await import('/js/expedition-core.js?rev=v25');
    return createRomeTrial(JSON.parse(localStorage.getItem(key)).expedition.eras.rome.attempt.seed);
  }, SAVE_KEY);
}
async function choose(page, t, stage, value) {
  await page.locator('#rome-choice').selectOption(String(t.choices[stage].indexOf(value)));
  await page.getByRole('button', { name: { contract: 'Confirm the collection plan', audit: 'Mark the disputed row', correction: 'Post the corrected charge' }[stage], exact: true }).click();
}
async function resume(page) {
  await resumeWorkshop(page);
  await travelToAct(page, 'II');
  await page.getByRole('button', { name: 'Resume Rome' }).click();
}
async function finishDebrief(page, { wrongFirst = false } = {}) {
  for (let index = 0; index < 3; index++) {
    const answers = await page.evaluate(async index => {
      const { ROME_CONTENT } = await import('/js/era-content.js?rev=v25');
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

test('@a11y Rome films play on demand and the debrief persists as a reward', async ({ page }, testInfo) => {
  const mediaRequests = [];
  page.on('request', request => {
    if (request.url().includes('/cinematics/rome/')) mediaRequests.push(request.url());
  });
  await openRome(page);
  const arrival = page.getByText('Watch Rome’s arrival film', { exact: true });
  const debrief = page.getByText('Watch the earned debrief film', { exact: true });
  const film = page.locator('.rome-film video');
  await expect(arrival).toBeVisible();
  await expect(film).toBeHidden();
  await expect(film).not.toHaveAttribute('src', /.+/);
  await expect(debrief).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Study this clue:/ }).first()).toBeVisible();
  expect(mediaRequests).toHaveLength(0);

  await arrival.press('Enter');
  await expect(film).toBeVisible();
  await expect(film).toHaveAttribute('src', /\/arrival\.mp4$/);
  expect(await film.evaluate(video => video.paused)).toBe(true);
  await film.evaluate(video => video.play());
  await expect.poll(() => film.evaluate(video => video.currentTime)).toBeGreaterThan(0.1);
  await expect(film).toBeInViewport({ ratio: 0.9 });
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-arrival-film-desktop.png') });
  await arrival.press('Enter');
  await expect(film).toBeHidden();
  await expect.poll(() => film.evaluate(video => video.paused)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await arrival.press('Enter');
  expect(await film.evaluate(video => video.paused)).toBe(true);
  await film.evaluate(video => {
    video.currentTime = 0;
    return video.play();
  });
  await expect.poll(() => film.evaluate(video => video.currentTime)).toBeGreaterThan(0.1);
  await expect(film).toBeInViewport({ ratio: 0.9 });
  await page.getByText('Read the film transcript', { exact: true }).click();
  await expect(page.getByText(/a merchant disputes a toll/)).toBeVisible();
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-arrival-film-phone.png') });
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);
  await prepare(page);
  const t = await trial(page);
  for (const stage of ['contract', 'audit', 'correction']) await choose(page, t, stage, t.solution[stage]);
  await expect(debrief).toHaveCount(0);
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  await resumeWorkshop(page);
  await travelToAct(page, 'II');
  await page.getByRole('button', { name: 'Inspect the self-propelled cart' }).click();
  await debrief.click();
  await expect(film).toHaveAttribute('src', /\/debrief\.mp4$/);
  await film.evaluate(video => video.play());
  await expect.poll(() => film.evaluate(video => video.currentTime)).toBeGreaterThan(0.1);
  await page.getByText('Read the film transcript', { exact: true }).click();
  await expect(page.getByText(/Compare net value/)).toBeVisible();
  await expect(page.getByRole('img', { name: /A schematic cart study/ })).toBeVisible();
  expect(mediaRequests.some(url => url.endsWith('/debrief.mp4'))).toBe(true);
});

test('Rome films fall back to the still and transcript offline', async ({ page, context }) => {
  await openRome(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await context.setOffline(true);
  const watchOffline = async name => {
    await page.getByText(name, { exact: true }).click();
    const film = page.locator('.rome-film video');
    await expect(film).toHaveAttribute('src', /\.mp4$/);
    await film.evaluate(video => video.play().catch(() => undefined));
    await expect(page.getByRole('status', { name: 'Film availability' })).toContainText('unavailable');
    const still = page.locator('.rome-film img');
    await expect(still).toBeVisible();
    await expect.poll(() => still.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('.rome-film details[open]')).toBeVisible();
  };
  await watchOffline('Watch Rome’s arrival film');
  await prepare(page);
  const t = await trial(page);
  for (const stage of ['contract', 'audit', 'correction']) await choose(page, t, stage, t.solution[stage]);
  await page.getByRole('button', { name: 'Return to Leonardo for a debrief' }).click();
  await finishDebrief(page);
  await page.getByRole('button', { name: 'Inspect the self-propelled cart' }).click();
  await watchOffline('Watch the earned debrief film');
  await expect(page.getByRole('button', { name: 'Back to the workshop' })).toBeVisible();
});

test('Rome enters after two folios, rejects wrong decisions and charges, persists, and reveals the cart', async ({ page }, testInfo) => {
  await openRome(page);
  await expect(page.getByRole('heading', { name: 'The Price of a Promise' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Prepare the customs account' })).toHaveCount(0);
  await expect.poll(() => page.getByRole('img', { name: /Aulus, a fictional/ }).evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  await page.evaluate(async () => {
    const { ROME_CONTENT } = await import('/js/era-content.js?rev=v25');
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
  const debrief = page.getByRole('button', { name: 'Return to Leonardo for a debrief' });
  const history = page.locator('details').filter({ hasText: 'Historical note and sources' });
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const buttonBounds = await debrief.boundingBox();
    const noteBounds = await history.boundingBox();
    expect(noteBounds.y - buttonBounds.y - buttonBounds.height, `Historical note gap at ${width}px`).toBeCloseTo(10, 1);
  }
  await history.locator('summary').click();
  await expect(history.getByRole('link', { name: /Tacitus/ })).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 720 });
  await debrief.click();
  await finishDebrief(page, { wrongFirst: true });
  await page.getByRole('button', { name: 'Inspect the self-propelled cart' }).click();
  await expect(page.getByRole('heading', { name: 'The self-propelled cart' })).toBeVisible();
  await expect(page.getByRole('img', { name: /A schematic cart study/ })).toBeVisible();
  await page.screenshot({ animations: 'disabled', path: testInfo.outputPath('rome-cart-desktop.png') });
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).expedition.mastery.optimize, SAVE_KEY)).toBe(3);
  await page.reload();
  await page.getByRole('button', { name: 'Continue Chronicle' }).click();
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await travelToAct(page, 'II');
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
  await travelToAct(page, 'II');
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

test('@a11y the Occhio timeline opens separate station pages and gates Act II', async ({ page }) => {
  await openWorkshop(page, { pair: ['athens'] });
  const menu = page.getByRole('navigation', { name: 'Occhio del Tempo' });
  await expect(page.getByRole('heading', { name: 'The Codex Rationum' })).toBeVisible();
  await expect(menu.getByRole('button', { name: 'Travel to Act II', exact: true })).toBeDisabled();
  await expect(menu).toContainText('Recover any two Act I folios');
  const timelineButtonTops = await menu.getByRole('button').evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().top));
  expect(new Set(timelineButtonTops).size).toBe(1);
  await menu.getByRole('button', { name: 'Travel to Act I', exact: true }).click();
  const stations = page.getByRole('region', { name: 'Act stations' });
  await expect(stations.getByRole('button')).toHaveText([/Babylon/, /Egypt/, /Athens/]);
  await expect(stations.getByRole('heading', { name: /Rome/ })).toHaveCount(0);
  const stationButtonTops = await stations.getByRole('button').evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().top));
  expect(new Set(stationButtonTops).size).toBe(1);
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);

  await page.setViewportSize({ width: 390, height: 844 });
  await openWorkshop(page, { pair: ['egypt', 'athens'] });
  await menu.getByRole('button', { name: 'Travel to Act II', exact: true }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Act II · Bearing the cost' })).toBeFocused();
  await expect(stations.getByRole('button')).toHaveText(['Set the Occhio for Rome']);
  await expect(stations.getByRole('heading', { name: /Rome/ })).toBeVisible();
  expect(await page.locator('#expeditioncontent').evaluate(shell => shell.scrollWidth <= shell.clientWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).include('#expedition').analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Back to the timeline' }).click();
  await expect(menu.getByRole('button', { name: 'Travel to Act I', exact: true })).toBeEnabled();
});

test('each act caches its complete illustration set in this browser', async ({ page, context }) => {
  await openWorkshop(page);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  const panel = page.getByRole('complementary', { name: 'Offline illustrations' });
  for (const [act, size] of [['I', '1.0 MiB'], ['II', '368 KiB']]) {
    await travelToAct(page, act);
    await expect(panel).toContainText(`About ${size}`);
    await expect(panel.getByRole('button')).toHaveCount(1);
    await panel.getByRole('button', { name: `Cache Act ${act} illustrations in this browser` }).click();
    await expect(panel.getByRole('status')).toHaveText(`Act ${act} illustrations are cached in this browser for offline play.`);
    await page.getByRole('button', { name: 'Back to the timeline' }).click();
  }
  const urls = await page.evaluate(async () => {
    for (const key of (await caches.keys()).filter(name => name.startsWith('maestros-secret-shell-'))) {
      const shell = await caches.open(key);
      for (const request of await shell.keys()) {
        if (new URL(request.url).pathname.includes('/assets/eras/babylon/')) await shell.delete(request);
      }
    }
    return Promise.all(['act-one', 'act-two'].map(async id =>
      (await (await caches.open('maestros-secret-era-' + id)).keys()).map(request => request.url)));
  });
  expect(urls.map(act => act.length)).toEqual([9, 3]);
  await context.setOffline(true);
  await resumeWorkshop(page);
  await travelToAct(page, 'II');
  await expect(panel.getByRole('status')).toHaveText('Act II illustrations are cached in this browser for offline play.');
  const widths = await page.evaluate(urls => Promise.all(urls.map(async url => {
    const response = await fetch(url);
    return (await createImageBitmap(await response.blob())).width;
  })), urls.flat());
  expect(widths.every(width => width > 0)).toBe(true);
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
  const portrait = page.getByRole('img', { name: /Aulus, a fictional/ });
  await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});

test('both acts and all four stations have distinct travel cues offline', async ({ page, context }) => {
  await page.addInitScript(() => {
    window.travelTones = [];
    window.musicRamps = [];
    const outputs = new WeakMap();
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (destination, ...args) {
      outputs.set(this, destination);
      return connect.call(this, destination, ...args);
    };
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      let output = outputs.get(this);
      while (output instanceof GainNode) output = outputs.get(output);
      if (output === this.context.destination) {
        window.travelTones.push([this.type, this.frequency.value]);
      }
      return start.apply(this, args);
    };
    const ramp = AudioParam.prototype.linearRampToValueAtTime;
    AudioParam.prototype.linearRampToValueAtTime = function (value, time) {
      window.musicRamps.push([value, time]);
      return ramp.call(this, value, time);
    };
  });
  await openWorkshop(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await context.setOffline(true);
  await resumeWorkshop(page);
  await travelToAct(page, 'I');
  const musicRamps = await page.evaluate(() => window.musicRamps);
  expect(musicRamps.some(([level]) => level > 0.1 && level < 0.4)).toBe(true);
  expect(musicRamps.at(-1)?.[0]).toBe(1);
  await page.getByRole('button', { name: 'Back to the timeline' }).click();
  const codex = page.getByRole('dialog', { name: 'The Codex Rationum' });
  await codex.getByRole('button', { name: 'Mute music' }).click();
  await expect(codex.getByRole('button', { name: 'Play music' })).toBeVisible();
  const signatures = new Set();
  const hear = async (label) => {
    const count = await page.evaluate(() => window.travelTones.length);
    await page.getByRole('button', { name: label, exact: true }).click();
    await expect.poll(() => page.evaluate(() => window.travelTones.length), { timeout: 2000, message: label }).toBeGreaterThan(count);
    signatures.add(JSON.stringify(await page.evaluate(from => window.travelTones.slice(from), count)));
  };
  await hear('Travel to Act I');
  for (const [index, station] of ['Revisit Babylon', 'Revisit Egypt', 'Set the Occhio for Athens'].entries()) {
    if (index) await travelToAct(page, 'I');
    await hear(station);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  }
  await hear('Travel to Act II');
  await hear('Set the Occhio for Rome');
  expect(signatures.size).toBe(6);

  const signals = await page.evaluate(async () => {
    const { CODEX_CUE_SECONDS, scheduleCodexCue } = await import('/js/codex-audio.js?rev=v31');
    const sampleRate = 24000;
    const destinations = ['act-one', 'act-two', 'babylon', 'egypt', 'athens', 'rome'];
    const rendered = await Promise.all(destinations.map(async destination => {
      const context = new OfflineAudioContext(1, Math.ceil(CODEX_CUE_SECONDS * sampleRate), sampleRate);
      scheduleCodexCue(context, context.destination, destination);
      return (await context.startRendering()).getChannelData(0);
    }));
    const energy = samples => samples.reduce((sum, value) => sum + value * value, 0);
    const peaks = rendered.map(samples => samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0));
    const latePeaks = rendered.map(samples => samples.subarray(.6 * sampleRate)
      .reduce((max, value) => Math.max(max, Math.abs(value)), 0));
    const similarities = rendered.flatMap((first, index) => rendered.slice(index + 1).map(second =>
      Math.abs(first.reduce((sum, value, sample) => sum + value * second[sample], 0)) / Math.sqrt(energy(first) * energy(second))));
    return { peaks, latePeaks, highestSimilarity: Math.max(...similarities) };
  });
  expect(signals.peaks.every(peak => peak > .20 && peak < .90)).toBe(true);
  expect(signals.latePeaks.every(peak => peak > .10)).toBe(true);
  expect(signals.highestSimilarity).toBeLessThan(.70);
});

test('historical notes across both acts and all four stations work offline', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openWorkshop(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await context.setOffline(true);
  await resumeWorkshop(page);
  const checkNote = async (heading, source) => {
    const disclosure = page.getByText('Historical note and sources', { exact: true });
    await expect(page.getByRole('heading', { name: heading })).toHaveCount(0);
    await disclosure.press('Enter');
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect(page.getByRole('link', { name: source })).toHaveAttribute('href', /^https:\/\//);
  };
  await travelToAct(page, 'I');
  await checkNote('What survives of an ancient ledger', /Barley tablet/);
  for (const [index, [station, heading, source]] of [
    ['Revisit Babylon', 'A rule set in stone', /Hammurabi/],
    ['Revisit Egypt', 'Measuring fields on the Nile', /Wilbour Papyrus/],
    ['Set the Occhio for Athens', 'One sixtieth for Athena', /Athenian Tribute List/]
  ].entries()) {
    if (index) await travelToAct(page, 'I');
    await page.getByRole('button', { name: station }).click();
    await checkNote(heading, source);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  }
  await travelToAct(page, 'II');
  await checkNote('A hill made from shipping jars', /Monte Testaccio/);
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
  await checkNote('A port charge you could challenge', /Tacitus/);
});

test('destination music continues after arrival and through play offline', async ({ page, context }) => {
  await page.addInitScript(() => {
    window.musicStarts = [];
    window.disconnectedScores = [];
    const outputs = new WeakMap();
    const filters = new WeakMap();
    const scoreOutputs = new WeakMap();
    let nextFilter = 0;
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (destination, ...args) {
      outputs.set(this, destination);
      return connect.call(this, destination, ...args);
    };
    const disconnect = AudioNode.prototype.disconnect;
    AudioNode.prototype.disconnect = function (...args) {
      const score = scoreOutputs.get(this);
      if (score) window.disconnectedScores.push(score);
      return disconnect.apply(this, args);
    };
    const record = (node, recording = null) => {
      let output = outputs.get(node);
      while (output instanceof GainNode) output = outputs.get(output);
      if (output instanceof BiquadFilterNode) {
        if (!filters.has(output)) filters.set(output, ++nextFilter);
        const score = filters.get(output);
        scoreOutputs.set(outputs.get(output), score);
        window.musicStarts.push({ score, recording });
      }
    };
    const startOscillator = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      record(this);
      return startOscillator.apply(this, args);
    };
    const startBuffer = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop) {
        const samples = this.buffer.getChannelData(0);
        const fingerprint = Array.from({ length: 12 }, (_, index) => samples[(index + 1) * 1024]);
        record(this, { duration: this.buffer.duration, fingerprint, startedAt: this.context.currentTime });
        window.scoreClock = this.context;
      }
      return startBuffer.apply(this, args);
    };
  });
  await openWorkshop(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await context.setOffline(true);
  await resumeWorkshop(page);
  const codex = page.getByRole('dialog', { name: 'The Codex Rationum' });
  const score = () => page.evaluate(() => window.musicStarts.at(-1)?.score ?? 0);
  const recording = () => page.evaluate(() => window.musicStarts.at(-1)?.recording);
  const fingerprint = async () => (await recording())?.fingerprint;
  await expect.poll(async () => (await recording())?.duration ?? 0).toBeGreaterThan(36);
  const florenceFingerprint = await fingerprint();
  let activeScore = await score();
  const expectedDurations = {
    'Travel to Act I': 50.53, 'Travel to Act II': 50.93, 'Revisit Babylon': 48.88,
    'Revisit Egypt': 52.67, 'Set the Occhio for Athens': 55.25, 'Set the Occhio for Rome': 53.17,
    'Play music': 53.17
  };
  const playDestination = async label => {
    const previousScore = activeScore;
    await codex.getByRole('button', { name: label, exact: true }).click();
    await expect.poll(() => page.evaluate(previous => {
      const current = window.musicStarts.at(-1);
      return current?.score > previous ? current.recording?.duration ?? 0 : 0;
    }, previousScore), { timeout: 3500, message: label }).toBeCloseTo(expectedDurations[label], 1);
    activeScore = await score();
    await expect.poll(() => page.evaluate(id => window.disconnectedScores.includes(id), previousScore)).toBe(true);
  };
  await playDestination('Travel to Act I');
  await playDestination('Revisit Babylon');
  const babylonScore = activeScore;
  for (let clue = 0; clue < 3; clue++) await page.getByRole('button', { name: 'Study this clue' }).first().click();
  await page.getByRole('button', { name: 'Prepare the reconciliation' }).click();
  await expect.poll(score).toBe(babylonScore);
  await page.getByRole('button', { name: 'Withdraw to Leonardo' }).click();
  await expect.poll(score).toBe(babylonScore);
  await page.keyboard.press('Escape');
  await expect.poll(score).toBeGreaterThan(babylonScore);
  await expect.poll(fingerprint).toEqual(florenceFingerprint);
  activeScore = await score();

  for (const station of ['Revisit Egypt', 'Set the Occhio for Athens']) {
    await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
    await playDestination('Travel to Act I');
    await playDestination(station);
    await page.keyboard.press('Escape');
    await expect.poll(fingerprint).toEqual(florenceFingerprint);
    activeScore = await score();
  }
  await page.getByRole('button', { name: 'Enter the Codex Rationum' }).click();
  await playDestination('Travel to Act II');
  await playDestination('Set the Occhio for Rome');

  const romeTrack = await recording();
  await expect.poll(() => page.evaluate(() => window.scoreClock.currentTime)).toBeGreaterThan(romeTrack.startedAt + 1.55);
  expect(await score()).toBe(activeScore);

  await codex.getByRole('button', { name: 'Mute music' }).click();
  await expect(codex.getByRole('button', { name: 'Play music' })).toBeVisible();
  await playDestination('Play music');
  expect((await recording()).fingerprint).toEqual(romeTrack.fingerprint);
});

test('acoustic ensemble tracks are bundled offline and start on entry', async ({ page, context }) => {
  await page.addInitScript(() => {
    window.ensembleTracks = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop) window.ensembleTracks.push(this.buffer?.duration ?? 0);
      return start.apply(this, args);
    };
  });
  await openWorkshop(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  const installed = await page.evaluate(async () => {
    const shell = await caches.open('maestros-secret-shell-v35');
    return (await shell.keys()).map(request => new URL(request.url).pathname).filter(path => path.startsWith('/assets/audio/codex/'));
  });
  expect(installed.sort()).toEqual(['act-one', 'act-two', 'athens', 'babylon', 'egypt', 'rome'].map(id => `/assets/audio/codex/${id}.mp3`));
  await context.setOffline(true);
  await resumeWorkshop(page);
  await travelToAct(page, 'I');
  await expect.poll(() => page.evaluate(() => window.ensembleTracks.at(-1) ?? 0), { timeout: 2500 }).toBeGreaterThan(36);
});

test('Florence and the Codex workshop share the Renaissance loop offline', async ({ page, context }) => {
  await page.addInitScript(() => {
    window.recordings = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.loop) {
        const samples = this.buffer.getChannelData(0);
        window.recordings.push({ duration: this.buffer.duration, fingerprint: Array.from({ length: 10 }, (_, index) => samples[(index + 1) * 1024]) });
      }
      return start.apply(this, args);
    };
  });
  const recordings = () => page.evaluate(() => window.recordings);
  await page.goto('/maestros-secret.html');
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await page.reload();
  await page.getByRole('button', { name: 'Begin the Adventure' }).click();
  await page.getByRole('button', { name: 'Begin Exploring' }).click();
  await expect.poll(recordings, { timeout: 2500 }).toHaveLength(1);
  const [florence] = await recordings();
  expect(florence.duration).toBeGreaterThan(36);
  await page.getByRole('button', { name: 'Go right to Piazza della Signoria' }).click();
  await expect.poll(recordings).toEqual([florence]);

  await page.setViewportSize({ width: 390, height: 844 });
  await openWorkshop(page);
  await context.setOffline(true);
  await resumeWorkshop(page);
  await expect.poll(recordings).toEqual([florence]);
  await page.getByRole('button', { name: 'Read the Ledger of Mastery' }).click();
  await page.getByRole('button', { name: 'Back to the workshop' }).click();
  expect(await recordings()).toEqual([florence]);
  await travelToAct(page, 'I');
  await expect.poll(recordings).toHaveLength(2);
  expect((await recordings())[1].fingerprint).not.toEqual(florence.fingerprint);
  await page.getByRole('button', { name: 'Back to the timeline' }).click();
  await expect.poll(recordings).toHaveLength(3);
  expect((await recordings()).at(-1)).toEqual(florence);
});

test('the Codex music control is reachable on a phone and shares the soundtrack state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openWorkshop(page);
  const codex = page.getByRole('dialog', { name: 'The Codex Rationum' });
  const musicOff = codex.getByRole('button', { name: 'Mute music' });
  const musicOn = codex.getByRole('button', { name: 'Play music' });
  await expect(musicOff).toHaveAttribute('aria-pressed', 'true');
  await musicOff.press('Enter');
  await expect(musicOn).toHaveAttribute('aria-pressed', 'false');
  await travelToAct(page, 'II');
  await page.getByRole('button', { name: 'Set the Occhio for Rome' }).click();
  await page.getByText('Historical note and sources').scrollIntoViewIfNeeded();
  const bounds = await musicOn.boundingBox();
  expect(bounds.x).toBeGreaterThan(195);
  expect(bounds.y).toBeGreaterThanOrEqual(0);
  expect(bounds.y).toBeLessThan(80);
  expect(bounds.height).toBeGreaterThanOrEqual(44);
  await musicOn.click();
  await expect(musicOff).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#musicbtn')).toHaveAttribute('aria-label', 'Mute music');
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
    await travelToAct(page, 'I');
    await expect(page.getByRole('button', { name: 'Revisit Babylon' })).toBeVisible();
  }
});
