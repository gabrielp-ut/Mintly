import test from 'node:test'
import assert from 'node:assert/strict'
import { financialTimeline, monthData } from '../src/utils/calculations.js'
import { goalFunding, savingsSuggestions, recommendationPercentages, validateGoalAllocations } from '../src/utils/savings.js'
process.env.TZ = 'America/Guayaquil'
const today=new Date(2026,11,1,12)
const row=(id,type,amount,date,extra={})=>({id,type,amount,date,concept:id,category:'Otros',...extra})
const data={today,monthDate:today,recurring:[],exceptions:[],transactions:[
  row('oct-in','income',100,'2026-10-01'),row('oct-out','expense',40,'2026-10-02'),row('oct-save','savings',20,'2026-10-03'),row('oct-invest','investment',10,'2026-10-03'),
  row('nov-in','income',60,'2026-11-01'),row('nov-out','expense',30,'2026-11-02'),row('nov-save','savings',15,'2026-11-03'),row('nov-invest','investment',5,'2026-11-03'),
  row('dec-in','income',50,'2026-12-01'),row('dec-save','savings',5,'2026-12-01'),row('dec-invest','investment',2,'2026-12-01'),row('future-in','income',900,'2026-12-28'),
]}
const goals=[{id:'a',name:'Laptop',target_amount:100,saved_amount:0},{id:'b',name:'Viaje',target_amount:200,saved_amount:0}]

test('history isolates monthly totals while savings and investments accumulate',()=>{
  const history=financialTimeline(data)
  assert.deepEqual(history.map(m=>m.month),['2026-10','2026-11','2026-12'])
  assert.deepEqual(history.map(m=>[m.incomeReceived,m.totalExpenses,m.savings,m.investments]),[[100,40,20,10],[60,30,15,5],[50,0,5,2]])
  assert.deepEqual(history.map(m=>[m.totalSavings,m.totalInvestments]),[[20,10],[35,15],[40,17]])
  assert.equal(history[2].carryOver,40)
  assert.equal(history[2].available,83)
  assert.equal(history[0].movements.length,4)
  assert.equal(history[1].movements.every(x=>x.date.startsWith('2026-11')),true)
})
test('history includes empty months and resets monthly contributions, not accumulated totals',()=>{
  const months=financialTimeline({...data,transactions:[row('s','savings',10,'2026-09-01')]})
  assert.deepEqual(months.map(m=>m.savings),[10,0,0,0])
  assert.deepEqual(months.map(m=>m.totalSavings),[10,10,10,10])
})
test('history excludes skipped occurrences and deduplicates edited recurring savings',()=>{
  const recurring=[{id:'r',type:'savings',amount:5,concept:'Ahorro',category:'Futuro',frequency:'daily',start_date:'2026-11-27',end_date:'2026-11-30',active:true}]
  const result=financialTimeline({today,monthDate:today,recurring,exceptions:[{recurring_id:'r',date:'2026-11-28',action:'skip'},{recurring_id:'r',date:'2026-11-29',action:'override',override_amount:2}],transactions:[row('saved','savings',7,'2026-11-27',{recurring_id:'r'})]})
  assert.equal(result[0].savings,14)
  assert.equal(result[0].movements.length,3)
  assert.equal(result[1].savings,0)
  assert.equal(result[1].totalSavings,14)
})
test('suggestions use received monthly income, not capital or future income',()=>{
  const current=monthData(data)
  assert.deepEqual(savingsSuggestions(current,{savings_percentage:20,investment_percentage:10}),{savingTarget:10,investmentTarget:5,savingRemaining:5,investmentRemaining:3})
  assert.deepEqual(savingsSuggestions({...current,incomeReceived:0},{savings_percentage:20,investment_percentage:10}),{savingTarget:0,investmentTarget:0,savingRemaining:0,investmentRemaining:0})
})
test('suggestions round cents and never show a negative remaining contribution',()=>{
  assert.deepEqual(savingsSuggestions({incomeReceived:10.05,savings:100,investments:0},{savings_percentage:10,investment_percentage:0}),{savingTarget:1.01,investmentTarget:0,savingRemaining:0,investmentRemaining:0})
})
test('two configurable percentages allow a partial target and preserve database total compatibility',()=>{
  assert.deepEqual(recommendationPercentages({savings_percentage:'20',investment_percentage:'15'}),{savings_percentage:20,investment_percentage:15,usable_percentage:65})
  assert.deepEqual(recommendationPercentages({savings_percentage:0,investment_percentage:0}),{savings_percentage:0,investment_percentage:0,usable_percentage:100})
  for(const [savings_percentage,investment_percentage] of [[60,50],[-1,0],[1.5,2],[NaN,0]]) assert.throws(()=>recommendationPercentages({savings_percentage,investment_percentage}))
})
test('users explicitly distribute a shared pool and can release or move funds',()=>{
  const allocated=validateGoalAllocations(goals,40,[{id:'a',amount:25},{id:'b',amount:10}])
  const funding=goalFunding(allocated,40)
  assert.deepEqual(funding.goals.map(g=>g.allocated_amount),[25,10])
  assert.equal(funding.assigned,35)
  assert.equal(funding.unassigned,5)
  const moved=validateGoalAllocations(allocated,40,[{id:'a',amount:5},{id:'b',amount:35}])
  assert.deepEqual(goalFunding(moved,40).goals.map(g=>g.allocated_amount),[5,35])
  assert.equal(goalFunding(goals,40).assigned,0)
})
test('allocation rejects overspending, invalid targets, stale goals and invalid amounts',()=>{
  for(const amounts of [
    [{id:'a',amount:30},{id:'b',amount:20}],
    [{id:'a',amount:101},{id:'b',amount:0}],
    [{id:'a',amount:-1},{id:'b',amount:0}],
    [{id:'a',amount:.001},{id:'b',amount:0}],
    [{id:'a',amount:''},{id:'b',amount:0}],
    [{id:'a',amount:NaN},{id:'b',amount:0}],
    [{id:'a',amount:0}],
    [{id:'a',amount:0},{id:'a',amount:0}],
    [{id:'a',amount:0},{id:'other',amount:0}],
  ]) assert.throws(()=>validateGoalAllocations(goals,40,amounts))
})
test('legacy balances and downward corrections cannot create fictitious savings',()=>{
  const old=[{...goals[0],saved_amount:60},{...goals[1],saved_amount:40}]
  const funded=goalFunding(old,25)
  assert.deepEqual(funded.goals.map(g=>g.allocated_amount),[15,10])
  assert.equal(funded.adjusted,true)
  assert.equal(funded.assigned,25)
  assert.equal(funded.unassigned,0)
  assert.equal(goalFunding(old,0).assigned,0)
  assert.equal(goalFunding([{...goals[0],saved_amount:500}],500).goals[0].allocated_amount,100)
})
test('proportional adjustment preserves every cent and is stable across goal ordering',()=>{
  const thirds=['a','b','c'].map(id=>({id,target_amount:1,saved_amount:1}))
  const first=goalFunding(thirds,.02)
  const second=goalFunding([...thirds].reverse(),.02)
  const amounts=funding=>Object.fromEntries(funding.goals.map(g=>[g.id,g.allocated_amount]))
  assert.deepEqual(amounts(first),{a:.01,b:.01,c:0})
  assert.deepEqual(amounts(first),amounts(second))
})
test('assigning goal funds does not create transactions or deduct available money again',()=>{
  const before=monthData(data)
  const allocated=validateGoalAllocations(goals,before.totalSavings,[{id:'a',amount:20},{id:'b',amount:20}])
  const after=monthData({...data,goals:allocated})
  assert.equal(after.available,before.available)
  assert.equal(after.totalSavings,before.totalSavings)
  assert.equal(after.real.length,before.real.length)
})
