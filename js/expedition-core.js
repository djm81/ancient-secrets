import { BABYLON_CONTENT, BABYLON_ID, EGYPT_CONTENT, EGYPT_ID, ERAS, FINOPS_DOMAINS } from './era-content.js?rev=v19';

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
const STAGES_BY_ERA = {
  [BABYLON_ID]: AUDIT_STAGES,
  [EGYPT_ID]: ['investigate', ...Object.keys(EGYPT_STEPS), 'evaluated']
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
  return attempt.outcome === 'passed' ? attempt.failureCategory === null : isFailureCategory(eraId, attempt.failureCategory);
}

export function createInitialExpedition() {
  return {
    eras: {
      [BABYLON_ID]: freshEra('available'),
      [EGYPT_ID]: { ...freshEra('available'), lastSeed: null }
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
      && (id !== EGYPT_ID || (
        (era.lastSeed === null || isSeed(era.lastSeed) && era.lastSeed < TRIAL_SEEDS)
        && (era.attempt === null || era.attempt.seed < TRIAL_SEEDS)
        && new Set(era.clues).size === era.clues.length
        && (era.attempt === null || era.attempt.stage === 'investigate' || era.attempt.outcome === 'withdrawn'
          || era.clues.length === EGYPT_CONTENT.clues.length)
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

export function beginEra(expedition, eraId, seed = 0) {
  if (!isValidExpedition(expedition) || !Object.hasOwn(ERAS, eraId) || !Number.isFinite(seed)) throw new Error('That era cannot begin.');
  const next = structuredClone(expedition);
  const previous = next.eras[eraId];
  if (previous.status === 'in-progress' || previous.attempt) throw new Error('That era attempt is already active.');
  let attemptSeed = normalizeSeed(seed);
  if (eraId === EGYPT_ID && previous.status === 'withdrawn' && previous.lastSeed !== null
      && attemptSeed % EGYPT_CONTENT.trial.seasons.length === previous.lastSeed % EGYPT_CONTENT.trial.seasons.length) {
    attemptSeed = (attemptSeed + 1) % TRIAL_SEEDS;
  }
  next.eras[eraId] = {
    ...previous,
    status: 'in-progress',
    clues: previous.status === 'withdrawn' ? previous.clues : [],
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

function creditFor(outcome, correctAnswers) {
  const answers = correctAnswers.filter(answer => answer === true).length;
  return Math.min(4, (outcome === 'passed' ? 1 : 0) + answers);
}

function masteryForCredit(eraId, credit) {
  if (eraId === EGYPT_ID) return { understand: 0, practice: 0, value: credit, optimize: 0 };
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
  if (!Array.isArray(answers) || answers.length !== ERAS[eraId].debrief.length || answers.some(answer => typeof answer !== 'boolean')) {
    throw new Error('Finish every debrief question before recording it.');
  }
  const next = structuredClone(expedition);
  const era = next.eras[eraId];
  if (!era.attempt || era.attempt.stage !== 'evaluated' || era.attempt.outcome !== outcome) throw new Error('The trial outcome has not been recorded.');
  const credit = Math.max(era.bestCredit, creditFor(outcome, answers));
  addMasteryDelta(next, eraId, era.bestCredit, credit);
  if (eraId === EGYPT_ID) era.lastSeed = era.attempt.seed;
  era.bestCredit = credit;
  era.lastFailure = outcome === 'passed' ? null : era.attempt.failureCategory;
  era.attempt = null;
  era.status = outcome === 'passed' ? 'complete' : 'withdrawn';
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
