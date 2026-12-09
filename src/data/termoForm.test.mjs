import { test } from 'node:test'
import assert from 'node:assert/strict'
import { montarTermo } from './termoForm.ts'

test('os dois nomes: tipo misto', () => {
  assert.deepEqual(
    montarTermo({ cientifico: ' Cefaleia ', populares: 'dor de cabeça, enxaqueca' }),
    { cientifico: 'Cefaleia', populares: ['dor de cabeça', 'enxaqueca'], tipo: 'misto' },
  )
})

test('só científico: tipo cientifico', () => {
  assert.deepEqual(
    montarTermo({ cientifico: 'Cefaleia', populares: '' }),
    { cientifico: 'Cefaleia', populares: [], tipo: 'cientifico' },
  )
})

test('só popular: tipo popular', () => {
  assert.deepEqual(
    montarTermo({ cientifico: '', populares: 'Cobreiro' }),
    { cientifico: '', populares: ['Cobreiro'], tipo: 'popular' },
  )
})

test('limpa populares', () => {
  assert.deepEqual(
    montarTermo({ cientifico: 'Cefaleia', populares: ' dor de cabeça , ,enxaqueca ' })?.populares,
    ['dor de cabeça', 'enxaqueca'],
  )
})

test('nenhum nome: null', () => {
  assert.equal(montarTermo({ cientifico: '  ', populares: ' , ' }), null)
})
