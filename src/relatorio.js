/** Coloca o campo entre aspas se ele tiver ; aspas ou quebra de linha. */
function campo(valor) {
  const texto = String(valor);
  return /[;"\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto;
}

/**
 * Gera o resumo de descontos em CSV (separador ;).
 * @param {{ aluno: string, valor: number, desconto: number }[]} linhas
 * @returns {string}
 */
export function resumoCsv(linhas) {
  const cabecalho = 'aluno;valor;desconto';
  const corpo = linhas.map((l) => [campo(l.aluno), l.valor.toFixed(2), l.desconto].join(';'));
  return [cabecalho, ...corpo].join('\n');
}
