import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Stethoscope, LogOut, LayoutDashboard } from 'lucide-react'
import Button from '../ui/Button'
import { useAuth } from '../../context/AuthContext'

const NAV_LINKS = [
  { label: 'Find a Doctor', href: '/doctors' },
  { label: 'How it Works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'For Doctors', href: '/#doctors' },
]

const DASHBOARD_ROUTES = {
  patient: '/dashboard',
  doctor: '/doctor-dashboard',
  admin: '/admin',
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const dashboardPath = user ? DASHBOARD_ROUTES[user.role] : '/login'

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-[#1E2D45] shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00C896] to-[#5B7FFF] flex items-center justify-center shadow-lg group-hover:shadow-[#00C896]/30 transition-shadow">
                <Stethoscope size={16} className="text-[#04080F]" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Diaspora<span className="gradient-text">Doc</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                    location.pathname === link.href
                      ? 'text-[#00C896] bg-[#00C896]/10'
                      : 'text-[#6B7A99] hover:text-[#F0F4FF] hover:bg-[#1E2D45]/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => navigate(dashboardPath)}
                    className="flex items-center gap-2 text-sm text-[#6B7A99] hover:text-[#F0F4FF] transition-colors px-3 py-2"
                  >
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{ background: `${user.color}33`, color: user.color, border: `1px solid ${user.color}40` }}>
                      {user.initials}
                    </div>
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                  <button
                    onClick={() => navigate(dashboardPath)}
                    className="flex items-center gap-1.5 text-sm text-[#6B7A99] hover:text-[#00C896] transition-colors px-3 py-2"
                  >
                    <LayoutDashboard size={15} /> Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-sm text-[#6B7A99] hover:text-[#FF5C5C] transition-colors px-3 py-2"
                  >
                    <LogOut size={15} /> Sign out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/login')}
                    className="text-sm text-[#6B7A99] hover:text-[#F0F4FF] transition-colors px-3 py-2"
                  >
                    Sign in
                  </button>
                  <Button size="sm" onClick={() => navigate('/register')}>Get Started</Button>
                </>
              )}
            </div>

            {/* Mobile: user avatar + dashboard shortcut (visible without opening menu) */}
            <div className="md:hidden flex items-center gap-1">
              {user && (
                <button
                  onClick={() => navigate(dashboardPath)}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl hover:bg-[#1E2D45]/50 transition-colors"
                  aria-label="Go to dashboard"
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold"
                    style={{ background: `${user.color}33`, color: user.color, border: `1.5px solid ${user.color}50` }}>
                    {user.initials}
                  </div>
                  <LayoutDashboard size={15} className="text-[#6B7A99]" />
                </button>
              )}
              <button
                onClick={() => setMobileOpen(v => !v)}
                className="p-2 text-[#6B7A99] hover:text-[#F0F4FF] transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-[#1E2D45] md:hidden overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="px-4 py-3 text-sm text-[#6B7A99] hover:text-[#F0F4FF] hover:bg-[#1E2D45]/50 rounded-xl transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-[#1E2D45] my-2" />
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: `${user.color}33`, color: user.color, border: `1px solid ${user.color}40` }}>
                      {user.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#F0F4FF]">{user.name}</p>
                      <p className="text-xs text-[#6B7A99] capitalize">{user.role}</p>
                    </div>
                  </div>
                  <button onClick={() => navigate(dashboardPath)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-[#6B7A99] hover:text-[#F0F4FF] hover:bg-[#1E2D45]/50 rounded-xl transition-colors">
                    <LayoutDashboard size={15} /> Dashboard
                  </button>
                  <button onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-[#FF5C5C] hover:bg-[#FF5C5C]/10 rounded-xl transition-colors">
                    <LogOut size={15} /> Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-4 py-3 text-sm text-[#6B7A99] hover:text-[#F0F4FF] rounded-xl transition-colors">
                    Sign in
                  </Link>
                  <Link to="/register" className="mx-4 mb-2">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-16" />
    </>
  )
}
