import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aplicarDesconto } from '../src/desconto.js';

test('aplica desconto percentual', () => {
  assert.equal(aplicarDesconto(200, 10), 180);
});

test('desconto zero mantém o valor', () => {
  assert.equal(aplicarDesconto(99.9, 0), 99.9);
});

test('arredonda em centavos', () => {
  assert.equal(aplicarDesconto(10, 33), 6.7);
});

test('recusa desconto fora de 0 a 100%', () => {
  assert.throws(() => aplicarDesconto(100, 120), RangeError);
  assert.throws(() => aplicarDesconto(100, -5), RangeError);
});

test('bolsista integral não paga mensalidade', async () => {
  const { valorComBolsa } = await import('../src/desconto.js');
  assert.equal(valorComBolsa(350, true), 0);
  assert.equal(valorComBolsa(350, false), 350);
});
