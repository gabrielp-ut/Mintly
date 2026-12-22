import { useEffect, useId, useMemo, useRef, useState } from 'react'
import Modal from './Modal'
import { categoryNames, normalizeCategory } from '../utils/categories'
import { parseAmount } from '../utils/money'
import { generateOccurrences } from '../utils/recurrence'
import { formatMoney, isoDate, parseLocalDate }  from '../utils/format'
import { useFinance } from '../context/FinanceContext'

const newForm = () => ({ type: 'expense', amount: '', category: '', concept: '', date: isoDate(), recurring: false, frequency: 'weekly', days: [1,2,3,4], start: isoDate(), end: '' })

const weekDays = [
  { id: 1, es: 'L', en: 'M' }, { id: 2, es: 'M', en: 'T' }, { id: 3, es: 'X', en: 'W' },
  { id: 4, es: 'J', en: 'T' }, { id: 5, es: 'V', en: 'F' }, { id: 6, es: 'S', en: 'S' }, { id: 0, es: 'D', en: 'S' },
]

export default function TransactionModal({ open, onClose, transaction = null }) {
  const { state, t, language, selectedMonth, addTransaction, addRecurring, updateTransaction, deleteTransaction, addException, removeException } = useFinance()
  const requestId = useRef(null)
  const submitting = useRef(false)
  const isOccurrence = transaction?.source === 'recurring'
  const categoryListId = useId()
  const [form, setForm] = useState(newForm)
  const categories = useMemo(() => categoryNames([...state.transactions, ...state.recurring], form.type), [state.transactions, state.recurring, form.type])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const text = (es, en) => language === 'es' ? es : en
  useEffect(() => {
    if (!open) return
    setForm(transaction ? { ...newForm(), type: transaction.type, amount: String(transaction.amount), concept: transaction.concept, category: transaction.category, date: transaction.date } : newForm())
    setError('')
    requestId.current = crypto.randomUUID()
    submitting.current = false
    setConfirmDelete(false)
  }, [open, transaction])
  const conceptPlaceholder = language === 'es' ? {
    income: 'Qué ingreso', expense: 'En qué estás gastando', savings: 'En qué estás ahorrando', investment: 'En qué estás invirtiendo',
  }[form.type] : {
    income: 'What income', expense: 'What are you spending on', savings: 'What are you saving for', investment: 'What are you investing in',
  }[form.type]
  const categoryPlaceholder = language === 'es' ? {
    income: 'Tipo de ingreso', expense: 'Tipo de gasto', savings: 'Tipo de ahorro', investment: 'Tipo de inversión',
  }[form.type] : {
    income: 'Income type', expense: 'Expense type', savings: 'Savings type', investment: 'Investment type',
  }[form.type]
  async function remove() {
    if (busy || submitting.current) return
    submitting.current = true
    setBusy(true)
    const result = isOccurrence ? await addException({ recurring_id: transaction.recurring_id, date: transaction.date, action: 'skip' }) : await deleteTransaction(transaction)
    setBusy(false)
    submitting.current = false
    if (result.error) setError(result.error.message)
    else onClose()
  }
  async function restore() {
    if (busy || submitting.current) return
    submitting.current = true
    setBusy(true)
    setError('')
    const result = await removeException(transaction.recurring_id, transaction.date)
    setBusy(false)
    submitting.current = false
    if (result.error) setError(result.error.message)
    else onClose()
  }
  const preview = form.recurring && form.start && (!form.end || form.end >= form.start) && parseAmount(form.amount) !== null
    ? generateOccurrences({ id:'preview',type:form.type,amount:parseAmount(form.amount),frequency:form.frequency,days_of_week:form.days,start_date:form.start,end_date:form.end || null }, parseLocalDate(`${selectedMonth}-01`)) : []
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const toggleDay = (id) => update('days', form.days.includes(id) ? form.days.filter((d) => d !== id) : [...form.days, id])

  async function submit(e) {
    e.preventDefault()
    const amount = parseAmount(form.amount)
    if (amount === null || (!transaction && amount === 0)) { setError(text('Introduce un importe válido, como 2,75 o 2.75, con máximo dos decimales.','Enter a valid amount such as 2.75 or 2,75, with at most two decimal places.')); return }
    if (!form.concept.trim()) return
    if (busy || submitting.current) return
    if (form.recurring && (!form.start || (form.end && form.end < form.start) || (form.frequency === 'weekly' && !form.days.length))) {
      setError(language === 'es' ? 'Revisa las fechas y selecciona al menos un día.' : 'Check dates and select at least one weekday.')
      return
    }
    if (!form.recurring && !form.date) return
    submitting.current = true
    setBusy(true)
    setError('')
    const base = { type: form.type, amount, category: normalizeCategory(form.category) || text('Otros','Other'), concept: form.concept.trim() }
    let result
    if (isOccurrence) {
      // Store only this occurrence. monthData replaces its virtual counterpart by recurring_id/date.
      result = await addTransaction({ ...base, date: transaction.date, recurring_id: transaction.recurring_id }, requestId.current)
    } else if (transaction) result = await updateTransaction(transaction.id, { ...base, date: form.date }, transaction)
    else if (form.recurring) {
      result = await addRecurring({ ...base, frequency: form.frequency, days_of_week: form.frequency === 'weekly' ? form.days : [], start_date: form.start, end_date: form.end || null }, requestId.current)
    } else result = await addTransaction({ ...base, date: form.date }, requestId.current)
    setBusy(false)
    submitting.current = false
    if (result.error) setError(result.error.message)
    else onClose()
  }

  return <Modal open={open} onClose={()=>{if(!busy)onClose()}} title={isOccurrence ? text('Editar movimiento programado','Edit scheduled transaction') : transaction ? text('Editar transacción','Edit transaction') : t.form.title}>
    <form className="form-stack" onSubmit={submit}><fieldset className="transaction-fields" disabled={busy}>
      {isOccurrence && <p className="helper">{text('Los cambios se aplican solo a esta fecha. Las demás repeticiones se mantienen.','Changes apply only to this date. Other occurrences stay the same.')}</p>}
      <div className="segmented" role="group" aria-label={t.form.type}>
        {['income','expense','savings','investment'].map((type) => <button type="button" key={type} className={form.type===type?'active':''} onClick={() => update('type', type)}>{t.form[type]}</button>)}
      </div>
      <label>{t.form.amount}<input type="text" inputMode="decimal" aria-invalid={Boolean(error)} aria-describedby={error?`${categoryListId}-error`:undefined} value={form.amount} onChange={(e)=>update('amount',e.target.value)} placeholder="0.00" required /></label>
      <label>{t.form.concept}<input value={form.concept} onChange={(e)=>update('concept',e.target.value)} placeholder={conceptPlaceholder} required /></label>
      <label>{t.form.category}<input list={categoryListId} autoComplete="off" value={form.category} onChange={(e)=>update('category',e.target.value)} onBlur={()=>update('category',normalizeCategory(form.category))} placeholder={categoryPlaceholder} /></label>
      <datalist id={categoryListId}>{categories.map(category=><option key={category} value={category}/>)}</datalist>
      {!form.recurring && <label>{t.form.date}<input type="date" required disabled={Boolean(transaction?.recurring_id)} value={form.date} onChange={(e)=>update('date',e.target.value)} /></label>}
      {!transaction && <label className="switch-row"><span>{t.form.recurring}</span><input type="checkbox" checked={form.recurring} onChange={(e)=>update('recurring',e.target.checked)} /></label>}
      {form.recurring && <div className="recurrence-box">
        <label>{t.form.frequency}<select value={form.frequency} onChange={(e)=>update('frequency',e.target.value)}><option value="daily">{t.form.daily}</option><option value="weekly">{t.form.weekly}</option><option value="monthly">{t.form.monthly}</option></select></label>
        {form.frequency==='weekly' && <div><span className="field-label">{t.form.days}</span><div className="weekday-row">{weekDays.map((d)=><button type="button" key={d.id} className={form.days.includes(d.id)?'selected':''} onClick={()=>toggleDay(d.id)}>{d[language]}</button>)}</div></div>}
        <div className="two-col"><label>{t.form.start}<input type="date" value={form.start} onChange={(e)=>update('start',e.target.value)} /></label><label>{t.form.end}<input type="date" value={form.end} onChange={(e)=>update('end',e.target.value)} /></label></div>
        <p className="helper">{text('Previsión para','Preview for')} {selectedMonth}: {preview.length} {text('fechas','dates')} · {formatMoney(preview.length * (parseAmount(form.amount) || 0),state.settings.currency,language==='es'?'es-EC':'en-US')}</p>
        <p className="helper">{form.type==='income'?t.form.recurrenceNoteIncome:t.form.recurrenceNoteExpense}</p>
      </div>}
      {transaction && <div className="form-stack">{confirmDelete ? <><p>{isOccurrence ? text('¿Omitir el movimiento de esta fecha? Las demás repeticiones se mantienen. Podrás recuperarlo con «Mostrar días omitidos» en Gastos.','Skip this occurrence? Other repetitions remain. You can restore it using “Show skipped dates” in Expenses.') : text('¿Eliminar esta transacción? Esta acción no se puede deshacer.','Delete this transaction? This action cannot be undone.')}</p><button type="button" className="button danger" onClick={remove}>{text('Confirmar eliminación','Confirm deletion')}</button><button type="button" className="button ghost" onClick={()=>setConfirmDelete(false)}>{t.form.cancel}</button></> : <button type="button" className="button danger" onClick={()=>setConfirmDelete(true)}>{isOccurrence ? text('Omitir solo este día','Skip this date only') : text('Eliminar transacción','Delete transaction')}</button>}</div>}
      {isOccurrence && (transaction.skipped || transaction.overridden) && <button type="button" className="button ghost" onClick={restore}>{t.expenses.restore}</button>}
      {error && <p id={`${categoryListId}-error`} role="alert">{error}</p>}<div className="modal-actions"><button type="button" className="button ghost" onClick={onClose}>{t.form.cancel}</button><button className="button primary" disabled={busy}>{t.form.save}</button></div>
    </fieldset></form>
  </Modal>
}
