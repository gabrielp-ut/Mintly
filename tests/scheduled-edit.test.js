import test from 'node:test'
import assert from 'node:assert/strict'
import { monthData } from '../src/utils/calculations.js'
import { expenseCategoryTotals } from '../src/utils/categories.js'
process.env.TZ = 'America/Guayaquil'
const today = new Date(2026,10,15,12)
const rule = { id: 'rule', type: 'expense', amount: 5, category: 'Comida', concept: 'Almuerzo', frequency: 'daily', start_date: '2026-11-20', end_date: '2026-11-21', active: true }
const calc = changes => monthData({ transactions: [], recurring: [rule], exceptions: [], monthDate: today, today, ...changes })
test('editing a planned occurrence replaces only that day without duplicating it', () => {
  const transactions = [{ id: 'edited', recurring_id: 'rule', date: '2026-11-20', type: 'expense', amount: 3, category: 'Gastos hormiga', concept: 'Redbull' }]
  const data = calc({ transactions })
  assert.equal(data.totalExpenses, 8)
  assert.equal(data.actualExpense, 0)
  assert.equal(data.scheduledExpense, 8)
  assert.equal(data.virtual.length, 1)
  assert.equal(data.virtual[0].concept, 'Almuerzo')
  assert.equal(data.real[0].concept, 'Redbull')
  assert.equal(expenseCategoryTotals(data.allExpenses,'2026-11-15').find(g=>g.category==='Gastos hormiga').scheduled, 3)
})
test('editing planned recurring income does not receive it before its date', () => {
  const incomeRule = { ...rule, type: 'income' }
  const transactions = [{ id: 'edited', recurring_id: 'rule', date: '2026-11-20', type: 'income', amount: 30, category: 'Pago', concept: 'Pago corregido' }]
  assert.equal(calc({ recurring: [incomeRule], transactions }).incomeReceived, 0)
  assert.equal(calc({ recurring: [incomeRule], transactions, today: new Date(2026,10,20,12) }).incomeReceived, 30)
})
test('edited recurring savings and investments still wait until due', () => {
  for (const type of ['savings','investment']) {
    const transactions = [{ id: 'edited', recurring_id: 'rule', date: '2026-11-20', type, amount: 30, concept: 'Corregido', category: 'Futuro' }]
    const recurring = [{ ...rule, type }]
    assert.equal(calc({ recurring, transactions }).available, 0)
    assert.equal(calc({ recurring, transactions, today: new Date(2026,10,20,12) }).available, -30)
  }
})
test('omitting an edited occurrence skips that date without deleting its series', () => {
  const data = calc({ exceptions: [{ recurring_id: 'rule', date: '2026-11-20', action: 'skip' }] })
  assert.equal(data.totalExpenses, 5)
  assert.equal(data.occurrences.find(x=>x.date==='2026-11-20').skipped, true)
  assert.equal(calc({}).totalExpenses, 10)
})
