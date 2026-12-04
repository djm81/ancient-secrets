import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import * as core from '../js/expedition-core.js';
import * as content from '../js/era-content.js';
import { createInitialState, createRun, createSave, parseSave, SAVE_VERSION } from '../js/game-core.js';

const egypt = 'egypt';

function investigate(seed = 0, expedition = core.createInitialExpedition()) {
  let next = core.beginEra(expedition, egypt, seed);
  for (const clue of content.EGYPT_CONTENT.clues) next = core.collectEraClue(next, egypt, clue.id);
  return core.beginEgyptTrial(next);
}

test('Egypt is offered independently and a v4 chronicle retains Babylon progress', () => {
  const saved = createSave(createInitialState(), createRun());
  delete saved.expedition.eras.egypt;
  saved.version = 4;
  saved.expedition.eras.babylon = {
    status: 'complete', clues: ['law'], attempt: null, bestCredit: 4, lastFailure: null
  };
  saved.expedition.mastery = { understand: 4, value: 0, optimize: 0, practice: 1 };
  saved.expedition.inventions = ['anemometer'];
  const restored = parseSave(JSON.stringify(saved));
  assert.equal(SAVE_VERSION, 7);
  assert.deepEqual(restored.expedition.eras.babylon, saved.expedition.eras.babylon);
  assert.deepEqual(restored.expedition.mastery, saved.expedition.mastery);
  assert.deepEqual(restored.expedition.inventions, ['anemometer']);
  assert.equal(restored.expedition.eras.egypt.status, 'available');
  assert.equal(core.beginEra(restored.expedition, egypt, 0).eras.egypt.status, 'in-progress');
});

test('each of 48 Egypt seeds offers one evidence-backed forecast, share, and budget', () => {
  const marks = new Set();
  for (let seed = 0; seed < 48; seed += 1) {
    const trial = core.createEgyptTrial(seed);
    assert.deepEqual(core.createEgyptTrial(seed), trial);
    marks.add(trial.currentMark);

    const comparable = trial.seasons.filter(season => season.mark === trial.currentMark);
    assert.equal(comparable.length, 1);
    const harvest = comparable[0].harvest;
    const share = harvest / 5;
    const validBudgets = trial.choices.budget.filter(budget =>
      budget.quay === trial.quay && budget.village === trial.village
      && budget.reserve >= trial.reserveMinimum
      && budget.quay + budget.village + budget.reserve === share);
    assert.equal(validBudgets.length, 1);
    assert.equal(trial.choices.forecast.filter(value => value === harvest).length, 1);
    assert.equal(trial.choices.share.filter(value => value === share).length, 1);
    let next = investigate(seed);
    for (const choice of [harvest, share, validBudgets[0]]) {
      const result = core.submitEgyptChoice(next, choice);
      assert.equal(result.correct, true);
      next = result.expedition;
    }
    assert.equal(next.eras.egypt.attempt.outcome, 'passed');
  }
  assert.ok(marks.size > 1);
});

test('Egypt rejects skipped stages and keeps the seed and earned progress on refresh and retry', () => {
  let next = core.beginEra(core.createInitialExpedition(), egypt, 0);
  assert.throws(() => core.beginEgyptTrial(next));
  assert.throws(() => core.submitEgyptChoice(next, 150));
  next = investigate();
  const trial = core.createEgyptTrial(0);
  assert.equal(trial.solution.forecast, 150);
  const wrong = core.submitEgyptChoice(next, trial.choices.forecast.find(value => value !== 150));
  assert.equal(wrong.correct, false);
  assert.equal(wrong.expedition.eras.egypt.attempt.stage, 'forecast');
  assert.equal(wrong.expedition.eras.egypt.lastFailure, 'forecast-mismatch');
  assert.equal(next.eras.egypt.lastFailure, null);
  const withdrawn = core.withdrawFromTrial(wrong.expedition, egypt, 'forecast-mismatch');
  assert.equal(withdrawn.mastery.value, 1);
  assert.deepEqual(withdrawn.inventions, []);
  const debriefed = core.applyDebriefAnswers(withdrawn, egypt, 'withdrawn', [false, false, false]);
  const retry = core.beginEra(debriefed, egypt, 0);
  assert.deepEqual(retry.eras.egypt.clues, withdrawn.eras.egypt.clues);
  const retryTrial = core.createEgyptTrial(retry.eras.egypt.attempt.seed);
  assert.notEqual(retryTrial.currentMark, trial.currentMark);
  const atShare = core.submitEgyptChoice(core.beginEgyptTrial(retry), retryTrial.solution.forecast).expedition;
  const restored = parseSave(JSON.stringify(createSave(createInitialState(), createRun(), atShare)));
  assert.deepEqual(restored.expedition, atShare);
  assert.equal(restored.expedition.eras.egypt.attempt.stage, 'share');
  assert.throws(() => core.applyDebriefAnswers(restored.expedition, egypt, 'passed', [true, true, true]));
  const atBudget = core.submitEgyptChoice(restored.expedition, retryTrial.solution.share).expedition;
  const passed = core.submitEgyptChoice(atBudget, retryTrial.solution.budget).expedition;
  const complete = core.applyDebriefAnswers(passed, egypt, 'passed', [true, true, false]);
  assert.deepEqual(complete.mastery, { understand: 0, value: 3, optimize: 0, practice: 0 });
  assert.deepEqual(complete.inventions, ['aerial-screw']);
  let revisit = investigate(0, complete);
  for (const choice of [trial.solution.forecast, trial.solution.share, trial.solution.budget]) {
    revisit = core.submitEgyptChoice(revisit, choice).expedition;
  }
  const revisited = core.applyDebriefAnswers(revisit, egypt, 'passed', [false, false, false]);
  assert.deepEqual(revisited.mastery, complete.mastery);
  assert.deepEqual(revisited.inventions, complete.inventions);
  const malformed = createSave(createInitialState(), createRun(), atShare);
  malformed.expedition.eras.egypt.attempt.stage = 'seal';
  assert.deepEqual(parseSave(malformed).expedition, core.createInitialExpedition());
});

test('Egypt guidance responds to the selected stage and tier and art ships within its disclosed budget', () => {
  const authored = content.EGYPT_CONTENT;
  const trial = core.createEgyptTrial(0);
  assert.match(core.egyptHint(trial, 'forecast', 'reveal'), /150 sacks/);
  assert.match(core.egyptHint(trial, 'share', 'reveal'), /30 sacks/);
  assert.match(core.egyptHint(trial, 'budget', 'reveal'), /10 sacks/);
  assert.notEqual(core.egyptHint(trial, 'share', 'nudge'), core.egyptHint(trial, 'share', 'hint'));
  assert.equal(authored.debrief.length, 3);
  assert.ok(authored.debrief.every(question => question.options.filter(option => option.correct).length === 1
    && question.options.every(option => option.feedback.length > 10)));
  const bytes = ['backdrop', 'mentor', 'tableau'].map(key => {
    assert.ok(authored.art.alt[key].length > 20);
    const size = statSync(new URL('../' + authored.art[key], import.meta.url)).size;
    assert.ok(size <= 200_000);
    return size;
  });
  assert.equal(bytes.reduce((sum, size) => sum + size, 0), authored.pack.bytes);
});
