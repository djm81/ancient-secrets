import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import * as core from '../js/expedition-core.js';
import * as content from '../js/era-content.js';
import * as game from '../js/game-core.js';
import { createInitialState, createRun, createSave, parseSave, SAVE_VERSION, SAVE_KEY, PREVIOUS_SAVE_KEY } from '../js/game-core.js';

const restore = expedition => parseSave(JSON.stringify(createSave(createInitialState(), createRun(), expedition))).expedition;
function unlocked() {
  const expedition = core.createInitialExpedition();
  expedition.inventions = ['anemometer', 'aerial-screw'];
  return expedition;
}
function prepare(seed = 0, expedition = unlocked()) {
  let next = core.beginEra(expedition, 'rome', seed);
  for (const clue of content.ROME_CONTENT.clues) next = core.collectEraClue(next, 'rome', clue.id);
  return core.beginRomeTrial(next);
}
function finish(next) {
  const trial = core.createRomeTrial(next.eras.rome.attempt.seed);
  for (const stage of ['contract', 'audit', 'correction']) next = core.submitRomeChoice(next, trial.solution[stage]).expedition;
  return core.applyDebriefAnswers(next, 'rome', 'passed', [true, true, true]);
}

test('Rome unlocks at any two Act I folios and no later era is offered', () => {
  assert.equal(core.canEnterRome(core.createInitialExpedition()), false);
  assert.throws(() => core.beginEra(core.createInitialExpedition(), 'rome', 0));
  for (const pair of [['anemometer', 'aerial-screw'], ['anemometer', 'ornithopter'], ['aerial-screw', 'ornithopter']]) {
    const next = core.createInitialExpedition(); next.inventions = pair;
    assert.equal(core.canEnterRome(next), true);
    assert.equal(core.beginEra(next, 'rome', 0).eras.rome.attempt.stage, 'investigate');
  }
  assert.deepEqual(Object.keys(content.ERAS), ['babylon', 'egypt', 'athens', 'rome']);
});

test('all 48 Rome seeds have one evidence-backed plan, disputed row, and correction', () => {
  const plans = new Set(), rows = new Set();
  for (let seed = 0; seed < 48; seed++) {
    const t = core.createRomeTrial(seed);
    assert.deepEqual(core.createRomeTrial(seed), t);
    const direct = t.receipts.map(value => value - t.directCost);
    const committed = (t.guarantee - t.oversightCost) * 5;
    assert.equal(t.guaranteeNet, committed);
    assert.equal(t.directNet, direct.reduce((a, b) => a + b, 0));
    const plan = Math.min(...direct) >= t.floor && t.directNet > committed ? 'direct' : 'guarantee';
    assert.equal(t.solution.contract, plan); plans.add(plan);
    assert.equal(t.choices.contract.filter(option => option === plan).length, 1);
    const disputed = t.rows.filter(row => row.claim !== row.quantity * row.rate);
    assert.equal(disputed.length, 1); rows.add(disputed[0].id);
    assert.equal(t.solution.audit, disputed[0].id);
    assert.equal(t.solution.correction, disputed[0].quantity * disputed[0].rate);
    assert.equal(t.refund, disputed[0].claim - t.solution.correction);
    let next = prepare(seed);
    for (const stage of ['contract', 'audit', 'correction']) {
      const wrong = t.choices[stage].find(choice => choice !== t.solution[stage]);
      const rejected = core.submitRomeChoice(next, wrong);
      assert.equal(rejected.correct, false);
      assert.equal(rejected.expedition.eras.rome.attempt.stage, stage);
      assert.equal(rejected.expedition.eras.rome.lastFailure, stage + '-mismatch');
      assert.deepEqual(restore(rejected.expedition), rejected.expedition);
      next = core.submitRomeChoice(rejected.expedition, t.solution[stage]).expedition;
      assert.deepEqual(restore(next), next);
    }
    assert.equal(next.eras.rome.attempt.outcome, 'passed');
    assert.throws(() => core.submitRomeChoice(next, plan));
    const completed = core.applyDebriefAnswers(next, 'rome', 'passed', [true, true, true]);
    assert.ok(completed.inventions.includes('self-propelled-cart'));
    assert.equal(completed.mastery.optimize, 4);
  }
  assert.equal(plans.size, 2); assert.ok(rows.size > 1);
});

test('Rome rejects bypasses and malformed attempts and allows withdrawal at every unfinished stage', () => {
  assert.throws(() => core.createRomeTrial(Infinity));
  let started = core.beginEra(unlocked(), 'rome', 0);
  assert.throws(() => core.beginRomeTrial(started));
  assert.throws(() => core.applyDebriefAnswers(started, 'rome', 'passed', [true, true, true]));
  for (const stage of ['investigate', 'contract', 'audit', 'correction']) {
    let next = stage === 'investigate' ? started : prepare();
    const t = core.createRomeTrial(0);
    if (['audit', 'correction'].includes(stage)) next = core.submitRomeChoice(next, t.solution.contract).expedition;
    if (stage === 'correction') next = core.submitRomeChoice(next, t.solution.audit).expedition;
    assert.throws(() => core.submitRomeChoice(next, 'unoffered'));
    const withdrawn = core.withdrawFromTrial(next, 'rome', stage === 'investigate' ? 'incomplete-plan' : 'unfinished-' + stage);
    assert.deepEqual(restore(withdrawn), withdrawn);
    const debriefed = core.applyDebriefAnswers(withdrawn, 'rome', 'withdrawn', [false, false, false]);
    const retry = core.beginEra(debriefed, 'rome', 0);
    assert.deepEqual(retry.eras.rome.clues, next.eras.rome.clues);
    assert.notEqual(retry.eras.rome.attempt.seed % 4, 0);
  }
  const invalid = prepare(); invalid.eras.rome.attempt.stage = 'seal';
  assert.equal(core.isValidExpedition(invalid), false);
  const badOutcome = prepare(); badOutcome.eras.rome.attempt.outcome = 'passed';
  assert.equal(core.isValidExpedition(badOutcome), false);
});

test('completed Rome survives weaker and repeatedly withdrawn revisits with evidence and case retained', () => {
  let complete = finish(prepare());
  const earned = structuredClone(complete);
  for (let count = 0; count < 3; count++) {
    const next = prepare(0, complete);
    const withdrawn = core.withdrawFromTrial(next, 'rome', 'unfinished-contract');
    complete = restore(core.applyDebriefAnswers(withdrawn, 'rome', 'withdrawn', [false, false, false]));
    assert.equal(complete.eras.rome.status, 'complete');
    assert.deepEqual(complete.mastery, earned.mastery);
    assert.deepEqual(complete.inventions, earned.inventions);
    const retried = core.beginEra(complete, 'rome', next.eras.rome.attempt.seed);
    assert.deepEqual(retried.eras.rome.clues, next.eras.rome.clues);
    assert.notEqual(retried.eras.rome.attempt.seed % 4, next.eras.rome.attempt.seed % 4);
  }
});

test('v4/v5/v6 saves migrate to isolated v7 with earlier supported progress preserved', () => {
  assert.equal(SAVE_VERSION, 7); assert.match(SAVE_KEY, /:v7$/);
  assert.match(PREVIOUS_SAVE_KEY, /:v6$/); assert.match(game.OLDER_SAVE_KEY, /:v5$/);
  for (const version of [4, 5, 6]) {
    const old = createSave(createInitialState(), createRun()); old.version = version;
    delete old.expedition.eras.rome;
    if (version < 6) delete old.expedition.eras.athens;
    if (version < 5) delete old.expedition.eras.egypt;
    old.expedition.eras.babylon = { status: 'complete', clues: ['law'], attempt: null, bestCredit: 4, lastFailure: null };
    old.expedition.inventions = ['anemometer']; old.expedition.mastery.understand = 4;
    const migrated = parseSave(JSON.stringify(old));
    assert.deepEqual(migrated.expedition.eras.babylon, old.expedition.eras.babylon);
    assert.deepEqual(migrated.expedition.mastery, old.expedition.mastery);
    assert.deepEqual(migrated.expedition.inventions, old.expedition.inventions);
    assert.equal(migrated.expedition.eras.rome.status, 'available');
  }
});

test('v6 migration retains an active Athens attempt, earlier rewards and mastery exactly', () => {
  let expedition = unlocked();
  expedition = core.beginEra(expedition, 'athens', 2);
  for (const clue of content.ATHENS_CONTENT.clues) expedition = core.collectEraClue(expedition, 'athens', clue.id);
  expedition = core.beginAthensTrial(expedition);
  expedition = core.submitAthensChoice(expedition, core.createAthensTrial(2).solution.allocation).expedition;
  const old = createSave(createInitialState(), createRun(), expedition); old.version = 6;
  delete old.expedition.eras.rome;
  const next = parseSave(JSON.stringify(old));
  for (const id of ['babylon', 'egypt', 'athens']) assert.deepEqual(next.expedition.eras[id], old.expedition.eras[id]);
  assert.deepEqual(next.expedition.inventions, old.expedition.inventions);
  assert.deepEqual(next.expedition.mastery, old.expedition.mastery);
});

test('Rome provides three distinct hints at each stage and three fully explained debrief questions', () => {
  const t = core.createRomeTrial(0);
  for (const stage of ['investigate', 'contract', 'audit', 'correction']) {
    const hints = ['nudge', 'hint', 'reveal'].map(tier => core.romeHint(t, stage, tier));
    assert.equal(new Set(hints).size, 3); assert.ok(hints.every(text => text.length > 10));
  }
  assert.equal(content.ROME_CONTENT.debrief.length, 3);
  assert.ok(content.ROME_CONTENT.debrief.every(q => q.options.filter(o => o.correct).length === 1 && q.options.every(o => o.feedback.length > 20)));
});


test('Rome optional art remains within its disclosed byte budget with accessible descriptions', () => {
  const { art, pack } = content.ROME_CONTENT;
  const size = ['backdrop', 'mentor', 'tableau'].reduce((sum, role) => {
    assert.ok(art.alt[role].length > 20);
    assert.match(art[role], /era-packs\/rome\/.*\.webp\?rev=v24$/);
    const bytes = statSync(new URL('../' + art[role], import.meta.url)).size;
    assert.ok(bytes <= 200_000); return sum + bytes;
  }, 0);
  assert.equal(size, pack.bytes);
});
