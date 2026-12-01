import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'
import { financialTimeline } from '../utils/calculations'
import { formatMoney, monthKey, parseLocalDate, prettyDate } from '../utils/format'
import { normalizeCategory } from '../utils/categories'

export default function History() {
  const { state,t,language,today } = useFinance()
  const months = useMemo(()=>financialTimeline(state).filter(month=>month.month<monthKey(today)).reverse(),[state,today])
  const text=(es,en)=>language==='es'?es:en
  const money=value=>formatMoney(value,state.settings.currency,language==='es'?'es-EC':'en-US')
  const monthName=month=>parseLocalDate(`${month}-01`).toLocaleDateString(language==='es'?'es-EC':'en-US',{month:'long',year:'numeric'})
  return <div className="page history-page"><header className="page-header"><div><span className="eyebrow">{text('Meses anteriores','Previous months')}</span><h1>{t.nav.history}</h1><p>{text('Revisa tus totales mensuales y despliega los movimientos de cada mes.','Review monthly totals and expand each month’s transactions.')}</p></div></header>
    {months.length?months.map(month=><section className="panel history-month" key={month.month}>
      <div className="section-head"><h2 className="month-title">{monthName(month.month)}</h2></div>
      <dl className="history-totals">{[[text('Ingresos totales','Total income'),month.incomeReceived],[text('Costos totales','Total expenses'),month.totalExpenses],[text('Ahorros del mes','Monthly savings'),month.savings],[text('Inversiones del mes','Monthly investments'),month.investments]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{money(value)}</dd></div>)}</dl>
      <details className="history-movements"><summary>{text('Ver movimientos','View transactions')} ({month.movements.length})</summary><div className="transaction-list">{month.movements.length?month.movements.map(row=><div className="transaction-row" key={row.id}><div className={`transaction-badge ${row.type}`}>{row.type==='income'?'+':'−'}</div><div className="transaction-copy"><strong>{row.concept}</strong><span>{t.form[row.type]} · {normalizeCategory(row.category)} · {prettyDate(row.date,language)}</span></div><strong className={row.type==='income'?'positive-text':''}>{row.type==='income'?'+':'−'}{money(row.amount)}</strong></div>):<p className="empty">{t.dashboard.noTransactions}</p>}</div></details>
    </section>):<section className="panel"><p className="empty">{text('Todavía no hay meses anteriores registrados.','No previous months recorded yet.')}</p></section>}
  </div>
}
