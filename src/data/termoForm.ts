export type TipoTermo = 'cientifico' | 'popular' | 'misto'

/** Tipo calculado pelos nomes: os dois → misto; só científico → cientifico; só popular → popular. */
export function tipoDoTermo(t: { cientifico?: string; populares?: string[] }): TipoTermo | null {
  const temCientifico = !!(t.cientifico ?? '').trim()
  const temPopular = (t.populares ?? []).some(p => !!(p ?? '').trim())
  if (temCientifico && temPopular) return 'misto'
  if (temCientifico) return 'cientifico'
  if (temPopular) return 'popular'
  return null
}

/**
 * Monta os nomes de um termo a partir do formulário.
 * Basta um dos dois nomes; o tipo é calculado a partir do que foi preenchido.
 * Retorna null quando nenhum nome foi preenchido.
 */
export function montarTermo(
  form: { cientifico: string; populares: string },
): { cientifico: string; populares: string[]; tipo: TipoTermo } | null {
  const cientifico = (form.cientifico ?? '').trim()
  const populares = (form.populares ?? '').split(',').map(s => s.trim()).filter(Boolean)
  const tipo = tipoDoTermo({ cientifico, populares })
  return tipo ? { cientifico, populares, tipo } : null
}
