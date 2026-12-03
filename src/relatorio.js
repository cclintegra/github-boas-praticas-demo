/**
 * Gera o resumo de descontos em CSV (separador ;).
 * @param {{ aluno: string, valor: number, desconto: number }[]} linhas
 * @returns {string}
 */
export function resumoCsv(linhas) {
  const cabecalho = 'aluno;valor;desconto';
  const corpo = linhas.map((l) => `${l.aluno};${l.valor.toFixed(2)};${l.desconto}`);
  return [cabecalho, ...corpo].join('\n');
}
