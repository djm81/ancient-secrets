import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, createRun, createSave } from '../js/game-core.js';
import { exportChronicle, importChronicle } from '../js/save-recovery.js';

const validSave = createSave(createInitialState(), createRun(() => 0));

test('OGS-004: a valid save exports and imports through the normal schema validator', () => {
  const downloaded = exportChronicle(validSave);
  assert.equal(downloaded.name, 'maestros-secret-chronicle.json');
  assert.deepEqual(importChronicle(downloaded.text), validSave);
});

test('OGS-004: malformed and future imports are rejected without yielding replacement state', () => {
  assert.equal(importChronicle('{not json}'), null);
  assert.equal(importChronicle(JSON.stringify({ ...validSave, version: 99 })), null);
});

test('chronicle import preserves canonical mastery and curiosities while dropping unknown fields', () => {
  const valid = createSave(createInitialState(), createRun(() => 0.4));
  const fixture = structuredClone(valid);
  fixture.state.secrets = { ...fixture.state.secrets, unknown: true };
  fixture.expedition.mastery = { ...fixture.expedition.mastery, unknown: 'out-of-schema value' };
  const imported = importChronicle(JSON.stringify(fixture));
  assert.deepEqual(imported?.state.secrets, valid.state.secrets);
  assert.deepEqual(imported?.expedition.mastery, valid.expedition.mastery);
});
