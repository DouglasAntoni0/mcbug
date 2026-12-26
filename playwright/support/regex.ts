/** Escapa caracteres especiais para montar RegExp a partir de texto literal. */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * RegExp para texto literal tolerante a espaços: `Intl.NumberFormat('pt-BR')`
 * separa "R$" do valor com espaço não separável (U+00A0), coberto por `\s`.
 */
export function looseText(value: string): string {
  return escapeRegExp(value).replace(/\s+/g, '\\s*');
}
