import { Link } from 'react-router-dom'
import { expenseCategoryTotals } from '../utils/categories'
import { formatMoney } from '../utils/format'
const colors=['#064e3b','#20775e','#458c60','#689346','#5c7a8f','#8c7160','#80749b']
export default function ExpenseChart({ expenses,today,currency,language }) {
  const groups=expenseCategoryTotals(expenses,today)
  const total=groups.reduce((sum,row)=>sum+Math.round(row.total*100),0)/100
  const money=value=>formatMoney(value,currency,language==='es'?'es-EC':'en-US')
  if(total===0)return <p className="empty">{language==='es'?'No hay gastos comprometidos en este mes.':'No committed expenses this month.'}</p>
  let cursor=0
  const parts=groups.map((row,index)=>{
    const start=cursor
    cursor+=row.total/total*360
    return `${colors[index%colors.length]} ${start}deg ${cursor}deg`
  })
  return <div className="expense-chart"><div className="pie" aria-hidden="true" style={{background:`conic-gradient(${parts.join(',')})`}}><div className="pie-hole"><strong>{money(total)}</strong></div></div>
    <ul className="expense-chart-legend">{groups.map((row,index)=><li key={row.category}><Link to={`/expenses?category=${encodeURIComponent(row.category)}`}><span className="dot" style={{background:colors[index%colors.length]}} aria-hidden="true"/><span>{row.category}</span><strong>{money(row.total)}</strong><span>{new Intl.NumberFormat(language==='es'?'es-EC':'en-US',{style:'percent',maximumFractionDigits:1}).format(row.total/total)}</span></Link></li>)}</ul>
  </div>
}
