import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aplicarDesconto } from '../src/desconto.js';

test('aplica desconto percentual', () => {
  assert.equal(aplicarDesconto(200, 10), 180);
});

test('desconto zero mantém o valor', () => {
  assert.equal(aplicarDesconto(99.9, 0), 99.9);
});
