import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ToastProvider } from './context/ToastContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Landing from './pages/Landing'
import Login from './pages/Login'
import DoctorDirectory from './pages/DoctorDirectory'
import DoctorProfile from './pages/DoctorProfile'
import PatientRegistration from './pages/PatientRegistration'
import BookingFlow from './pages/BookingFlow'
import PatientDashboard from './pages/PatientDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import ConsultationRoom from './pages/ConsultationRoom'
import AdminPanel from './pages/AdminPanel'

const HIDE_CHROME = ['/consultation-room']

function RequireAuth({ role, children }) {
  const { user } = useAuth()
  // Fall back to localStorage in case React state hasn't committed yet (e.g. right after loginAs)
  const effectiveUser = user ?? (() => { try { return JSON.parse(localStorage.getItem('dd_user')) } catch { return null } })()
  if (!effectiveUser) return <Navigate to="/login" replace />
  if (role && effectiveUser.role !== role) return <Navigate to="/login" replace />
  return children
}

function AppShell() {
  const location = useLocation()
  const hideChrome = HIDE_CHROME.some(p => location.pathname.startsWith(p))

  return (
    <div className="flex flex-col min-h-screen">
      {!hideChrome && <Navbar />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/doctors" element={<DoctorDirectory />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/register" element={<PatientRegistration />} />
            <Route path="/book/:doctorId?" element={<BookingFlow />} />
            <Route path="/dashboard" element={
              <RequireAuth role="patient"><PatientDashboard /></RequireAuth>
            } />
            <Route path="/doctor-dashboard" element={
              <RequireAuth role="doctor"><DoctorDashboard /></RequireAuth>
            } />
            <Route path="/admin" element={
              <RequireAuth role="admin"><AdminPanel /></RequireAuth>
            } />
            <Route path="/consultation-room" element={
              <RequireAuth><ConsultationRoom /></RequireAuth>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      {!hideChrome && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
