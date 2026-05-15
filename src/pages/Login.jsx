import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Zap } from 'lucide-react'
import { useAuth, DEMO_USERS } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import PageTransition from '../components/ui/PageTransition'
import Button from '../components/ui/Button'

const ROLE_META = {
  patient: { label: 'Patient', color: '#00C896', bg: '#00C896' },
  doctor:  { label: 'Doctor',  color: '#5B7FFF', bg: '#5B7FFF' },
  admin:   { label: 'Admin',   color: '#FFB547', bg: '#FFB547' },
}

export default function Login() {
  const navigate = useNavigate()
  const { login, loginAs } = useAuth()
  const { addToast } = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const result = login(email.trim().toLowerCase(), password)
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    addToast('Signed in successfully', 'success')
    navigate(result.redirect)
  }

  const handleQuickLogin = (role) => {
    const redirect = loginAs(role)
    setTimeout(() => navigate(redirect), 0)
  }

  const demoAccounts = DEMO_USERS.map(u => ({ ...u, meta: ROLE_META[u.role] }))

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F] flex items-center justify-center px-4 py-16">
        {/* Background glow */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 rounded-full opacity-10"
            style={{ width: 'min(600px, 120vw)', height: 'min(400px, 80vw)', background: 'radial-gradient(ellipse, #00C896 0%, transparent 70%)' }} />
        </div>

        <div className="w-full max-w-md relative">
          {/* Logo */}
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00C896, #5B7FFF)' }}>
                <span className="text-white font-black text-sm">DD</span>
              </div>
              <span className="font-extrabold text-xl text-[#F0F4FF]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>DiasporaDoc</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F0F4FF] mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Welcome back
            </h1>
            <p className="text-sm text-[#6B7A99]">Sign in to your account</p>
          </motion.div>

          {/* Quick-access demo cards */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="glass rounded-2xl p-4 border border-[#1E2D45] mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-[#FFB547]" />
              <span className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider">Demo — one-click access</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {demoAccounts.map(u => (
                <button
                  key={u.role}
                  onClick={() => handleQuickLogin(u.role)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-[#1E2D45] hover:border-opacity-60 transition-all group"
                  style={{ '--hover-color': u.meta.color }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white transition-transform group-hover:scale-105"
                    style={{ background: `linear-gradient(135deg, ${u.meta.color}cc, ${u.meta.color}66)`, border: `1.5px solid ${u.meta.color}40` }}>
                    {u.initials}
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-[#F0F4FF]">{u.meta.label}</p>
                    <p className="text-[10px] text-[#6B7A99] leading-tight mt-0.5 truncate max-w-[72px]">{u.email.split('@')[0]}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-[#1E2D45]" />
            <span className="text-xs text-[#6B7A99]">or sign in with credentials</span>
            <div className="flex-1 h-px bg-[#1E2D45]" />
          </div>

          {/* Login form */}
          <motion.form initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}
            onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 border border-[#1E2D45] flex flex-col gap-5">

            {error && (
              <div className="bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 rounded-xl px-4 py-3 text-sm text-[#FF5C5C]">
                {error}
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7A99]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl pl-10 pr-4 py-3 text-sm text-[#F0F4FF] placeholder-[#3A4A60] focus:outline-none focus:border-[#00C896]/60 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7A99]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl pl-10 pr-11 py-3 text-sm text-[#F0F4FF] placeholder-[#3A4A60] focus:outline-none focus:border-[#00C896]/60 transition-colors"
                />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7A99] hover:text-[#F0F4FF] transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>

            <p className="text-center text-xs text-[#6B7A99]">
              New patient?{' '}
              <Link to="/register" className="text-[#00C896] hover:underline font-medium">Create an account</Link>
            </p>
          </motion.form>

          {/* Credential reference */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }}
            className="mt-6 rounded-2xl border border-[#1E2D45] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#0D1421] border-b border-[#1E2D45]">
              <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider">Demo credentials</p>
            </div>
            <div className="divide-y divide-[#1E2D45]">
              {demoAccounts.map(u => (
                <button key={u.role} onClick={() => { setEmail(u.email); setPassword(u.password) }}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#0D1421]/60 transition-colors group text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: `${u.meta.color}33`, border: `1px solid ${u.meta.color}40`, color: u.meta.color }}>
                      {u.initials[0]}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#F0F4FF]">{u.email}</p>
                      <p className="text-[10px] text-[#6B7A99] font-mono">demo1234</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${u.meta.color}18`, color: u.meta.color }}>
                    {u.meta.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
