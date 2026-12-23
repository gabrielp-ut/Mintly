import MintlyLogo from '../components/MintlyLogo'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/landing.css'

const views = {
  overview: { label: 'Inicio', title: 'Cuánto puedes gastar, con el mes completo en cuenta.', description: 'El disponible descuenta los gastos realizados y los compromisos pendientes. Un ingreso futuro se incorpora cuando llega su fecha.' },
  expenses: { label: 'Gastos', title: 'Cada movimiento tiene un concepto, una fecha y una categoría.', description: 'Puedes corregir un movimiento u omitir una fecha programada sin cambiar el resto de la serie.' },
  goals: { label: 'Ahorros', title: 'Decide cuánto de tus ahorros va a cada meta.', description: 'El ahorro se acumula entre meses. Tú lo repartes entre tus metas y puedes consultar cuánto queda sin asignar.' },
}
const movements = [
  ['4 feb','Almuerzo','Alimentación','Realizado'],
  ['3 feb','Almuerzo','Alimentación','Realizado'],
  ['2 feb','Almuerzo','Alimentación','Realizado'],
  ['1 feb','Almuerzo','Alimentación','Realizado'],
  ['8 feb','Almuerzo','Alimentación','Programado'],
]
const faqs = [
  ['¿Tengo que conectar mi banco?', 'No. Registras tus movimientos manualmente. Mintly organiza tu presupuesto; no accede a tus cuentas bancarias ni mueve tu dinero.'],
  ['¿Puedo usarlo desde el celular?', 'Sí. Puedes registrar movimientos desde el celular y revisar el mes en la computadora. Inicia sesión con la misma cuenta para acceder a tus datos.'],
  ['¿Qué pasa con el dinero que queda a fin de mes?', 'El disponible restante pasa al siguiente mes como capital inicial. Tus ahorros y el dinero apartado para invertir se mantienen separados.'],
]
const money = value => new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(value)

function BudgetExample() {
  return <div className="ml-budget">
    <div className="ml-period"><span>Febrero de 2027</span><span>Ejemplo · USD</span></div>
    <div className="ml-balance"><span>Disponible este mes</span><strong>{money(16)}</strong><p>Incluye {money(33)} en gastos pendientes.</p></div>
    <dl className="ml-ledger"><div><dt>Ingresos recibidos</dt><dd>{money(60)}</dd></div><div><dt>Gastos realizados</dt><dd>−{money(11)}</dd></div><div><dt>Programados pendientes</dt><dd>−{money(33)}</dd></div><div className="ml-ledger-total"><dt>Disponible presupuestario</dt><dd>{money(16)}</dd></div></dl>
    <p className="ml-example-note">16 almuerzos de {money(2.75)}, de lunes a jueves. Consulta al 4 de febrero.</p>
  </div>
}

function Preview({ view }) {
  return <div className="ml-preview-window">
    <div className="ml-window-header"><span>Mintly</span><span>Vista previa · datos de ejemplo</span></div>
    <div className="ml-preview-content">
      {view==='overview'?<><BudgetExample/><div className="ml-preview-aside"><h3>Gastos comprometidos</h3><div className="ml-category-line"><span>Alimentación</span><strong>{money(44)}</strong></div><div className="ml-category-bar" aria-hidden="true"/><p>100 % del gasto comprometido del ejemplo.</p><h3>Lo pendiente ya está previsto.</h3><p>Cuando llega la fecha de un almuerzo, pasa de programado a realizado. El disponible no se descuenta otra vez.</p><Link to="/signup" className="ml-text-link">Organizar mi presupuesto</Link></div></>:
      view==='expenses'?<div className="ml-transactions-preview"><div className="ml-demo-title"><h3>Gastos de febrero</h3><span>Realizados {money(11)} · Pendientes {money(33)}</span></div><div className="ml-demo-table"><table><caption>Algunos movimientos del ejemplo</caption><thead><tr><th scope="col">Fecha</th><th scope="col">Movimiento</th><th scope="col">Estado</th><th scope="col">Importe</th></tr></thead><tbody>{movements.map(([date,concept,category,status])=><tr key={date}><td>{date}</td><td><strong>{concept}</strong><span>{category}</span></td><td><span className={status==='Programado'?'ml-state-planned':'ml-state'}>{status}</span></td><td>−{money(2.75)}</td></tr>)}</tbody></table></div><p className="ml-example-note">Se muestran 5 de las 16 fechas previstas para febrero.</p></div>:
      <div className="ml-goals-preview"><div className="ml-demo-title"><h3>Ahorros y metas</h3><span>Ejemplo de ahorro acumulado</span></div><dl className="ml-funding"><div><dt>Ahorro acumulado</dt><dd>{money(100)}</dd></div><div><dt>Asignado a metas</dt><dd>{money(75)}</dd></div><div><dt>Sin asignar</dt><dd>{money(25)}</dd></div></dl><div className="ml-goal"><h4>Fondo para materiales</h4><div className="ml-goal-amounts"><span>{money(75)} ahorrados de {money(200)}</span><span>Faltan {money(125)}</span></div><div className="ml-goal-track" role="progressbar" aria-label="Fondo para materiales" aria-valuemin={0} aria-valuemax={100} aria-valuenow={37.5} aria-valuetext="75 dólares de 200 dólares"><span/></div><p>37,5 % de la meta</p></div><p className="ml-example-note">Asignar dinero a una meta no vuelve a descontarlo de tu disponible.</p></div>}
    </div>
  </div>
}

export default function Landing() {
  const [view,setView] = useState('overview')
  function changeTab(event) {
    const keys=Object.keys(views)
    const index=keys.indexOf(view)
    const next=event.key==='ArrowRight'?keys[(index+1)%keys.length]:event.key==='ArrowLeft'?keys[(index+keys.length-1)%keys.length]:event.key==='Home'?keys[0]:event.key==='End'?keys.at(-1):null
    if(next){event.preventDefault();setView(next);document.getElementById(`ml-tab-${next}`)?.focus()}
  }
  return <div className="ml-landing">
    <a className="ml-skip" href="#contenido">Ir al contenido</a>
    <header className="ml-header"><nav className="ml-nav-left" aria-label="Conocer Mintly"><a href="#universidad">Por qué Mintly</a><a href="#la-app">La aplicación</a></nav><Link to="/" className="ml-logo" aria-label="Mintly, inicio"><MintlyLogo /></Link><nav className="ml-nav-right" aria-label="Tu cuenta"><Link className="ml-login" to="/login">Iniciar sesión</Link><Link className="ml-register" to="/signup">Crear cuenta</Link></nav></header>
    <main id="contenido">
      <section className="ml-hero">
        <div className="ml-hero-inner">
          <div className="ml-hero-copy">
            <p className="ml-eyebrow">FINANZAS PERSONALES PARA LA VIDA UNIVERSITARIA</p>
            <h1>Tus finanzas,<br/><em>más simples.</em></h1>
            <p>Para el almuerzo de hoy, los pagos del mes y lo que estás ahorrando para después.</p>
            <div className="ml-actions">
              <Link className="ml-button" to="/signup">Empezar mi presupuesto</Link>
              <a className="ml-secondary-link" href="#la-app">Conocer Mintly</a>
            </div>
          </div>
          <img className="ml-tree" src="/images/mintly-tree.svg" width="660" height="550" alt="Árbol de trazos verde menta con una hoja suelta del brote de Mintly."/>
        </div>
      </section>
      <section className="ml-why ml-section" id="universidad"><div className="ml-section-heading"><p className="ml-eyebrow">POR QUÉ LLEVAR UN PRESUPUESTO</p><h2>Lo cotidiano también<br/><em>cuenta.</em></h2><p>Comida, transporte, materiales y salidas comparten el mismo presupuesto. Registrarlos ayuda a entender tus hábitos y a decidir qué quieres priorizar.</p></div><div className="ml-reasons"><article><h3>Reconocer tus gastos habituales</h3><p>Un consumo de {money(3)} repetido cinco veces suma {money(15)}. Ver el conjunto te permite decidir si ese gasto sigue teniendo sentido para ti.</p></article><article><h3>Preparar los pagos que vienen</h3><p>El dinero que tienes hoy puede estar comprometido para el resto del mes. Separar lo pendiente ayuda a evitar que lo gastes dos veces.</p></article><article><h3>Ahorrar para algo concreto</h3><p>Una laptop, materiales o un imprevisto. Elegir una meta y revisar tus aportes hace visible cuánto has avanzado y cuánto falta.</p></article></div></section>
      <section className="ml-product ml-section" id="la-app"><div className="ml-section-heading"><p className="ml-eyebrow">CONOCE LA APLICACIÓN</p><h2>Conoce tu mes.<br/><em>Decide lo que sigue.</em></h2><p>Consulta el disponible, revisa tus movimientos y distribuye el ahorro entre tus metas.</p></div><div className="ml-tabs" role="tablist" aria-label="Vistas de ejemplo de Mintly">{Object.entries(views).map(([key,item])=><button key={key} id={`ml-tab-${key}`} type="button" role="tab" aria-selected={view===key} aria-controls="ml-preview" tabIndex={view===key?0:-1} onKeyDown={changeTab} onClick={()=>setView(key)}>{item.label}</button>)}</div><div id="ml-preview" role="tabpanel" aria-labelledby={`ml-tab-${view}`}><Preview view={view}/><div className="ml-preview-description"><h3>{views[view].title}</h3><p>{views[view].description}</p></div></div></section>
      <section className="ml-workflow ml-section"><div className="ml-section-heading"><p className="ml-eyebrow">EN EL DÍA A DÍA</p><h2>Un hábito pequeño.<br/><em>Un mes más claro.</em></h2></div><div className="ml-workflow-rows"><article><h3>Después de pagar</h3><p>Introduce el importe, el concepto y la categoría. La fecha de hoy está lista y el disponible se actualiza al guardar.</p></article><article><h3>Antes de otro gasto</h3><p>Revisa lo recibido y lo comprometido. Puedes corregir movimientos y ajustar una fecha recurrente sin alterar toda la serie.</p></article><article><h3>Al revisar el mes</h3><p>Consulta los totales anteriores, compara categorías y decide a qué meta va el ahorro acumulado.</p></article></div></section>
      <section className="ml-faq ml-section"><h2>Sobre Mintly</h2><div>{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section className="ml-start"><div><h2>Empieza con<br/><em>lo que tienes.</em></h2><p>Tu cuenta, tus categorías y tus metas.</p></div><div className="ml-actions"><Link className="ml-button" to="/signup">Crear cuenta</Link><Link className="ml-secondary-link" to="/login">Iniciar sesión</Link></div></section>
    </main>
    <footer className="ml-footer"><span>Mintly · Tus finanzas, más simples.</span><a href="#contenido">Volver al inicio</a></footer>
  </div>
}
