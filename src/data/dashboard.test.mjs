import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resumoDashboard } from './dashboard.ts'

const HOJE = '2026-12-09'
const termos = [
  { area: 'Medicina', categoria: 'Neurologia', status: 'Verificado', criadoEm: '2026-12-01', atualizadoEm: '2026-12-05' },
  { area: 'Medicina', categoria: 'Neurologia', status: 'Pendente', atualizadoEm: '2026-11-20' },
  { area: 'Odontologia', categoria: 'Endodontia', status: 'Verificado', criadoEm: '2026-10-01', atualizadoEm: '2026-10-01' },
  { area: 'Odontologia', categoria: 'Endodontia', status: 'Verificado', atualizadoEm: '2026-09-22' },
]
const categorias = [{ nome: 'Neurologia' }, { nome: 'Endodontia' }, { nome: 'Cardiologia' }]

test('totais e taxa de verificação', () => {
  const r = resumoDashboard(termos, categorias, HOJE)
  assert.equal(r.total, 4)
  assert.equal(r.taxaVerificacao, 75)
})

test('novos usam criadoEm dos últimos 30 dias (termos sem criadoEm não contam)', () => {
  assert.equal(resumoDashboard(termos, categorias, HOJE).novos30d, 1)
})

test('edições usam atualizadoEm dos últimos 30 dias', () => {
  assert.equal(resumoDashboard(termos, categorias, HOJE).editados30d, 2)
})

test('categorias ativas são as que têm termo', () => {
  assert.equal(resumoDashboard(termos, categorias, HOJE).categoriasAtivas, 2)
})

test('distribuição por área em quantidade e porcentagem', () => {
  assert.deepEqual(resumoDashboard(termos, categorias, HOJE).porArea, [
    { area: 'Medicina', qtd: 2, pct: 50 },
    { area: 'Odontologia', qtd: 2, pct: 50 },
  ])
})

test('top categorias por quantidade de termos, no máximo 6, sem as vazias', () => {
  const muitos = [...termos, { area: 'Medicina', categoria: 'Endodontia', atualizadoEm: '2026-01-01' }]
  assert.deepEqual(resumoDashboard(muitos, categorias, HOJE).topCategorias, [
    { nome: 'Endodontia', qtd: 3 },
    { nome: 'Neurologia', qtd: 2 },
  ])
})

test('sem termos não divide por zero', () => {
  const r = resumoDashboard([], categorias, HOJE)
  assert.equal(r.taxaVerificacao, 0)
  assert.deepEqual(r.porArea, [{ area: 'Medicina', qtd: 0, pct: 0 }, { area: 'Odontologia', qtd: 0, pct: 0 }])
})
