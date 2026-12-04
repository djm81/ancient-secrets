import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import * as core from '../js/expedition-core.js';
import * as content from '../js/era-content.js';
import { createInitialState, createRun, createSave, parseSave, SAVE_VERSION } from '../js/game-core.js';

const athens = 'athens';
const answers = [true, true, true];

function investigate(seed = 0, expedition = core.createInitialExpedition()) {
  let next = core.beginEra(expedition, athens, seed);
  for (const clue of content.ATHENS_CONTENT.clues) next = core.collectEraClue(next, athens, clue.id);
  return core.beginAthensTrial(next);
}

function restore(expedition) {
  return parseSave(JSON.stringify(createSave(createInitialState(), createRun(), expedition))).expedition;
}

test('every Athens case offers a funded fleet with a fair pledge and a uniquely supported unit cost', () => {
  const cases = new Set();
  const unitCosts = new Set();
  for (let seed = 0; seed < 48; seed += 1) {
    const trial = core.createAthensTrial(seed);
    assert.deepEqual(core.createAthensTrial(seed), trial);
    cases.add(trial.tribute);
    const validAllocations = trial.choices.allocation.filter(({ fleet, works, festival }) =>
      fleet + works + festival === trial.tribute && fleet >= trial.minFleet
      && works >= trial.minWorks && festival >= trial.minFestival);
    assert.equal(validAllocations.length, 1);
    const validSponsors = trial.sponsors.filter(sponsor => !sponsor.servedLastSeason && sponsor.pledge >= trial.gap);
    assert.equal(validSponsors.length, 1);
    const [allocation] = validAllocations;
    const [sponsor] = validSponsors;
    const unitCost = (allocation.fleet + sponsor.pledge) / trial.ships;
    unitCosts.add(unitCost);
    assert.equal(trial.choices.unitCost.filter(option => option === unitCost).length, 1);
    let next = investigate(seed);
    for (const choice of [allocation, sponsor.id, unitCost]) {
      const result = core.submitAthensChoice(next, choice);
      assert.equal(result.correct, true);
      next = result.expedition;
    }
    assert.equal(next.eras.athens.attempt.outcome, 'passed');
    assert.equal(next.eras.athens.attempt.failureCategory, null);
  }
  assert.ok(cases.size > 1);
  assert.equal(unitCosts.size, cases.size);
});

test('wrong allocation and sponsorship stay in place and the unit-cost miss persists through debrief', () => {
  const trial = core.createAthensTrial(0);
  const started = core.beginEra(core.createInitialExpedition(), athens, 0);
  assert.throws(() => core.beginAthensTrial(started));
  assert.throws(() => core.applyDebriefAnswers(started, athens, 'passed', answers));
  let next = investigate();
  assert.throws(() => core.submitAthensChoice(next, { fleet: 200, works: 1, festival: 0 }));
  for (const stage of ['allocation', 'sponsorship']) {
    const mistake = trial.choices[stage].find(choice => choice !== trial.solution[stage]);
    const wrong = core.submitAthensChoice(next, mistake);
    assert.equal(wrong.correct, false);
    assert.equal(wrong.expedition.eras.athens.attempt.stage, stage);
    assert.match(wrong.expedition.eras.athens.lastFailure, new RegExp(stage));
    next = core.submitAthensChoice(wrong.expedition, trial.solution[stage]).expedition;
    assert.deepEqual(restore(next), next);
  }
  const mistake = trial.choices.unitCost.find(choice => choice !== trial.solution.unitCost);
  assert.throws(() => core.submitAthensChoice(next, Number.NaN));
  const missed = restore(core.submitAthensChoice(next, mistake).expedition);
  assert.equal(missed.eras.athens.attempt.outcome, 'passed');
  assert.equal(missed.eras.athens.attempt.failureCategory, 'unit-cost-mismatch');
  assert.throws(() => core.submitAthensChoice(missed, trial.solution.unitCost));
  const complete = core.applyDebriefAnswers(missed, athens, 'passed', answers);
  const accurate = core.applyDebriefAnswers(core.submitAthensChoice(next, trial.solution.unitCost).expedition, athens, 'passed', answers);
  assert.deepEqual(complete.inventions, ['ornithopter']);
  assert.ok(complete.mastery.value > 0);
  assert.ok(complete.mastery.value < accurate.mastery.value);
  const malformed = structuredClone(missed);
  malformed.eras.athens.attempt.failureCategory = 'incomplete-plan';
  assert.equal(core.isValidExpedition(malformed), false);
});

test('withdrawal preserves clues and the next case changes; a weaker revisit keeps the earned invention and credit', () => {
  const prepared = investigate(0);
  const withdrawn = core.withdrawFromTrial(prepared, athens, 'unfinished-allocation');
  assert.deepEqual(restore(withdrawn), withdrawn);
  const debriefed = core.applyDebriefAnswers(withdrawn, athens, 'withdrawn', [false, false, false]);
  const retry = core.beginEra(debriefed, athens, 0);
  const trial = core.createAthensTrial(retry.eras.athens.attempt.seed);
  assert.deepEqual(retry.eras.athens.clues, prepared.eras.athens.clues);
  assert.notEqual(trial.tribute, core.createAthensTrial(0).tribute);
  let next = core.beginAthensTrial(retry);
  for (const choice of [trial.solution.allocation, trial.solution.sponsorship, trial.solution.unitCost]) {
    next = core.submitAthensChoice(next, choice).expedition;
  }
  const complete = core.applyDebriefAnswers(next, athens, 'passed', answers);
  const revisiting = investigate(0, complete);
  const revisited = restore(core.applyDebriefAnswers(
    core.withdrawFromTrial(revisiting, athens, 'unfinished-allocation'), athens, 'withdrawn', [false, false, false]
  ));
  assert.deepEqual(revisited.mastery, complete.mastery);
  assert.deepEqual(revisited.inventions, complete.inventions);
  assert.equal(revisited.eras.athens.status, 'complete');
  assert.equal(core.isAthensRetry(revisited.eras.athens), true);
  const retriedRevisit = core.beginEra(revisited, athens, 0);
  assert.deepEqual(retriedRevisit.eras.athens.clues, revisiting.eras.athens.clues);
  assert.notEqual(core.createAthensTrial(retriedRevisit.eras.athens.attempt.seed).tribute, core.createAthensTrial(0).tribute);
  assert.equal(core.actOneCompletions(retriedRevisit), 1);
});

test('version 5 progress migrates with Egypt in flight and earned Babylon data intact', () => {
  const old = createSave(createInitialState(), createRun());
  delete old.expedition.eras.athens;
  old.version = 5;
  old.expedition.eras.babylon = { status: 'complete', clues: ['law'], attempt: null, bestCredit: 4, lastFailure: null };
  old.expedition.eras.egypt = { ...old.expedition.eras.egypt, status: 'in-progress',
    clues: content.EGYPT_CONTENT.clues.map(clue => clue.id),
    attempt: { seed: 1, stage: 'share', outcome: null, failureCategory: null } };
  old.expedition.inventions = ['anemometer'];
  old.expedition.mastery = { understand: 4, value: 0, optimize: 0, practice: 1 };
  assert.equal(SAVE_VERSION, 7);
  const migrated = parseSave(JSON.stringify(old));
  for (const era of ['babylon', 'egypt']) assert.deepEqual(migrated.expedition.eras[era], old.expedition.eras[era]);
  assert.deepEqual(migrated.expedition.mastery, old.expedition.mastery);
  assert.deepEqual(migrated.expedition.inventions, old.expedition.inventions);
  assert.equal(migrated.expedition.eras.athens.status, 'available');
});

test('Athens guidance covers each stage and the three illustrations match the advertised download size', () => {
  const trial = core.createAthensTrial(0);
  const { art, pack, debrief } = content.ATHENS_CONTENT;
  for (const stage of ['investigate', 'allocation', 'sponsorship', 'unitCost']) {
    const guidance = ['nudge', 'hint', 'reveal'].map(tier => core.athensHint(trial, stage, tier));
    assert.equal(new Set(guidance).size, 3);
    assert.ok(guidance.every(message => message.length > 10));
  }
  assert.equal(debrief.length, 3);
  assert.ok(debrief.every(question => question.options.filter(option => option.correct).length === 1
    && question.options.every(option => option.feedback.length > 10)));
  assert.equal(['backdrop', 'mentor', 'tableau'].reduce((sum, role) => {
    const size = statSync(new URL('../' + art[role], import.meta.url)).size;
    assert.ok(size <= 200_000);
    assert.ok(art.alt[role].length > 20);
    return sum + size;
  }, 0), pack.bytes);
});
