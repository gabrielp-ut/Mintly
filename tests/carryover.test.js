import test from 'node:test'
import assert from 'node:assert/strict'
import { monthData } from '../src/utils/calculations.js'
process.env.TZ = 'America/Guayaquil'
const december = new Date(2026,11,1,12)
const calc = changes => monthData({ transactions: [], recurring: [], exceptions: [], monthDate: december, today: december, ...changes })
const row = (id, type, amount, date, extra = {}) => ({ id, type, amount, date, category: 'Otros', concept: id, ...extra })

test('November surplus becomes December opening capital, without new income', () => {
  const result = calc({ transactions: [row('income','income',60,'2026-11-01'),row('expense','expense',44,'2026-11-30')] })
  assert.equal(result.carryOver,16)
  assert.equal(result.incomeReceived,0)
  assert.equal(result.available,16)
  assert.equal(result.real.length,0)
})
test('capital accumulates across empty months and a year boundary exactly once', () => {
  const transactions = [row('income','income',60,'2026-10-01'),row('expense','expense',44,'2026-11-30')]
  assert.equal(calc({transactions}).available,16)
  const january = new Date(2027,0,1,12)
  assert.equal(calc({transactions,monthDate:january,today:january}).carryOver,16)
  const february = new Date(2027,1,1,12)
  assert.equal(calc({transactions,monthDate:february,today:february}).available,16)
})
test('current income, committed future expenses and allocations combine with opening capital', () => {
  const data = calc({transactions:[row('prior','income',16,'2026-11-30'),row('current','income',10,'2026-12-01'),row('expense','expense',3,'2026-12-20'),row('saving','savings',2,'2026-12-01'),row('investment','investment',1,'2026-12-01'),row('future','income',100,'2026-12-20')]})
  assert.equal(data.carryOver,16)
  assert.equal(data.incomeReceived,10)
  assert.equal(data.monthlyNet,4)
  assert.equal(data.available,20)
})
test('past savings and investments do not return to available capital', () => {
  const data = calc({transactions:[row('prior','income',100,'2026-11-01'),row('expense','expense',40,'2026-11-02'),row('saving','savings',30,'2026-11-03'),row('investment','investment',14,'2026-11-04')]})
  assert.equal(data.carryOver,16)
  assert.equal(data.savings,0)
  assert.equal(data.investments,0)
})
test('past recurring skips, edits and materialized occurrences close correctly', () => {
  const recurring = [{id:'r',type:'expense',amount:5,category:'Comida',concept:'Almuerzo',frequency:'daily',start_date:'2026-11-27',end_date:'2026-11-30',active:true}]
  const transactions = [row('income','income',30,'2026-11-01'),row('materialized','expense',7,'2026-11-27',{recurring_id:'r'})]
  const exceptions = [{recurring_id:'r',date:'2026-11-28',action:'skip'},{recurring_id:'r',date:'2026-11-29',action:'override',override_amount:2}]
  assert.equal(calc({recurring,transactions,exceptions}).carryOver,16)
})
test('historical income recurrence counts on its dates, while future income waits', () => {
  const recurring = [{id:'r',type:'income',amount:16,category:'Pago',concept:'Pago',frequency:'monthly',start_date:'2026-11-28',active:true}]
  const data = calc({recurring})
  assert.equal(data.carryOver,16)
  assert.equal(data.incomeReceived,0)
  assert.equal(data.available,16)
  assert.equal(data.upcomingIncome.date,'2026-12-28')
})
test('a negative closing balance remains a deficit instead of creating free money', () => {
  const data = calc({transactions:[row('income','income',10,'2026-11-01'),row('expense','expense',20,'2026-11-30'),row('current','income',16,'2026-12-01')]})
  assert.equal(data.carryOver,-10)
  assert.equal(data.available,6)
})
test('historical corrections recalculate capital and repeated reads never duplicate it', () => {
  const income = row('income','income',30,'2026-11-01')
  const expense = row('expense','expense',14,'2026-11-30')
  const transactions = [income,expense]
  assert.equal(calc({transactions}).carryOver,16)
  assert.equal(calc({transactions}).carryOver,16)
  assert.equal(calc({transactions:[income,{...expense,amount:10}]}).carryOver,20)
  assert.equal(calc({transactions:[income]}).carryOver,30)
  assert.equal(transactions.length,2)
})
test('carry is exact in cents and starts at zero when there is no history', () => {
  assert.equal(calc({}).carryOver,0)
  assert.equal(calc({transactions:[row('income','income',.3,'2026-11-01'),row('expense','expense',.1,'2026-11-30')]}).carryOver,.2)
})
