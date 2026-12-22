import test from 'node:test'
import assert from 'node:assert/strict'
import { monthData } from '../src/utils/calculations.js'
import { generateOccurrences } from '../src/utils/recurrence.js'
import { expenseCategoryTotals } from '../src/utils/categories.js'
process.env.TZ='America/Guayaquil'
const income={id:'income',type:'income',amount:60,date:'2027-02-01',concept:'Ingreso',category:'Ingresos'}
const rule={id:'lunch',type:'expense',amount:2.75,category:'Alimentación',concept:'Almuerzo',frequency:'weekly',days_of_week:[1,2,3,4],start_date:'2027-02-01',end_date:'2027-02-28',active:true}
const base={transactions:[income],recurring:[rule],exceptions:[],monthDate:new Date(2027,1,1,12),today:'2027-02-01'}
const skipped={recurring_id:'lunch',date:'2027-02-08',action:'skip'}
for(const [name,changes,expected] of [
 ['serie completa',{},16],
 ['omitir 8',{exceptions:[skipped]},18.75],
 ['cambiar solo 8',{exceptions:[{...skipped,action:'override',override_amount:3.5}]},15.25],
 ['omitir y añadir transporte',{exceptions:[skipped],transactions:[income,{id:'bus',type:'expense',category:'Transporte',amount:2,date:'2027-02-01'}]},16.75],
 ['restaurar',{},16],
 ['almuerzo materializado',{transactions:[income,{id:'real',recurring_id:'lunch',type:'expense',category:'Alimentación',amount:2.75,date:'2027-02-01'}]},16],
 ['ingreso futuro',{transactions:[{...income,date:'2027-02-05'}],today:'2027-02-04'},-44],
 ['ingreso en su fecha',{transactions:[{...income,date:'2027-02-05'}],today:'2027-02-05'},16],
 ['aportes efectivos',{transactions:[income,{id:'saving',type:'savings',amount:6,date:'2027-02-01'},{id:'investment',type:'investment',amount:18,date:'2027-02-01'}]},-8],
])test(`aceptación febrero: ${name}`,()=>assert.equal(monthData({...base,...changes}).available,expected))
test('el calendario genera 16 fechas, sin duplicar al vencer compromisos',()=>{
 assert.equal(generateOccurrences(rule,base.monthDate).length,16)
 const data=monthData({...base,today:'2027-02-04'})
 assert.equal(data.actualExpense,11);assert.equal(data.scheduledExpense,33);assert.equal(data.available,16)
})
test('leyenda de gastos concuerda con movimientos y denominador comprometido',()=>{
 const data=monthData({...base,exceptions:[skipped],transactions:[income,{id:'bus',type:'expense',category:'Transporte',amount:2,date:'2027-02-01'}]})
 const groups=expenseCategoryTotals(data.allExpenses,'2027-02-01')
 assert.equal(groups.find(x=>x.category==='Alimentación').total,41.25)
 assert.equal(groups.find(x=>x.category==='Transporte').total,2)
 assert.equal(Number((41.25/43.25*100).toFixed(1)),95.4)
 assert.equal(Number((2/43.25*100).toFixed(1)),4.6)
})
test('marzo conserva el arrastre aprobado por el propietario aunque la guía histórica diga cero',()=>{
 const data=monthData({...base,today:'2027-03-01',monthDate:new Date(2027,2,1,12)})
 assert.equal(data.monthlyNet,0);assert.equal(data.carryOver,16);assert.equal(data.available,16)
})
