import { useSearchParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { compareTransactions, expenseCategoryTotals, normalizeCategory } from '../utils/categories'
import { formatMoney, prettyDate } from '../utils/format'
import TransactionModal from '../components/TransactionModal'
import Icon from '../components/Icon'

export default function Expenses() {
  const { state, t, language, today, monthlyData } = useFinance()
  const [params,setParams]=useSearchParams()
  const categoryFilter=params.get('category') || ''
  const [showDeleted,setShowDeleted]=useState(false);
  const [order,setOrder]=useState('date');
  const [editing,setEditing]=useState(null);
  const [open,setOpen]=useState(false); const [query,setQuery]=useState(''); const [showRecurring,setShowRecurring]=useState(false)
  const data=monthlyData; const money=(v)=>formatMoney(v,state.settings.currency,language==='es'?'es-EC':'en-US')

  const rows=[
    ...data.real.filter(x=>showRecurring ? Boolean(x.recurring_id) : x.type==='expense').map(x=>({...x, scheduled:false})),
    ...data.occurrences.filter(x=>showRecurring || x.type==='expense').filter(v=>!data.real.some(r=>r.recurring_id===v.recurring_id&&r.date===v.date)),
  ].filter(x=>!categoryFilter || normalizeCategory(x.category)===categoryFilter).filter(x=>showDeleted || !x.skipped).filter(x=>(x.concept+' '+x.category).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>compareTransactions(a,b,order,language))
  const categoryTotals=useMemo(()=>expenseCategoryTotals(data.allExpenses,today),[data,today])
  return <div className="page">
    <header className="page-header"><div><span className="eyebrow">{language==='es'?'Salidas de dinero':'Money out'}</span><h1>{t.expenses.title}</h1><p>{t.expenses.subtitle}</p></div><button className="button primary desktop-add" onClick={()=>{setEditing(null);setOpen(true)}}><Icon name="plus"/>{t.expenses.add}</button></header>
    <section className="expense-summary"><article><span>{t.expenses.total}</span><strong>{money(data.totalExpenses)}</strong></article><article><span>{t.expenses.actual}</span><strong>{money(data.actualExpense)}</strong></article><article><span>{t.expenses.scheduled}</span><strong>{money(data.scheduledExpense)}</strong></article></section>
    <section className="panel">{categoryFilter&&<div className="category-filter"><span>{t.form.category}: {categoryFilter}</span><button className="link-button" onClick={()=>setParams({})}>{language==='es'?'Quitar filtro':'Clear filter'}</button></div>}<div className="toolbar"><label className="expense-sort">{language==='es'?'Ordenar por':'Sort by'}<select value={order} onChange={e=>setOrder(e.target.value)}><option value="date">{language==='es'?'Fecha: más antiguos':'Date: oldest first'}</option><option value="date-desc">{language==='es'?'Fecha: más recientes':'Date: newest first'}</option><option value="category">{language==='es'?'Categoría: A–Z':'Category: A–Z'}</option></select></label><label><input type="checkbox" checked={showRecurring} onChange={e=>setShowRecurring(e.target.checked)}/>{language==='es'?'Ver todas las recurrencias':'Show all recurring transactions'}</label><label><input type="checkbox" checked={showDeleted} onChange={e=>setShowDeleted(e.target.checked)}/>{language==='es'?'Mostrar días omitidos':'Show skipped dates'}</label><div className="search-box"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.expenses.search}/></div></div>
      <div className="expense-table"><div className="table-head"><span>{language==='es'?'Movimiento':'Transaction'}</span><span>{language==='es'?'Estado':'Status'}</span><span>{language==='es'?'Monto':'Amount'}</span></div>
      {rows.length?rows.map(x=><button className="expense-row" key={x.id} onClick={()=>{setEditing(x);setOpen(true)}}><div><strong>{x.concept}</strong><span>{showRecurring?t.form[x.type]+' · ':''}{normalizeCategory(x.category)} · {prettyDate(x.date,language)}</span></div><span className={`pill ${x.date > today?'pending':'done'}`}>{x.skipped ? (language==='es'?'Omitido':'Skipped') : x.date > today ? t.dashboard.planned : t.dashboard.completed}</span><strong>{x.type==='income'?'+':'−'}{money(x.amount)}</strong></button>):<p className="empty">{t.expenses.noResults}</p>}</div>
    </section>
    <details className="panel expense-category-recap">
      <summary>{language==='es'?'Resumen por categoría del mes':'Monthly category summary'}</summary>
      <p className="helper">{language==='es'?'Incluye todos los gastos del mes, independientemente de la búsqueda. Los programados se muestran por separado.':'Includes all monthly expenses, independently of search. Scheduled expenses are shown separately.'}</p>
      {categoryTotals.length ? <dl className="category-totals">{categoryTotals.map(group=><div className="category-total-row" key={group.category}><dt>{group.category}</dt><dd><strong>{money(group.actual)}</strong><span>{language==='es'?'Gastado':'Spent'}</span>{group.scheduled>0&&<small>{language==='es'?'Programado':'Scheduled'}: {money(group.scheduled)} · {language==='es'?'Total':'Total'}: {money(group.total)}</small>}</dd></div>)}</dl> : <p className="empty">{t.expenses.noResults}</p>}
    </details>
    <button className="fab" onClick={()=>{setEditing(null);setOpen(true)}}><Icon name="plus" size={26}/></button>
    <TransactionModal open={open} transaction={editing} onClose={()=>{setOpen(false);setEditing(null)}}/>

  </div>
}
