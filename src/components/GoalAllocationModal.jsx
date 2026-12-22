import { useEffect, useRef, useState } from 'react'
import Modal from './Modal'
import { useFinance } from '../context/FinanceContext'
import { parseAmount } from '../utils/money'
import { cents } from '../utils/savings'
import { formatMoney } from '../utils/format'

export default function GoalAllocationModal({ open, onClose, funding, totalSavings }) {
  const { language, state, allocateGoals } = useFinance()
  const expectedGoals = useRef([])
  const [draft, setDraft] = useState({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const text = (es,en) => language === 'es' ? es : en
  const money = value => formatMoney(value,state.settings.currency,language==='es'?'es-EC':'en-US')
  useEffect(() => {
    if (open) {
      expectedGoals.current = state.goals.map(goal=>({id:goal.id,saved_amount:goal.saved_amount,target_amount:goal.target_amount}))
      setDraft(Object.fromEntries(funding.goals.map(goal=>[goal.id,String(goal.allocated_amount)])))
      setError('')
    }
    // Initialize on opening, retaining edits if a realtime refresh arrives while typing.
  }, [open])
  const assigned = Object.values(draft).reduce((sum,value)=>sum+(parseAmount(value)!==null?cents(parseAmount(value)):0),0)
  const remaining = cents(totalSavings) - assigned
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const result = await allocateGoals(Object.entries(draft).map(([id,amount])=>({ id,amount })), expectedGoals.current)
    setBusy(false)
    if (result.error) setError(result.error.message)
    else onClose()
  }
  return <Modal open={open} onClose={()=>{if(!busy)onClose()}} title={text('Repartir ahorros','Allocate savings')}>
    <form className="form-stack" onSubmit={submit}><fieldset className="transaction-fields" disabled={busy}>
      <p className="helper">{text('Indica el saldo total que quieres asignar a cada meta. Para liberar dinero, reduce una asignación. Este reparto no crea otro gasto ni otro ahorro.','Set the total balance assigned to each goal. Lower an allocation to release money. This does not create another expense or savings transaction.')}</p>
      <div className="selected-info"><span>{text('Ahorro acumulado','Accumulated savings')}</span><strong>{money(totalSavings)}</strong></div>
      {state.goals.map(goal=><label key={goal.id}>{goal.name}<input type="text" inputMode="decimal" required value={draft[goal.id] ?? ''} onChange={event=>setDraft(previous=>({ ...previous,[goal.id]:event.target.value }))}/><small>{text('Objetivo','Target')}: {money(goal.target_amount)}</small></label>)}
      <div className="selected-info"><span>{text('Sin asignar después del reparto','Unassigned after allocation')}</span><strong className={remaining<0?'error-message':''}>{money(remaining/100)}</strong></div>
      {remaining<0&&<p role="alert" className="error-message">{text('El reparto supera tu ahorro acumulado.','Allocation exceeds accumulated savings.')}</p>}
      {error&&<p role="alert" className="error-message">{error}</p>}
      <div className="modal-actions"><button type="button" className="button ghost" onClick={onClose}>{text('Cancelar','Cancel')}</button><button className="button primary" disabled={busy||remaining<0}>{text('Guardar reparto','Save allocation')}</button></div>
    </fieldset></form>
  </Modal>
}
