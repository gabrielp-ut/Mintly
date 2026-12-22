import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useFinance } from '../context/FinanceContext'
import { financialTimeline } from '../utils/calculations'
import { goalFunding, savingsSuggestions } from '../utils/savings'
import { formatMoney, parseLocalDate, prettyDate } from '../utils/format'
import GoalModal from '../components/GoalModal'
import GoalAllocationModal from '../components/GoalAllocationModal'
import Icon from '../components/Icon'

export default function Savings() {
  const { state,t,language,today,monthlyData,selectedMonth } = useFinance()
  const [open,setOpen] = useState(false)
  const [allocationOpen,setAllocationOpen] = useState(false)
  const timeline = useMemo(()=>financialTimeline(state),[state,today])
  const data = timeline.at(-1)
  const funding = useMemo(()=>goalFunding(state.goals,data.totalSavings),[state.goals,data.totalSavings])
  const suggestions = savingsSuggestions(monthlyData,state.settings)
  const text = (es,en) => language==='es'?es:en
  const money = value => formatMoney(value,state.settings.currency,language==='es'?'es-EC':'en-US')
  const monthName = month => parseLocalDate(`${month}-01`).toLocaleDateString(language==='es'?'es-EC':'en-US',{month:'long',year:'numeric'})
  return <div className="page">
    <header className="page-header"><div><span className="eyebrow">{text('Tu progreso','Your progress')}</span><h1>{t.savings.title}</h1></div><button className="button primary desktop-add" onClick={()=>setOpen(true)}><Icon name="plus"/>{t.savings.addGoal}</button></header>
    <section className="future-grid">
      <article className="future-card mint"><span>{text('Ahorro acumulado','Accumulated savings')}</span><strong>{money(data.totalSavings)}</strong><small>{`${text('Ahorrado en','Saved in')} ${selectedMonth}`}: {money(monthlyData.savings)}</small></article>
      <article className="future-card"><span>{text('Inversión acumulada','Accumulated investments')}</span><strong>{money(data.totalInvestments)}</strong><small>{`${text('Invertido en','Invested in')} ${selectedMonth}`}: {money(monthlyData.investments)}</small></article>
    </section>
    <section className="panel savings-suggestions"><div className="section-head"><h2>{`${text('Sugerencias para','Suggestions for')} ${selectedMonth}`}</h2><Link className="link-button" to="/settings">{text('Configurar','Configure')}</Link></div>
      <p className="helper">{text('Basadas en tus ingresos recibidos del mes seleccionado. Son objetivos; registra los movimientos para aportar dinero.','Based on income received in the selected month. These are targets; record transactions to contribute money.')}</p>
      <div className="future-grid suggestion-grid"><article><span>{text('Ahorrar','Save')} · {state.settings.savings_percentage}%</span><strong>{money(suggestions.savingTarget)}</strong><small>{text('Falta para el objetivo mensual','Remaining to monthly target')}: {money(suggestions.savingRemaining)}</small></article><article><span>{text('Invertir','Invest')} · {state.settings.investment_percentage}%</span><strong>{money(suggestions.investmentTarget)}</strong><small>{text('Falta para el objetivo mensual','Remaining to monthly target')}: {money(suggestions.investmentRemaining)}</small></article></div>
    </section>
    <section className="panel savings-goals-panel"><div className="section-head"><h2>{t.savings.goals}</h2><div className="goal-actions"><button className="button subtle" onClick={()=>setOpen(true)}>+ {t.savings.addGoal}</button>{state.goals.length>0&&<button className="button primary" onClick={()=>setAllocationOpen(true)}>{text('Repartir ahorros','Allocate savings')}</button>}</div></div>
      <p className="helper">{text('Elige cuánto de tu ahorro acumulado va a cada meta. El mismo dinero se cuenta una sola vez.','Choose how much accumulated savings goes to each goal. The same money is counted only once.')}</p>
      <div className="goal-pool"><span>{text('Asignado a metas','Assigned to goals')}: <strong>{money(funding.assigned)}</strong></span><span>{text('Sin asignar','Unassigned')}: <strong>{money(funding.unassigned)}</strong></span></div>
      {funding.adjusted&&<p role="status" className="helper">{text('Las asignaciones anteriores superaban el ahorro real. Se han ajustado proporcionalmente al saldo acumulado; puedes revisar el reparto.','Previous allocations exceeded actual savings. They have been adjusted proportionally to the accumulated balance; you can review the allocation.')}</p>}
      <div className="goals-grid">{funding.goals.length?funding.goals.map(goal=>{
        const progress=Math.min(100,goal.allocated_amount/Number(goal.target_amount)*100||0)
        const remaining=Math.max(0,Number(goal.target_amount)-goal.allocated_amount)
        return <article className="goal-card" key={goal.id}><div className="goal-top"><div><h3>{goal.name}</h3><span>{money(goal.allocated_amount)} {t.savings.savedOf} {money(goal.target_amount)}</span><span>{money(remaining)} {t.savings.remaining}</span></div><strong>{new Intl.NumberFormat(language==='es'?'es-EC':'en-US',{maximumFractionDigits:1}).format(goal.allocated_amount/Number(goal.target_amount)*100||0)}%</strong></div><div className="progress" role="progressbar" aria-label={goal.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-valuetext={`${money(goal.allocated_amount)} / ${money(goal.target_amount)}`}><span style={{width:`${progress}%`}}/></div><div className="goal-bottom"><span>{money(remaining)} {t.savings.remaining}{goal.target_date&&<> · {prettyDate(goal.target_date,language)}</>}</span><button className="link-button" onClick={()=>setAllocationOpen(true)}>{text('Asignar ahorro','Allocate savings')}</button></div></article>
      }):<p className="empty">{t.savings.noGoals}</p>}</div>
    </section>
    <section className="panel savings-months-panel"><div className="section-head"><h2>{text('Aportaciones por mes','Monthly contributions')}</h2><Link className="link-button" to="/history">{text('Ver historial','View history')}</Link></div><div className="monthly-table-wrap"><table className="monthly-table"><thead><tr><th>{text('Mes','Month')}</th><th>{text('Ahorrado','Saved')}</th><th>{text('Invertido','Invested')}</th></tr></thead><tbody>{[...timeline].reverse().map(month=><tr key={month.month}><th scope="row">{monthName(month.month)}</th><td>{money(month.savings)}</td><td>{money(month.investments)}</td></tr>)}</tbody></table></div></section>
    <button className="fab" onClick={()=>setOpen(true)} aria-label={t.savings.addGoal}><Icon name="plus" size={26}/></button>
    <GoalModal open={open} onClose={()=>setOpen(false)}/>
    <GoalAllocationModal open={allocationOpen} onClose={()=>setAllocationOpen(false)} funding={funding} totalSavings={data.totalSavings}/>
  </div>
}
