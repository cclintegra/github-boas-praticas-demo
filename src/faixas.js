import { aplicarDesconto } from './desconto.js';

/** Faixas de desconto progressivo por número de disciplinas. */
const FAIXAS = [
  { minimo: 5, percentual: 15 },
  { minimo: 3, percentual: 10 },
  { minimo: 0, percentual: 0 },
];

/**
 * Aplica o desconto progressivo conforme o número de disciplinas.
 * @param {number} valor
 * @param {number} disciplinas
 */
export function descontoProgressivo(valor, disciplinas) {
  const faixa = FAIXAS.find((f) => disciplinas >= f.minimo);
  return aplicarDesconto(valor, faixa.percentual);
}

// TODO desconto bolsista
