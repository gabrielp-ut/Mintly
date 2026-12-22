import test from 'node:test'
import assert from 'node:assert/strict'
import { parseAmount, distributeCents } from '../src/utils/money.js'
import { createOnce, saveAndRefresh, snapshotFilters, requireChanged, transactionSnapshot, ledgerSnapshot } from '../src/utils/persistence.js'
import { goalFunding, validateGoalAllocations, savingsSuggestions } from '../src/utils/savings.js'
import { isoDate } from '../src/utils/format.js'

test('decimal amounts accept comma and dot and reject ambiguous or inexact inputs',()=>{
  for(const value of ['2,75','2.75',' 2.75 '])assert.equal(parseAmount(value),2.75)
  for(const value of ['','-1','1,000','1.000','1,234.56','1.234,56','1e3','Infinity','2.755','.50','2,'])assert.equal(parseAmount(value),null)
  assert.equal(parseAmount('0,00'),0)
})
test('allocation conserves all cents including tiny income and tie cases',()=>{
  assert.deepEqual(distributeCents(1,[50,50,0]),[1,0,0])
  for(let amount=0;amount<1000;amount++)assert.equal(distributeCents(amount,[60,10,30]).reduce((sum,x)=>sum+x,0),amount)
  assert.deepEqual(savingsSuggestions({incomeReceived:.01,savings:0,investments:0},{savings_percentage:50,investment_percentage:50}),{savingTarget:.01,investmentTarget:0,savingRemaining:.01,investmentRemaining:0})
})
test('goals retain real excess funds and allow allocating above target without inventing savings',()=>{
  const goals=[{id:'a',saved_amount:250,target_amount:200}]
  const funded=goalFunding(goals,250)
  assert.equal(funded.goals[0].allocated_amount,250)
  assert.equal(funded.unassigned,0)
  assert.equal(validateGoalAllocations(goals,250,[{id:'a',amount:'250,00'}])[0].saved_amount,250)
  assert.throws(()=>validateGoalAllocations(goals,249,[{id:'a',amount:250}]))
})
test('confirmed write followed by failed refresh remains saved, with one application',async()=>{
  let writes=0,applies=0,warnings=0
  const result=await saveAndRefresh({write:async()=>{writes++;return {error:null}},apply:()=>applies++,refresh:async()=>{throw new Error('offline')},onRefreshError:()=>warnings++})
  assert.deepEqual(result,{error:null,saved:true,refreshPending:true})
  assert.equal(writes,1);assert.equal(applies,1);assert.equal(warnings,1)
})
test('failed writes never apply optimistic state or signal saved',async()=>{
  let applied=false
  await assert.rejects(saveAndRefresh({write:async()=>({error:new Error('offline')}),apply:()=>applied=true,refresh:async()=>({error:null})}))
  assert.equal(applied,false)
})
test('a session switch during a write cannot apply data to the new account',async()=>{
  let applied=false
  const result=await saveAndRefresh({write:async()=>({error:null}),current:()=>false,apply:()=>applied=true})
  assert.ok(result.error);assert.equal(applied,false)
})
function fakeDatabase() {
  const rows=new Map()
  let loseReply=false
  return { rows,loseNextReply:()=>loseReply=true,from:()=>({
    upsert:row=>({select:async()=>{
      const exists=rows.has(row.id)
      if(!exists)rows.set(row.id,{...row})
      if(loseReply){loseReply=false;return {error:new Error('reply lost')}}
      return {error:null,data:exists?[]:[{id:row.id}]}
    }}),
    select:()=>{
      let id,uid
      const query={eq:(key,value)=>{if(key==='id')id=value;if(key==='user_id')uid=value;return query},maybeSingle:async()=>({error:null,data:rows.get(id)?.user_id===uid?rows.get(id):null})}
      return query
    },
  })}
}
test('retry after server insert with lost response creates exactly one row',async()=>{
  const client=fakeDatabase(),row={id:'stable-id',user_id:'owner',amount:3}
  client.loseNextReply()
  assert.ok((await createOnce(client,'transactions',row)).error)
  assert.equal((await createOnce(client,'transactions',row)).error,null)
  assert.equal(client.rows.size,1)
  assert.equal([...client.rows.values()].reduce((sum,x)=>sum+x.amount,0),3)
})
test('changed form after an ambiguous save cannot silently overwrite the first record',async()=>{
  const client=fakeDatabase(),row={id:'same',user_id:'owner',amount:3}
  await createOnce(client,'transactions',row)
  assert.ok((await createOnce(client,'transactions',{...row,amount:9})).error)
  assert.equal(client.rows.get('same').amount,3)
})
test('conflict filters include category and reject missing/deleted results',()=>{
  const filters=[]
  const query={eq:(key,value)=>{filters.push([key,value]);return query},is:(key,value)=>{filters.push([key,value]);return query}}
  const row={date:'2027-02-01',type:'expense',amount:3,concept:'Coffee',category:'Food'}
  snapshotFilters(query,row)
  assert.ok(filters.some(([key])=>key==='category'))
  assert.ok(requireChanged({data:[],error:null}).error)
  assert.equal(requireChanged({data:[{id:'a'}],error:null}).error,null)
})
test('RPC snapshots exclude rendering-only properties and sort ledger rows',()=>{
  const row={id:'a',date:'2027-02-01',type:'expense',amount:3,concept:'Coffee',category:'Food',scheduled:false,source:'recurring'}
  const snapshot=transactionSnapshot(row)
  assert.equal(snapshot.recurring_id,null)
  assert.equal('scheduled' in snapshot,false)
  const state={transactions:[{id:'z'},{id:'a'}],recurring:[],exceptions:[],goals:[]}
  assert.deepEqual(ledgerSnapshot(state).transactions.map(x=>x.id),['a','z'])
  assert.deepEqual(state.transactions.map(x=>x.id),['z','a'])
})
test('calendar today is fixed to Ecuador independently of host time zone',()=>{
  assert.equal(isoDate('2027-03-01T04:59:59Z'),'2027-02-28')
  assert.equal(isoDate('2027-03-01T05:00:00Z'),'2027-03-01')
  assert.equal(isoDate('2027-02-01'),'2027-02-01')
})

test('a goal changed while the distribution form was open is detected before writing',async()=>{
  const {sameGoalBalances}=await import('../src/utils/persistence.js')
  const old=[{id:'a',saved_amount:10,target_amount:100}]
  assert.equal(sameGoalBalances([{id:'a',saved_amount:20,target_amount:100}],old),false)
  assert.equal(sameGoalBalances([],old),false)
  assert.equal(sameGoalBalances([{id:'a',saved_amount:10,target_amount:100}],old),true)
})
