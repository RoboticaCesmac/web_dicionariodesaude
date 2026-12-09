import { test } from 'node:test'
import assert from 'node:assert/strict'
import { montarTermo, tipoDoTermo } from './termoForm.ts'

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

test('tipo do termo calculado pelos nomes', () => {
  assert.equal(tipoDoTermo({ cientifico: 'enxa', populares: ['Dor de cabeca'] }), 'misto')
  assert.equal(tipoDoTermo({ cientifico: 'Cefaleia', populares: [] }), 'cientifico')
  assert.equal(tipoDoTermo({ cientifico: '', populares: ['Cobreiro'] }), 'popular')
  assert.equal(tipoDoTermo({ cientifico: '  ', populares: ['', ' '] }), null)
  assert.equal(tipoDoTermo({}), null)
})
