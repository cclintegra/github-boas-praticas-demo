/**
 * Aplica um desconto percentual a um valor.
 * @param {number} valor valor original
 * @param {number} percentual desconto, de 0 a 100
 * @returns {number} valor com desconto, arredondado em centavos
 */
export function aplicarDesconto(valor, percentual) {
  if (percentual < 0 || percentual > 100) {
    throw new RangeError('O desconto deve ficar entre 0 e 100%');
  }
  return Math.round((valor - (valor * percentual) / 100) * 100) / 100;
}

/**
 * Alunos bolsistas integrais não pagam mensalidade.
 * @param {number} valor
 * @param {boolean} bolsistaIntegral
 */
export function valorComBolsa(valor, bolsistaIntegral) {
  return bolsistaIntegral ? 0 : valor;
}
