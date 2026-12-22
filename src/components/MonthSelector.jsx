import { useFinance } from '../context/FinanceContext'
export default function MonthSelector() {
  const { selectedMonth,setSelectedMonth,language,today } = useFinance()
  return <div className="month-selector"><label>{language==='es'?'Mes seleccionado':'Selected month'}<input type="month" value={selectedMonth} min="1900-01" max="2100-12" onChange={event=>{if(/^\d{4}-\d{2}$/.test(event.target.value))setSelectedMonth(event.target.value)}}/></label>{selectedMonth>today.slice(0,7)&&<span role="status">{language==='es'?'Proyección: los ingresos futuros todavía no cuentan como recibidos.':'Projection: future income is not yet received.'}</span>}</div>
}
