import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import History from './pages/History'
import Savings from './pages/Savings'
import Settings from './pages/Settings'
import { configurationMissing } from './services/supabaseClient'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import { useFinance } from './context/FinanceContext'

export default function App() {
  const location = useLocation()
  const { isSupabaseConfigured, session, authLoading, cloudLoading, syncStatus, errorMessage, loadFromCloud } = useFinance()

  // The public landing loads independently from the protected financial workspace.
  if (location.pathname === '/') return <Landing />
  if (configurationMissing) return <div className="loading-screen"><div role="alert"><h1>Mintly no está configurado</h1><p>El acceso a la aplicación no está disponible. Contacta con quien administra esta instalación.</p></div></div>
  if (location.pathname === '/login' || location.pathname === '/signup') {
    if (authLoading) return <div className="loading-screen">Conectando…</div>
    if (session || !isSupabaseConfigured) return <Navigate to="/app" replace />
    return <Auth key={location.pathname} initialMode={location.pathname === '/signup' ? 'signup' : 'signin'} />
  }
  if (isSupabaseConfigured && authLoading) return <div className="loading-screen">Conectando de forma segura…</div>
  if (isSupabaseConfigured && !session) return <Navigate to="/login" replace />

  if (cloudLoading) return <div className="loading-screen"><div>{syncStatus === 'error' ? <><p role="alert">{errorMessage}</p><button className="button primary" onClick={loadFromCloud}>Reintentar / Retry</button></> : 'Cargando datos… / Loading data…'}</div></div>

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/savings" element={<Savings />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
