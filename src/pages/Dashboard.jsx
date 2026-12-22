import { normalizeCategory } from '../utils/categories'
import { Link } from 'react-router-dom'
import ExpenseChart from '../components/ExpenseChart'
import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { formatMoney, prettyDate } from '../utils/format'
import PieChart from '../components/PieChart'
import TransactionModal from '../components/TransactionModal'
import Icon from '../components/Icon'

export default function Dashboard() {
  const { state, t, language, today, monthlyData, selectedMonth } = useFinance()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const data = monthlyData
  const money=(v)=>formatMoney(v,state.settings.currency,language==='es'?'es-EC':'en-US')
  const recent = [...data.real].sort((a,b)=>b.date.localeCompare(a.date))
  const items=[
    {label:t.dashboard.spent,value:data.totalExpenses,color:'#2C8F72'},
    {label:t.dashboard.savings,value:data.savings,color:'#7ED5B4'},
    {label:t.dashboard.investments,value:data.investments,color:'#B7EBDD'},
    {label:t.dashboard.availableLegend,value:Math.max(0,data.available),color:'#E7F8F2'},
  ]
  return <div className="page dashboard-page">
    <header className="page-header"><div><span className="eyebrow">{t.dashboard.monthSummary} · {selectedMonth}</span><h1>{t.dashboard.greeting}</h1></div><button className="button primary desktop-add" onClick={()=>{setEditing(null);setOpen(true)}}><Icon name="plus"/>{t.dashboard.add}</button></header>
    <section className="hero-balance"><span>{t.dashboard.available}</span><strong>{money(data.available)}</strong><small>{data.available < 0 ? (language==='es'?'Revisa los compromisos del mes':'Review your monthly commitments') : (language==='es'?'Después de gastos comprometidos, ahorro e inversión':'After committed expenses, savings and investments')}</small><small>{language==='es'?'Capital inicial de meses anteriores':'Opening balance from prior months'}: {money(data.carryOver)}</small><details className="balance-breakdown"><summary>{language==='es'?'Cómo se calcula este disponible presupuestario':'How this budget availability is calculated'}</summary><dl>{[[language==='es'?'Capital anterior':'Opening capital',data.carryOver],[t.dashboard.income,data.incomeReceived],[t.dashboard.expenses,-data.totalExpenses],[t.dashboard.savings,-data.savings],[t.dashboard.investments,-data.investments]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{money(value)}</dd></div>)}</dl><p>{language==='es'?'Incluye':'Includes'} {money(data.scheduledExpense)} {language==='es'?'en gastos pendientes. No es un saldo bancario.':'in upcoming expenses. This is not a bank balance.'}</p><Link to="/expenses">{language==='es'?'Revisar compromisos':'Review commitments'}</Link></details></section>
    <section className="stats-grid">
      <article className="stat-card"><div className="stat-icon positive"><Icon name="arrowDown"/></div><div><span>{t.dashboard.income}</span><strong>{money(data.incomeReceived)}</strong></div></article>
      <article className="stat-card"><div className="stat-icon"><Icon name="arrowUp"/></div><div><span>{t.dashboard.expenses}</span><strong>{money(data.totalExpenses)}</strong></div></article>
      {data.upcomingIncome && <article className="stat-card compact"><div><span>{t.dashboard.nextIncome}</span><strong>{money(data.upcomingIncome.amount)}</strong><small>{prettyDate(data.upcomingIncome.date, language)}</small><button className="link-button" onClick={()=>{setEditing(data.upcomingIncome);setOpen(true)}}>{language==='es'?'Editar programado':'Edit scheduled'}</button></div></article>}
    </section>
    <div className="dashboard-grid">
      <section className="panel"><h2>{language==='es'?'Gastos por categoría':'Expenses by category'}</h2><p className="helper">{language==='es'?'Incluye realizados y programados pendientes del mes. Selecciona una categoría para ver sus movimientos.':'Includes completed and upcoming expenses this month. Select a category to see its transactions.'}</p><ExpenseChart expenses={data.allExpenses} today={today} currency={state.settings.currency} language={language}/><details><summary>{language==='es'?'Ver distribución general del presupuesto':'View overall budget allocation'}</summary><div className="section-head"><div><span className="eyebrow">{language==='es'?'Resumen':'Overview'}</span><h2>{t.dashboard.distribution}</h2></div></div><PieChart items={items} currency={state.settings.currency} language={language} deficit={Math.max(0,-data.available)}/></details></section>
      <section className="panel recent-panel"><div className="section-head"><div><span className="eyebrow">{language==='es'?'Actividad':'Activity'}</span><h2>{language==='es'?'Transacciones':'Transactions'}</h2></div></div>
        <div className="transaction-list">{recent.length?recent.map((x)=><button type="button" className="transaction-row transaction-edit-row" key={x.id} onClick={()=>{setEditing(x);setOpen(true)}} aria-label={`${language==='es'?'Editar o eliminar':'Edit or delete'} ${x.concept}`}><div className={`transaction-badge ${x.type}`}>{x.type==='income'?'+':'−'}</div><div className="transaction-copy"><strong>{x.concept}</strong><span>{normalizeCategory(x.category)} · {prettyDate(x.date,language)}</span></div><strong className={x.type==='income'?'positive-text':''}>{x.type==='income'?'+':'−'}{money(x.amount)}</strong></button>):<p className="empty">{t.dashboard.noTransactions}</p>}</div>
      </section>
    </div>
    <button className="fab" onClick={()=>{setEditing(null);setOpen(true)}} aria-label={t.dashboard.add}><Icon name="plus" size={26}/></button>
    <TransactionModal open={open} transaction={editing} onClose={()=>{setOpen(false);setEditing(null)}}/>
  </div>
}
