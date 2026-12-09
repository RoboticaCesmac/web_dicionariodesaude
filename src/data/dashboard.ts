type TermoResumo = { area?: string; categoria?: string; status?: string; criadoEm?: string; atualizadoEm?: string }

const AREAS = ['Medicina', 'Odontologia'] as const

/** Data AAAA-MM-DD de `dias` antes de `hoje` (AAAA-MM-DD). */
function diasAntes(hoje: string, dias: number): string {
  const d = new Date(hoje + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() - dias)
  return d.toISOString().slice(0, 10)
}

function hojeLocal(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Números do Dashboard calculados a partir dos termos e categorias reais. */
export function resumoDashboard(termos: TermoResumo[], categorias: { nome: string }[], hoje: string = hojeLocal()) {
  const total = termos.length
  const limite = diasAntes(hoje, 30)
  const recente = (data?: string) => !!data && data >= limite && data <= hoje

  const verificados = termos.filter(t => t.status === 'Verificado').length

  const porCategoria = new Map<string, number>()
  for (const t of termos) if (t.categoria) porCategoria.set(t.categoria, (porCategoria.get(t.categoria) ?? 0) + 1)

  return {
    total,
    taxaVerificacao: total ? Math.round((verificados / total) * 100) : 0,
    novos30d: termos.filter(t => recente(t.criadoEm)).length,
    editados30d: termos.filter(t => recente(t.atualizadoEm)).length,
    categoriasAtivas: categorias.filter(c => (porCategoria.get(c.nome) ?? 0) > 0).length,
    porArea: AREAS.map(area => {
      const qtd = termos.filter(t => t.area === area).length
      return { area, qtd, pct: total ? Math.round((qtd / total) * 100) : 0 }
    }),
    topCategorias: [...porCategoria.entries()]
      .map(([nome, qtd]) => ({ nome, qtd }))
      .sort((a, b) => b.qtd - a.qtd || a.nome.localeCompare(b.nome))
      .slice(0, 6),
  }
}
