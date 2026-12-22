import MonthSelector from '../components/MonthSelector'
import { NavLink, Outlet } from 'react-router-dom'
import Icon from '../components/Icon'
import { useFinance } from '../context/FinanceContext'

export default function AppLayout() {
  const { t, language, session, signOut, syncStatus, errorMessage, loadFromCloud, isSupabaseConfigured } = useFinance()
  const items = [
    ['/app', 'home', t.nav.home], ['/expenses','expenses',t.nav.expenses], ['/savings','savings',t.nav.savings], ['/history','history',t.nav.history], ['/settings','settings',t.nav.settings]
  ]
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand brand-image"><img src="/images/mintly-wordmark.png" alt="Mintly" width="1600" height="600" /></div>
      <nav>{items.map(([to,icon,label])=><NavLink key={to} to={to} end={to==='/app'} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon name={icon}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-account"><span className="sidebar-email">{session?.user?.email || (language==='es'?'Modo local':'Local mode')}</span><span className="sync-label">{syncStatus === 'synced' ? (language==='es'?'● Sincronizado':'● Synced') : syncStatus === 'syncing' ? (language==='es'?'↻ Sincronizando':'↻ Syncing') : syncStatus === 'error' ? (language==='es'?'! Error de sincronización':'! Sync error') : '● Local'}</span>{session && <button className="sidebar-signout" onClick={signOut}>{language==='es'?'Cerrar sesión':'Sign out'}</button>}</div>
    </aside>
    <main className="main-content">{!isSupabaseConfigured&&<p className="local-mode-note" role="status">{language==='es'?'Modo local de desarrollo: estos datos permanecen en este navegador y no se sincronizan.':'Local development mode: data stays in this browser and is not synced.'}</p>}{errorMessage&&<p className="error-banner" role="alert">{errorMessage}<button className="link-button" onClick={loadFromCloud}>{language==='es'?'Reintentar sincronización':'Retry sync'}</button></p>}<MonthSelector/><Outlet /></main>
    <nav className="mobile-nav">{items.map(([to,icon,label])=><NavLink key={to} to={to} end={to==='/app'} className={({isActive})=>isActive?'mobile-link active':'mobile-link'}><Icon name={icon}/><span>{label}</span></NavLink>)}</nav>
  </div>
}
