import { test } from 'node:test'
import assert from 'node:assert/strict'
import { montarTermo } from './termoForm.ts'

test('científico com populares', () => {
  assert.deepEqual(
    montarTermo({ cientifico: ' Cefaleia ', populares: 'dor de cabeça, enxaqueca' }, 'cientifico'),
    { cientifico: 'Cefaleia', populares: ['dor de cabeça', 'enxaqueca'], tipo: 'cientifico' },
  )
})

test('edição de termo popular preserva científico', () => {
  assert.deepEqual(
    montarTermo({ cientifico: 'Herpes zóster', populares: 'Cobreiro' }, 'popular'),
    { cientifico: 'Herpes zóster', populares: ['Cobreiro'], tipo: 'popular' },
  )
})

test('limpa populares', () => {
  assert.deepEqual(
    montarTermo({ cientifico: 'Cefaleia', populares: ' dor de cabeça , ,enxaqueca ' }, 'cientifico')?.populares,
    ['dor de cabeça', 'enxaqueca'],
  )
})

test('popular sem científico', () => {
  assert.deepEqual(
    montarTermo({ cientifico: '', populares: 'Cobreiro' }, 'popular'),
    { cientifico: '', populares: ['Cobreiro'], tipo: 'popular' },
  )
})

test('obrigatório vazio', () => {
  assert.equal(montarTermo({ cientifico: '  ', populares: 'x' }, 'cientifico'), null)
  assert.equal(montarTermo({ cientifico: 'X', populares: ' , ' }, 'popular'), null)
})
