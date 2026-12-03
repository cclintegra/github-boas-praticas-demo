/**
 * Aplica um desconto percentual a um valor.
 * @param {number} valor valor original
 * @param {number} percentual desconto, de 0 a 100
 * @returns {number} valor com desconto
 */
export function aplicarDesconto(valor, percentual) {
  return valor - (valor * percentual) / 100;
}
