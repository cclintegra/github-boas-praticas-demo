import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resumoCsv } from '../src/relatorio.js';

test('gera o CSV com cabeçalho', () => {
  const csv = resumoCsv([{ aluno: 'Ana', valor: 180, desconto: 10 }]);
  assert.equal(csv, 'aluno;valor;desconto\nAna;180.00;10');
});

test('escapa ponto e vírgula e aspas no nome', () => {
  const csv = resumoCsv([{ aluno: 'Silva; "Ana"', valor: 90, desconto: 10 }]);
  assert.equal(csv, 'aluno;valor;desconto\n"Silva; ""Ana""";90.00;10');
});
