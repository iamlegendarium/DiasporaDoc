import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const DEMO_USERS = [
  {
    id: 'p1',
    email: 'patient@diasporadoc.com',
    password: 'demo1234',
    role: 'patient',
    name: 'Chioma Okafor',
    initials: 'CO',
    color: '#00C896',
  },
  {
    id: 'd1',
    email: 'doctor@diasporadoc.com',
    password: 'demo1234',
    role: 'doctor',
    name: 'Dr. Adaeze Okonkwo',
    initials: 'AO',
    color: '#5B7FFF',
  },
  {
    id: 'a1',
    email: 'admin@diasporadoc.com',
    password: 'demo1234',
    role: 'admin',
    name: 'Admin User',
    initials: 'AU',
    color: '#FFB547',
  },
]

const ROLE_REDIRECTS = {
  patient: '/dashboard',
  doctor: '/doctor-dashboard',
  admin: '/admin',
}

const AuthContext = createContext(null)

function loadUser() {
  try {
    const raw = localStorage.getItem('dd_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  const login = useCallback((email, password) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (!found) return { ok: false, error: 'Invalid email or password.' }
    const { password: _, ...safe } = found
    localStorage.setItem('dd_user', JSON.stringify(safe))
    setUser(safe)
    return { ok: true, redirect: ROLE_REDIRECTS[safe.role] }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('dd_user')
    setUser(null)
  }, [])

  const loginAs = useCallback((role) => {
    const found = DEMO_USERS.find(u => u.role === role)
    if (!found) return
    const { password: _, ...safe } = found
    localStorage.setItem('dd_user', JSON.stringify(safe))
    setUser(safe)
    return ROLE_REDIRECTS[safe.role]
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, loginAs, ROLE_REDIRECTS }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
export { DEMO_USERS, ROLE_REDIRECTS }
