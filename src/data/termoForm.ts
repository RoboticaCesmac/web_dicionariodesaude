export type TipoTermo = 'cientifico' | 'popular'

/**
 * Monta os nomes de um termo a partir do formulário.
 * Os dois campos são sempre salvos; o tipo só define qual é obrigatório.
 * Retorna null quando o campo obrigatório do tipo está vazio.
 */
export function montarTermo(
  form: { cientifico: string; populares: string },
  tipo: TipoTermo,
): { cientifico: string; populares: string[]; tipo: TipoTermo } | null {
  const cientifico = (form.cientifico ?? '').trim()
  const populares = (form.populares ?? '').split(',').map(s => s.trim()).filter(Boolean)

  if (tipo === 'cientifico' && !cientifico) return null
  if (tipo === 'popular' && populares.length === 0) return null

  return { cientifico, populares, tipo }
}
