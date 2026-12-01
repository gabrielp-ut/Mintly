import { useEffect, useState } from 'react'
import Modal from './Modal'
import { useFinance } from '../context/FinanceContext'

const emptyForm = () => ({ name:'',target_amount:'',target_date:'' })
export default function GoalModal({ open,onClose }) {
  const { t,language,addGoal } = useFinance()
  const [form,setForm] = useState(emptyForm)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  useEffect(()=>{if(open){setForm(emptyForm());setError('')}},[open])
  async function submit(event) {
    event.preventDefault()
    if(busy||!form.name.trim()||!Number.isFinite(Number(form.target_amount))||Number(form.target_amount)<=0)return
    setBusy(true)
    const result=await addGoal({...form,name:form.name.trim(),target_amount:Number(form.target_amount),saved_amount:0})
    setBusy(false)
    if(result.error)setError(result.error.message)
    else onClose()
  }
  return <Modal open={open} onClose={()=>{if(!busy)onClose()}} title={t.goal.title}><form className="form-stack" onSubmit={submit}><fieldset className="transaction-fields" disabled={busy}>
    <label>{t.goal.name}<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label>
    <label>{t.goal.target}<input type="number" step="0.01" min="0.01" value={form.target_amount} onChange={e=>setForm({...form,target_amount:e.target.value})} required/></label>
    <label>{t.goal.date}<input type="date" value={form.target_date} onChange={e=>setForm({...form,target_date:e.target.value})}/></label>
    <p className="helper">{language==='es'?'Después de crear la meta, usa «Repartir ahorros» para asignarle dinero de tu ahorro acumulado.':'After creating the goal, use “Allocate savings” to assign money from accumulated savings.'}</p>
    {error&&<p role="alert">{error}</p>}<div className="modal-actions"><button type="button" className="button ghost" onClick={onClose}>{t.form.cancel}</button><button className="button primary" disabled={busy}>{t.goal.save}</button></div>
  </fieldset></form></Modal>
}
