export type TipoTermo = 'cientifico' | 'popular' | 'misto'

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

  if (!cientifico && populares.length === 0) return null

  const tipo: TipoTermo = cientifico && populares.length ? 'misto' : cientifico ? 'cientifico' : 'popular'
  return { cientifico, populares, tipo }
}
