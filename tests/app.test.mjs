import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStarterCode, simulateStep } from '../src/engine.js';
test('dc-motor-pid-tuner-lab converges toward target and emits board sketch', () => {
  const res = simulateStep({ x: 0, y: 0 }, 145, 85, 24);
  assert.ok(res.errorAfter < res.distBefore);
  assert.ok(buildStarterCode().includes('Arduino Mega + Encoder'));
});
