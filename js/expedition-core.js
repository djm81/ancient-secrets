import { BABYLON_CONTENT, BABYLON_ID, EGYPT_CONTENT, EGYPT_ID, ATHENS_CONTENT, ATHENS_ID, ROME_CONTENT, ROME_ID, ERAS, FINOPS_DOMAINS } from './era-content.js?rev=v25';

export { BABYLON_ID, FINOPS_DOMAINS };

const DOMAIN_KEYS = Object.freeze(Object.keys(FINOPS_DOMAINS));
const TRIAL_SEEDS = 48;
const AUDIT_STAGES = Object.freeze(['investigate', 'audit', 'grain', 'rate', 'seal', 'evaluated']);
const AUDIT_NEXT_STAGE = Object.freeze({ audit: 'grain', grain: 'rate', rate: 'seal' });
const EGYPT_STEPS = Object.freeze({
  forecast: { next: 'share', failure: 'forecast-mismatch' },
  share: { next: 'budget', failure: 'share-mismatch' },
  budget: { next: 'evaluated', failure: 'budget-mismatch' }
});
const ATHENS_STEPS = Object.freeze({
  allocation: { next: 'sponsorship', failure: 'allocation-mismatch' },
  sponsorship: { next: 'unitCost', failure: 'sponsorship-mismatch' },
  unitCost: { next: 'evaluated', failure: 'unit-cost-mismatch' }
});
const ROME_STEPS = Object.freeze({ contract: { next: 'audit', failure: 'contract-mismatch' }, audit: { next: 'correction', failure: 'audit-mismatch' }, correction: { next: 'evaluated', failure: 'correction-mismatch' } });
const STAGES_BY_ERA = {
  [BABYLON_ID]: AUDIT_STAGES,
  [EGYPT_ID]: ['investigate', ...Object.keys(EGYPT_STEPS), 'evaluated'],
  [ATHENS_ID]: ['investigate', ...Object.keys(ATHENS_STEPS), 'evaluated'],
  [ROME_ID]: ['investigate', ...Object.keys(ROME_STEPS), 'evaluated']
};
const rankFor = Object.freeze([
  Object.freeze({ key: 'maestro', label: 'Maestro dei Conti', stage: 'Run', minimum: 18 }),
  Object.freeze({ key: 'discepolo', label: 'Discepolo', stage: 'Walk', minimum: 8 }),
  Object.freeze({ key: 'garzone', label: 'Garzone', stage: 'Crawl', minimum: 0 })
]);

const freshEra = status => ({ status, clues: [], attempt: null, bestCredit: 0, lastFailure: null });
const freshMastery = () => Object.fromEntries(DOMAIN_KEYS.map(key => [key, 0]));
const isFailureCategory = (eraId, category) => typeof category === 'string' && Object.hasOwn(ERAS[eraId].failure, category);
const normalizeSeed = seed => Math.abs(Math.trunc(seed)) % TRIAL_SEEDS;
const isSeed = seed => Number.isInteger(seed) && seed >= 0;
const rotateChoices = (choices, seed) => choices.map((_, index) => choices[(index + seed) % choices.length]);

function isValidAttempt(eraId, attempt) {
  if (!attempt || typeof attempt !== 'object' || Array.isArray(attempt) || !isSeed(attempt.seed) || !STAGES_BY_ERA[eraId].includes(attempt.stage)) return false;
  if (attempt.stage !== 'evaluated') return attempt.outcome === null && attempt.failureCategory === null;
  if (!['passed', 'withdrawn'].includes(attempt.outcome)) return false;
  return attempt.outcome === 'passed' ? (attempt.failureCategory === null || eraId === ATHENS_ID && attempt.failureCategory === 'unit-cost-mismatch') : isFailureCategory(eraId, attempt.failureCategory);
}

export function createInitialExpedition() {
  return {
    eras: {
      [BABYLON_ID]: freshEra('available'),
      [EGYPT_ID]: { ...freshEra('available'), lastSeed: null },
      [ATHENS_ID]: { ...freshEra('available'), lastSeed: null },
      [ROME_ID]: { ...freshEra('available'), lastSeed: null }
    },
    mastery: freshMastery(),
    inventions: [],
    codexComplete: false
  };
}

export function isValidExpedition(expedition) {
  if (!expedition || !expedition.eras || !expedition.mastery || !Array.isArray(expedition.inventions) || typeof expedition.codexComplete !== 'boolean') return false;
  if (!DOMAIN_KEYS.every(key => Number.isInteger(expedition.mastery[key]) && expedition.mastery[key] >= 0)) return false;
  return Object.keys(ERAS).every(id => {
    const era = expedition.eras[id];
    return era && ['available', 'in-progress', 'withdrawn', 'complete'].includes(era.status)
      && Array.isArray(era.clues) && era.clues.every(clue => ERAS[id].clues.some(item => item.id === clue))
      && (era.attempt === null || isValidAttempt(id, era.attempt))
      && (![EGYPT_ID, ATHENS_ID, ROME_ID].includes(id) || (
        (era.lastSeed === null || isSeed(era.lastSeed) && era.lastSeed < TRIAL_SEEDS)
        && (era.attempt === null || era.attempt.seed < TRIAL_SEEDS)
        && new Set(era.clues).size === era.clues.length
        && (era.attempt === null || era.attempt.stage === 'investigate' || era.attempt.outcome === 'withdrawn'
          || era.clues.length === ERAS[id].clues.length)
      ))
      && Number.isInteger(era.bestCredit) && era.bestCredit >= 0 && era.bestCredit <= 4
      && (era.lastFailure === null || isFailureCategory(id, era.lastFailure))
      && (era.status !== 'available' || era.attempt === null)
      && (era.status !== 'complete' || era.attempt === null)
      && (era.status !== 'withdrawn' || era.attempt === null || (era.attempt.stage === 'evaluated' && era.attempt.outcome === 'withdrawn'))
      && (era.status !== 'in-progress' || era.attempt !== null && (era.attempt.stage !== 'evaluated' || era.attempt.outcome === 'passed'));
  });
}

export function createBabylonTrial(seed = 0) {
  const normalized = normalizeSeed(seed);
  const values = [40, 30, 20];
  const rotated = rotateChoices(values, normalized);
  const total = rotated.reduce((sum, value) => sum + value, 0);
  return Object.freeze({
    seed: normalized,
    deliveries: rotated,
    total,
    offeredTotals: Object.freeze([total, total - 10, total + 10]),
    solution: Object.freeze({ delivery: String(total), silverRate: 20 })
  });
}

export function evaluateBabylonPlan(trial, plan = {}) {
  if (!trial || !trial.solution) throw new Error('A Babylon trial is required.');
  if (String(plan.delivery) !== trial.solution.delivery) return { status: 'withdrawn', failureCategory: 'unbalanced-ledger', masteryDelta: 0 };
  if (Number(plan.silverRate) !== trial.solution.silverRate) return { status: 'withdrawn', failureCategory: 'illegal-interest', masteryDelta: 0 };
  return { status: 'passed', failureCategory: null, masteryDelta: 1 };
}

export function orderBabylonDebriefOptions(question, seed = 0, questionIndex = 0) {
  if (!question || !Array.isArray(question.options) || question.options.length < 2) throw new Error('A Babylon debrief question is required.');
  const offset = (Math.abs(Math.trunc(seed)) + Math.abs(Math.trunc(questionIndex))) % question.options.length;
  return Object.freeze(question.options.map((_, index) => question.options[(index + offset) % question.options.length]));
}

export function isAthensRetry(era) {
  return era.status === 'withdrawn'
    || (era.status === 'complete' && era.lastFailure !== null && era.lastFailure !== 'unit-cost-mismatch');
}

export function beginEra(expedition, eraId, seed = 0) {
  if (!isValidExpedition(expedition) || !Object.hasOwn(ERAS, eraId) || !Number.isFinite(seed)) throw new Error('That era cannot begin.');
  if (eraId === ROME_ID && !canEnterRome(expedition)) throw new Error('Recover two Act I folios before entering Rome.');
  const next = structuredClone(expedition);
  const previous = next.eras[eraId];
  if (previous.status === 'in-progress' || previous.attempt) throw new Error('That era attempt is already active.');
  const retry = eraId === ATHENS_ID ? isAthensRetry(previous) : previous.status === 'withdrawn' || eraId === ROME_ID && previous.status === 'complete' && previous.lastFailure !== null;
  let attemptSeed = normalizeSeed(seed);
  const caseCount = eraId === ROME_ID ? ROME_CONTENT.trial.cases.length : eraId === ATHENS_ID ? ATHENS_CONTENT.trial.cases.length : EGYPT_CONTENT.trial.seasons.length;
  if ([EGYPT_ID, ATHENS_ID, ROME_ID].includes(eraId) && retry && previous.lastSeed !== null
      && attemptSeed % caseCount === previous.lastSeed % caseCount) {
    attemptSeed = (attemptSeed + 1) % TRIAL_SEEDS;
  }
  next.eras[eraId] = {
    ...previous,
    status: 'in-progress',
    clues: retry ? previous.clues : [],
    attempt: { seed: attemptSeed, stage: 'investigate', outcome: null, failureCategory: null },
    lastFailure: null
  };
  return next;
}

export function collectEraClue(expedition, eraId, clueId) {
  if (!isValidExpedition(expedition) || !Object.hasOwn(ERAS, eraId)) throw new Error('That clue cannot be collected.');
  const era = expedition.eras[eraId];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'investigate' || !ERAS[eraId].clues.some(clue => clue.id === clueId)) {
    throw new Error('That clue cannot be collected.');
  }
  const next = structuredClone(expedition);
  if (!era.clues.includes(clueId)) next.eras[eraId].clues.push(clueId);
  return next;
}

export function collectBabylonClue(expedition, clueId) {
  return collectEraClue(expedition, BABYLON_ID, clueId);
}

export function beginBabylonAudit(expedition, eraId) {
  if (!isValidExpedition(expedition) || eraId !== BABYLON_ID) throw new Error('That audit cannot begin.');
  const era = expedition.eras[eraId];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'investigate' || era.clues.length !== BABYLON_CONTENT.clues.length) throw new Error('The Babylon evidence is not ready for audit.');
  const next = structuredClone(expedition);
  next.eras[eraId].attempt.stage = 'audit';
  return next;
}

export function advanceBabylonAudit(expedition, eraId, stage) {
  if (!isValidExpedition(expedition) || eraId !== BABYLON_ID) throw new Error('That audit cannot advance.');
  const era = expedition.eras[eraId];
  if (era.status !== 'in-progress' || AUDIT_NEXT_STAGE[era.attempt.stage] !== stage) throw new Error('That Babylon audit transition is invalid.');
  const next = structuredClone(expedition);
  next.eras[eraId].attempt.stage = stage;
  next.eras[eraId].lastFailure = null;
  return next;
}

export function recordBabylonOutcome(expedition, eraId, outcome) {
  if (!isValidExpedition(expedition) || eraId !== BABYLON_ID || !outcome || !['passed', 'withdrawn'].includes(outcome.status)) throw new Error('That Babylon outcome is invalid.');
  const era = expedition.eras[eraId];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'seal' || (outcome.status === 'passed' && outcome.failureCategory !== null) || (outcome.status === 'withdrawn' && !isFailureCategory(eraId, outcome.failureCategory))) throw new Error('The Babylon audit has not reached an evaluable outcome.');
  const next = structuredClone(expedition);
  next.eras[eraId] = {
    ...era,
    attempt: { ...era.attempt, stage: 'evaluated', outcome: outcome.status, failureCategory: outcome.failureCategory },
    status: outcome.status === 'withdrawn' ? 'withdrawn' : 'in-progress',
    lastFailure: outcome.failureCategory
  };
  return next;
}

export function createEgyptTrial(seed = 0) {
  const { seasons, assessedShareDivisor, quay, village, reserveMinimum } = EGYPT_CONTENT.trial;
  const normalized = normalizeSeed(seed);
  const season = seasons[(normalized + 1) % seasons.length];
  const forecast = season.harvest;
  const share = forecast / assessedShareDivisor;
  const budget = { quay, village, reserve: share - quay - village };
  const budgets = [
    { quay: quay + budget.reserve, village, reserve: 0 },
    budget,
    { quay, village: village - 2, reserve: budget.reserve + 2 }
  ];

  return {
    currentMark: season.mark, seasons, quay, village, reserveMinimum,
    solution: { forecast, share, budget },
    choices: {
      forecast: seasons.map(record => record.harvest),
      share: rotateChoices([share - 5, share + 5, share], Math.floor(normalized / seasons.length)),
      budget: rotateChoices(budgets, normalized)
    }
  };
}

export function beginEgyptTrial(expedition) {
  if (!isValidExpedition(expedition)) throw new Error('That trial cannot begin.');
  const era = expedition.eras[EGYPT_ID];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'investigate' || era.clues.length !== EGYPT_CONTENT.clues.length) {
    throw new Error('The Egypt evidence is not ready.');
  }
  const next = structuredClone(expedition);
  next.eras[EGYPT_ID].attempt.stage = 'forecast';
  return next;
}

export function submitEgyptChoice(expedition, choice) {
  if (!isValidExpedition(expedition)) throw new Error('That choice cannot be recorded.');
  const era = expedition.eras[EGYPT_ID];
  const stage = era.attempt?.stage;
  if (era.status !== 'in-progress' || !Object.hasOwn(EGYPT_STEPS, stage)) throw new Error('That choice cannot be recorded.');
  const trial = createEgyptTrial(era.attempt.seed);
  const offered = trial.choices[stage].find(option => stage === 'budget'
    ? option.quay === choice?.quay && option.village === choice?.village && option.reserve === choice?.reserve
    : option === choice);
  if (offered === undefined) throw new Error('That choice was not offered.');

  const correct = offered === trial.solution[stage];
  const step = EGYPT_STEPS[stage];
  const next = structuredClone(expedition);
  const nextEra = next.eras[EGYPT_ID];
  nextEra.lastFailure = correct ? null : step.failure;
  if (correct) {
    nextEra.attempt.stage = step.next;
    if (step.next === 'evaluated') nextEra.attempt.outcome = 'passed';
  }
  return { expedition: next, correct };
}

export function egyptHint(trial, stage, tier) {
  const hints = Object.hasOwn(EGYPT_CONTENT.hints, stage) ? EGYPT_CONTENT.hints[stage] : EGYPT_CONTENT.hints.forecast;
  if (tier !== 'reveal') return tier === 'hint' ? hints.hint : hints.nudge;
  if (stage === 'investigate') return hints.reveal;
  const { forecast, share, budget } = trial.solution;
  if (stage === 'budget') return 'Send ' + budget.quay + ' sacks to the quay, ' + budget.village + ' to the village, and ' + budget.reserve + ' sacks to the reserve.';
  if (stage === 'share') return 'One fifth of ' + forecast + ' is ' + share + ' sacks for the granaries.';
  return 'The record for ' + trial.currentMark + ' cubits shows ' + forecast + ' sacks.';
}

export function createAthensTrial(seed = 0) {
  if (!Number.isFinite(seed)) throw new Error('An Athens seed must be finite.');
  const normalized = normalizeSeed(seed);
  const preset = ATHENS_CONTENT.trial.cases[normalized % ATHENS_CONTENT.trial.cases.length];
  const { tribute, minFleet, minWorks, minFestival, gap, ships } = preset;
  const allocation = { fleet: minFleet, works: minWorks, festival: minFestival };
  const sponsors = [
    { id: 'philokles', name: 'Philokles', pledge: gap + 10, servedLastSeason: true },
    { id: 'diodoros', name: 'Diodoros', pledge: gap, servedLastSeason: false },
    { id: 'lysias', name: 'Lysias', pledge: gap - 5, servedLastSeason: false }
  ];
  const unitCost = (allocation.fleet + gap) / ships;
  return {
    ...preset, sponsors,
    solution: { allocation, sponsorship: 'diodoros', unitCost },
    choices: {
      allocation: rotateChoices([
        { fleet: minFleet + 10, works: minWorks - 10, festival: minFestival },
        allocation,
        { fleet: minFleet, works: minWorks, festival: minFestival + 10 }
      ], normalized),
      sponsorship: rotateChoices(sponsors.map(sponsor => sponsor.id), Math.floor(normalized / 3)),
      unitCost: rotateChoices([unitCost - 2, unitCost, unitCost + 2], normalized)
    }
  };
}

export function beginAthensTrial(expedition) {
  if (!isValidExpedition(expedition)) throw new Error('That trial cannot begin.');
  const era = expedition.eras[ATHENS_ID];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'investigate' || era.clues.length !== ATHENS_CONTENT.clues.length) {
    throw new Error('The Athens evidence is not ready.');
  }
  const next = structuredClone(expedition);
  next.eras[ATHENS_ID].attempt.stage = 'allocation';
  return next;
}

export function submitAthensChoice(expedition, choice) {
  if (!isValidExpedition(expedition)) throw new Error('That choice cannot be recorded.');
  const era = expedition.eras[ATHENS_ID];
  const stage = era.attempt?.stage;
  if (era.status !== 'in-progress' || !Object.hasOwn(ATHENS_STEPS, stage)) throw new Error('That choice cannot be recorded.');
  const trial = createAthensTrial(era.attempt.seed);
  const offered = trial.choices[stage].find(option => stage === 'allocation'
    ? option.fleet === choice?.fleet && option.works === choice?.works && option.festival === choice?.festival
    : option === choice);
  if (offered === undefined) throw new Error('That choice was not offered.');
  const correct = offered === trial.solution[stage];
  const step = ATHENS_STEPS[stage];
  const next = structuredClone(expedition);
  const nextEra = next.eras[ATHENS_ID];
  nextEra.lastFailure = correct ? null : step.failure;
  if (correct || stage === 'unitCost') {
    nextEra.attempt.stage = step.next;
    if (step.next === 'evaluated') {
      nextEra.attempt.outcome = 'passed';
      nextEra.attempt.failureCategory = correct ? null : step.failure;
    }
  }
  return { expedition: next, correct };
}

export function athensHint(trial, stage, tier) {
  const hints = Object.hasOwn(ATHENS_CONTENT.hints, stage) ? ATHENS_CONTENT.hints[stage] : ATHENS_CONTENT.hints.allocation;
  if (tier !== 'reveal') return tier === 'hint' ? hints.hint : hints.nudge;
  if (stage === 'investigate') return hints.reveal;
  const { allocation, sponsorship, unitCost } = trial.solution;
  if (stage === 'sponsorship') {
    const sponsor = trial.sponsors.find(item => item.id === sponsorship);
    return 'Assign ' + sponsor.name + ': ' + sponsor.pledge + ' minae covers the gap, and he did not serve last season.';
  }
  if (stage === 'unitCost') return '(' + allocation.fleet + ' + ' + trial.gap + ') ÷ ' + trial.ships + ' = ' + unitCost + ' minae per readied trireme.';
  return 'Allocate ' + allocation.fleet + ' minae to the fleet, ' + allocation.works + ' to the works, and ' + allocation.festival + ' to the festival: exactly ' + trial.tribute + ' minae.';
}

export function actOneCompletions(expedition) {
  return [BABYLON_ID, EGYPT_ID, ATHENS_ID].filter(id => expedition.inventions.includes(ERAS[id].invention)).length;
}

function creditFor(outcome, correctAnswers) {
  const answers = correctAnswers.filter(answer => answer === true).length;
  return Math.min(4, (outcome === 'passed' ? 1 : 0) + answers);
}

function masteryForCredit(eraId, credit) {
  if (eraId === ROME_ID) return { understand: 0, practice: credit >= 2 ? 1 : 0, value: 0, optimize: credit };
  if (eraId === EGYPT_ID) return { understand: 0, practice: 0, value: credit, optimize: 0 };
  if (eraId === ATHENS_ID) return { understand: 0, practice: credit >= 2 ? 1 : 0, value: credit, optimize: 0 };
  return { understand: credit, practice: credit >= 2 ? 1 : 0, value: 0, optimize: 0 };
}

function addMasteryDelta(expedition, eraId, previousCredit, credit) {
  const oldContribution = masteryForCredit(eraId, previousCredit);
  const newContribution = masteryForCredit(eraId, credit);
  for (const key of DOMAIN_KEYS) {
    expedition.mastery[key] = Math.max(0, expedition.mastery[key] - oldContribution[key] + newContribution[key]);
  }
}

export function applyDebriefAnswers(expedition, eraId, outcome, answers) {
  if (!isValidExpedition(expedition) || !Object.hasOwn(ERAS, eraId) || !['passed', 'withdrawn'].includes(outcome)) throw new Error('Invalid debrief outcome.');
  if (!Array.isArray(answers) || answers.length !== ERAS[eraId].debrief.length || Array.from(answers).some(answer => typeof answer !== 'boolean')) {
    throw new Error('Finish every debrief question before recording it.');
  }
  const next = structuredClone(expedition);
  const era = next.eras[eraId];
  if (!era.attempt || era.attempt.stage !== 'evaluated' || era.attempt.outcome !== outcome) throw new Error('The trial outcome has not been recorded.');
  const missedUnitCost = eraId === ATHENS_ID && era.attempt.failureCategory === 'unit-cost-mismatch';
  const credit = Math.max(era.bestCredit, Math.max(0, creditFor(outcome, answers) - (missedUnitCost ? 1 : 0)));
  addMasteryDelta(next, eraId, era.bestCredit, credit);
  if ([EGYPT_ID, ATHENS_ID, ROME_ID].includes(eraId)) era.lastSeed = era.attempt.seed;
  era.bestCredit = credit;
  era.lastFailure = era.attempt.failureCategory;
  era.attempt = null;
  era.status = outcome === 'passed' || [ATHENS_ID, ROME_ID].includes(eraId) && next.inventions.includes(ERAS[eraId].invention) ? 'complete' : 'withdrawn';
  const invention = ERAS[eraId].invention;
  if (outcome === 'passed' && !next.inventions.includes(invention)) next.inventions.push(invention);
  return next;
}

export function withdrawFromTrial(expedition, eraId, failureCategory = 'incomplete-plan') {
  if (!isValidExpedition(expedition) || !Object.hasOwn(ERAS, eraId) || !isFailureCategory(eraId, failureCategory)) throw new Error('That trial cannot be withdrawn.');
  const next = structuredClone(expedition);
  const era = next.eras[eraId];
  if (era.status !== 'in-progress' || era.attempt.stage === 'evaluated') throw new Error('That trial cannot be withdrawn.');
  era.status = 'withdrawn';
  era.attempt = { ...era.attempt, stage: 'evaluated', outcome: 'withdrawn', failureCategory };
  era.lastFailure = failureCategory;
  const credit = Math.max(1, era.bestCredit);
  addMasteryDelta(next, eraId, era.bestCredit, credit);
  era.bestCredit = credit;
  return next;
}

export function deriveRank(mastery) {
  const total = DOMAIN_KEYS.reduce((sum, key) => sum + (Number.isInteger(mastery?.[key]) ? mastery[key] : 0), 0);
  return rankFor.find(rank => total >= rank.minimum);
}

export function babylonFailureExplanation(category) {
  return Object.hasOwn(BABYLON_CONTENT.failure, category) ? BABYLON_CONTENT.failure[category] : BABYLON_CONTENT.failure['incomplete-plan'];
}

export function canEnterRome(expedition) {
  return actOneCompletions(expedition) >= 2;
}

export function createRomeTrial(seed = 0) {
  if (!Number.isFinite(seed)) throw new Error('A Rome seed must be finite.');
  const normalized = normalizeSeed(seed);
  const preset = ROME_CONTENT.trial.cases[normalized % ROME_CONTENT.trial.cases.length];
  const guaranteeAnnualNet = preset.guarantee - preset.oversightCost;
  const guaranteeNet = guaranteeAnnualNet * 5;
  const directAnnualNet = preset.receipts.map(value => value - preset.directCost);
  const directNet = directAnnualNet.reduce((sum, value) => sum + value, 0);
  const contract = Math.min(...directAnnualNet) >= preset.floor && directNet > guaranteeNet ? 'direct' : 'guarantee';
  const rows = [
    { id: 'oil', docket: 'O-17', cargo: 'oil amphorae', quantity: 12 + normalized % 3, rate: 2 },
    { id: 'wool', docket: 'W-08', cargo: 'wool bales', quantity: 8 + normalized % 3, rate: 3 },
    { id: 'grain', docket: 'G-21', cargo: 'grain sacks', quantity: 10 + normalized % 3, rate: 1 }
  ].map((row, index) => ({
    ...row,
    claim: row.quantity * row.rate * (index === preset.disputed ? 2 : 1),
    annotation: index === preset.disputed && preset.duplicate
      ? 'Claim entries: ' + row.docket + ' · ' + row.quantity * row.rate + '; ' + row.docket + ' · ' + row.quantity * row.rate + ' sesterces.'
      : 'Claim entry: ' + row.docket + ' · ' + row.quantity + ' units at ' + row.rate * (index === preset.disputed ? 2 : 1) + ' sesterces per unit.'
  }));
  const disputed = rows[preset.disputed];
  const correction = disputed.quantity * disputed.rate;
  return {
    ...preset, guaranteeAnnualNet, guaranteeNet, directAnnualNet, directNet, rows,
    refund: disputed.claim - correction,
    solution: { contract, audit: disputed.id, correction },
    choices: {
      contract: rotateChoices(['guarantee', 'direct'], normalized),
      audit: rotateChoices(rows.map(row => row.id), Math.floor(normalized / 2)),
      correction: rotateChoices([correction, disputed.claim, correction + disputed.rate], normalized)
    }
  };
}

export function beginRomeTrial(expedition) {
  if (!isValidExpedition(expedition)) throw new Error('That trial cannot begin.');
  const era = expedition.eras[ROME_ID];
  if (era.status !== 'in-progress' || era.attempt.stage !== 'investigate' || era.clues.length !== ROME_CONTENT.clues.length) throw new Error('The Rome evidence is not ready.');
  const next = structuredClone(expedition);
  next.eras[ROME_ID].attempt.stage = 'contract';
  return next;
}

export function submitRomeChoice(expedition, choice) {
  if (!isValidExpedition(expedition)) throw new Error('That choice cannot be recorded.');
  const era = expedition.eras[ROME_ID];
  const stage = era.attempt?.stage;
  if (era.status !== 'in-progress' || !Object.hasOwn(ROME_STEPS, stage)) throw new Error('That choice cannot be recorded.');
  const trial = createRomeTrial(era.attempt.seed);
  if (!trial.choices[stage].includes(choice)) throw new Error('That choice was not offered.');
  const correct = choice === trial.solution[stage];
  const next = structuredClone(expedition);
  const nextEra = next.eras[ROME_ID];
  nextEra.lastFailure = correct ? null : ROME_STEPS[stage].failure;
  if (correct) {
    nextEra.attempt.stage = ROME_STEPS[stage].next;
    if (nextEra.attempt.stage === 'evaluated') nextEra.attempt.outcome = 'passed';
  }
  return { expedition: next, correct };
}

export function romeHint(trial, stage, tier) {
  const hints = Object.hasOwn(ROME_CONTENT.hints, stage) ? ROME_CONTENT.hints[stage] : ROME_CONTENT.hints.contract;
  if (tier !== 'reveal') return tier === 'hint' ? hints.hint : hints.nudge;
  if (stage === 'investigate') return hints.reveal;
  const row = trial.rows.find(item => item.id === trial.solution.audit);
  if (stage === 'audit') return 'Audit docket ' + row.docket + ': ' + row.quantity + ' × ' + row.rate + ' = ' + trial.solution.correction + ' sesterces, but the claim is ' + row.claim + '.';
  if (stage === 'correction') return 'Post ' + row.quantity + ' × ' + row.rate + ' = ' + trial.solution.correction + ' sesterces. Return the excess ' + trial.refund + ' sesterces.';
  return 'Choose ' + (trial.solution.contract === 'direct' ? 'direct collection' : 'the five-year guarantee') + '. Direct annual net estimates: ' + trial.directAnnualNet.join(', ') + '; floor: ' + trial.floor + '. Five-year net: guarantee ' + trial.guaranteeNet + ', direct ' + trial.directNet + ' sesterces.';
}
