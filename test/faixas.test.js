import { test } from 'node:test';
import assert from 'node:assert/strict';
import { descontoProgressivo } from '../src/faixas.js';

test('aplica a faixa conforme o número de disciplinas', () => {
  assert.equal(descontoProgressivo(100, 1), 100);
  assert.equal(descontoProgressivo(100, 3), 90);
  assert.equal(descontoProgressivo(100, 6), 85);
});
