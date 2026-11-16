import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeCategory, categoryNames, expenseCategoryTotals, compareTransactions } from '../src/utils/categories.js'
import { monthData } from '../src/utils/calculations.js'

process.env.TZ = 'America/Guayaquil'
test('category names use sentence case and collapse repeated spaces', () => {
  assert.equal(normalizeCategory('  GASTOS   HORMIGA  '), 'Gastos hormiga')
  assert.equal(normalizeCategory('devoluciones'), 'Devoluciones')
  assert.equal(normalizeCategory('ÁRBOL DE AHORRO'), 'Árbol de ahorro')
  assert.equal(normalizeCategory('inversio\u0301n'), normalizeCategory('INVERSIÓN'))
  assert.equal(normalizeCategory(null), '')
})
test('suggestions reuse existing category names by type across historical movements and series', () => {
  const rows = [
    { type: 'expense', category: 'GASTOS HORMIGA', date: '2025-01-01' },
    { type: 'expense', category: ' gastos hormiga ' },
    { type: 'expense', category: 'Comida' },
    { type: 'income', category: 'Devoluciones' },
    { type: 'expense', category: '' },
  ]
  assert.deepEqual(categoryNames(rows, 'expense'), ['Comida','Gastos hormiga'])
  assert.deepEqual(categoryNames(rows, 'income'), ['Devoluciones'])
  assert.deepEqual(categoryNames([{ type: 'expense', category: 'Nueva categoría' }], 'expense'), ['Nueva categoría'])
})
test('category totals merge case variants, separate future commitments and exclude skipped/non-expenses', () => {
  const groups = expenseCategoryTotals([
    { type: 'expense', category: 'Gastos Hormiga', amount: 3, date: '2026-11-10' },
    { type: 'expense', category: ' gastos hormiga ', amount: .1, date: '2026-11-12' },
    { type: 'expense', category: 'GASTOS HORMIGA', amount: .2, date: '2026-11-12' },
    { type: 'expense', category: 'gastos hormiga', amount: 4, date: '2026-11-28' },
    { type: 'expense', category: 'Gastos hormiga', amount: 9, date: '2026-11-12', skipped: true },
    { type: 'income', category: 'Gastos hormiga', amount: 100, date: '2026-11-12' },
  ], '2026-11-15')
  assert.deepEqual(groups, [{ category: 'Gastos hormiga', actual: 3.3, scheduled: 4, total: 7.3 }])
})
test('sorting by category keeps individual rows and orders each category by date', () => {
  const rows = [
    { id: '1', category: 'gastos hormiga', date: '2026-11-12' },
    { id: '2', category: 'Comida', date: '2026-11-15' },
    { id: '3', category: 'GASTOS HORMIGA', date: '2026-11-10' },
  ]
  assert.deepEqual([...rows].sort((a,b)=>compareTransactions(a,b,'category')).map(x=>x.id), ['2','3','1'])
  assert.deepEqual([...rows].sort((a,b)=>compareTransactions(a,b,'date-desc')).map(x=>x.id), ['2','1','3'])
  assert.equal(rows.length, 3)
})
test('recap respects monthly boundaries, skips, overrides and materialized occurrences', () => {
  const recurring = [{ id: 'r', type: 'expense', category: 'Comida', concept: 'Lunch', amount: 5, frequency: 'daily', start_date: '2026-11-10', end_date: '2026-11-13', active: true }]
  const data = monthData({ recurring, transactions: [
    { id: 'real', recurring_id: 'r', type: 'expense', category: 'comida', amount: 7, date: '2026-11-10' },
    { type: 'expense', category: 'Comida', amount: 100, date: '2026-10-10' },
  ], exceptions: [
    { recurring_id: 'r', date: '2026-11-11', action: 'skip' },
    { recurring_id: 'r', date: '2026-11-12', action: 'override', override_amount: 2 },
  ], monthDate: new Date(2026,10,12,12), today: new Date(2026,10,12,12) })
  const groups = expenseCategoryTotals(data.allExpenses, '2026-11-12')
  assert.deepEqual(groups, [{ category: 'Comida', actual: 9, scheduled: 5, total: 14 }])
  assert.equal(groups.reduce((sum,x)=>sum+x.total,0), data.totalExpenses)
})
test('edits and deletes are reflected by recomputing categories without stale cached tags', () => {
  const row = { id: 'one', type: 'expense', category: 'Comida', amount: 3, date: '2026-11-10' }
  assert.equal(expenseCategoryTotals([{ ...row, category: 'Gastos hormiga', amount: 4 }], '2026-11-15')[0].category, 'Gastos hormiga')
  assert.deepEqual(expenseCategoryTotals([], '2026-11-15'), [])
})
