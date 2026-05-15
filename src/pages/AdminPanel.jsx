import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users, Stethoscope, Activity, TrendingUp, Shield, CheckCircle,
  XCircle, Clock, AlertTriangle, Eye, FileText, BarChart3,
  DollarSign, Search, Filter, ChevronRight, Bell, Settings,
  PoundSterling
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import PageTransition from '../components/ui/PageTransition'
import { useToast } from '../context/ToastContext'

const APPLICATIONS = [
  { id: 1, name: 'Dr. Kemi Adebayo', specialty: 'Paediatrics', regBody: 'GMC', regNumber: 'GMC 9012345', location: 'UK', status: 'pending', submitted: '12 May 2025', initials: 'KA', color: '#00C896' },
  { id: 2, name: 'Dr. Olumide Taiwo', specialty: 'Cardiology', regBody: 'GMC', regNumber: 'GMC 8734521', location: 'UK', status: 'pending', submitted: '10 May 2025', initials: 'OT', color: '#5B7FFF' },
  { id: 3, name: 'Dr. Aisha Bello', specialty: 'Endocrinology', regBody: 'MDCN', regNumber: 'MDCN/R/89012', location: 'Nigeria', status: 'pending', submitted: '9 May 2025', initials: 'AB', color: '#FFB547' },
  { id: 4, name: 'Dr. Samuel Eze', specialty: 'General Practice', regBody: 'GMC', regNumber: 'GMC 7651209', location: 'UK', status: 'approved', submitted: '5 May 2025', initials: 'SE', color: '#00D4AA' },
  { id: 5, name: 'Dr. Joy Okonkwo', specialty: 'Neurology', regBody: 'GMC', regNumber: 'GMC 6123409', location: 'UK', status: 'rejected', submitted: '3 May 2025', initials: 'JO', color: '#FF5C5C' },
]

const FLAGGED = [
  { id: 1, type: 'Missed appointment', patient: 'Temi A.', doctor: 'Dr. Emeka Nwosu', date: '12 May 2025', severity: 'low' },
  { id: 2, type: 'Crisis keyword detected', patient: 'Chisom O.', doctor: 'Dr. Adaeze Okonkwo', date: '11 May 2025', severity: 'high' },
]

const CHART_DATA = [
  { month: 'Jan', consultations: 180, revenue: 8100 },
  { month: 'Feb', consultations: 220, revenue: 9900 },
  { month: 'Mar', consultations: 310, revenue: 13950 },
  { month: 'Apr', consultations: 380, revenue: 17100 },
  { month: 'May', consultations: 420, revenue: 18900 },
]

const maxVal = Math.max(...CHART_DATA.map(d => d.consultations))

export default function AdminPanel() {
  const toast = useToast()
  const [activeTab, setActiveTab] = useState('overview')
  const [applications, setApplications] = useState(APPLICATIONS)
  const [search, setSearch] = useState('')

  const approve = (id) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'approved' } : a))
    toast.success('Doctor approved', 'They will receive an onboarding email.')
  }

  const reject = (id) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a))
    toast.error('Application rejected', 'The doctor will be notified.')
  }

  const filtered = applications.filter(a =>
    !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.specialty.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <div className="min-w-0">
              <Badge variant="blue" className="mb-2">Admin Panel</Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Platform <span className="gradient-text">Operations</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2.5 glass rounded-xl border border-[#1E2D45]">
                <Bell size={18} className="text-[#6B7A99]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF5C5C] rounded-full" />
              </button>
              <button className="p-2.5 glass rounded-xl border border-[#1E2D45]">
                <Settings size={18} className="text-[#6B7A99]" />
              </button>
            </div>
          </div>

          {/* KPI stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: <Users size={18} />, label: 'Total Patients', value: '2,847', trend: '+12% this month', color: '#00C896' },
              { icon: <Stethoscope size={18} />, label: 'Active Doctors', value: '48', trend: '+3 new', color: '#5B7FFF' },
              { icon: <Activity size={18} />, label: 'Consultations (MTD)', value: '420', trend: '+18% vs last month', color: '#FFB547' },
              { icon: <PoundSterling size={18} />, label: 'Platform Revenue (MTD)', value: '£18,900', trend: '+21% vs last month', color: '#00D4AA' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 border border-[#1E2D45]"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${stat.color}18`, color: stat.color }}>
                  {stat.icon}
                </div>
                <p className="font-mono text-2xl font-bold text-[#F0F4FF]">{stat.value}</p>
                <p className="text-sm text-[#6B7A99] mt-0.5">{stat.label}</p>
                <p className="text-xs text-[#00D4AA] mt-1 flex items-center gap-1"><TrendingUp size={10} /> {stat.trend}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-[#0D1421] rounded-xl p-1 mb-6 overflow-x-auto no-scrollbar max-w-full">
            {['overview', 'applications', 'flagged', 'content'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#00C896] text-[#04080F]' : 'text-[#6B7A99] hover:text-[#F0F4FF]'
                }`}
              >
                {tab}
                {tab === 'applications' && (
                  <span className="ml-2 bg-[#FFB547]/20 text-[#FFB547] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {applications.filter(a => a.status === 'pending').length}
                  </span>
                )}
                {tab === 'flagged' && (
                  <span className="ml-2 bg-[#FF5C5C]/20 text-[#FF5C5C] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {FLAGGED.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-6">
              {/* Chart */}
              <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Consultation Volume</h3>
                  <Badge variant="accent">Last 5 months</Badge>
                </div>
                <div className="flex items-end gap-4 h-48">
                  {CHART_DATA.map(d => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.consultations / maxVal) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#00C896]/60 to-[#00C896] min-h-[4px]"
                        title={`${d.consultations} consultations`}
                      />
                      <div className="text-center">
                        <p className="text-xs font-mono text-[#F0F4FF]">{d.consultations}</p>
                        <p className="text-[10px] text-[#6B7A99]">{d.month}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { label: 'Pending Doctor Applications', value: applications.filter(a => a.status === 'pending').length, href: 'applications', color: '#FFB547', icon: <Clock size={18} /> },
                  { label: 'Flagged Consultations', value: FLAGGED.length, href: 'flagged', color: '#FF5C5C', icon: <AlertTriangle size={18} /> },
                  { label: 'Content Updates Needed', value: 2, href: 'content', color: '#5B7FFF', icon: <FileText size={18} /> },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => setActiveTab(item.href)}
                    className="glass rounded-2xl p-5 border border-[#1E2D45] text-left card-hover flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${item.color}18`, color: item.color }}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-mono text-xl font-bold text-[#F0F4FF]">{item.value}</p>
                      <p className="text-xs text-[#6B7A99]">{item.label}</p>
                    </div>
                    <ChevronRight size={16} className="text-[#1E2D45]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="relative flex-1 max-w-xs">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7A99]" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search applications..."
                    className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl pl-9 pr-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all"
                  />
                </div>
              </div>

              {filtered.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="glass rounded-2xl p-6 border border-[#1E2D45]"
                >
                  <div className="flex items-center gap-5 flex-wrap">
                    <Avatar name={app.name} initials={app.initials} color={app.color} size="lg" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="font-bold text-[#F0F4FF]">{app.name}</p>
                        <Badge variant={app.status === 'approved' ? 'verified' : app.status === 'rejected' ? 'error' : 'warning'}>
                          {app.status === 'approved' ? '✓ Approved' : app.status === 'rejected' ? '✕ Rejected' : '● Pending'}
                        </Badge>
                      </div>
                      <p className="text-sm text-[#6B7A99]">{app.specialty}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-[#6B7A99]">
                        <span className="flex items-center gap-1"><Shield size={10} /> {app.regBody}: {app.regNumber}</span>
                        <span>{app.location === 'UK' ? '🇬🇧 UK-based' : '🇳🇬 Nigeria-based'}</span>
                        <span>Submitted: {app.submitted}</span>
                      </div>
                    </div>
                    {app.status === 'pending' ? (
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" icon={<Eye size={13} />} onClick={() => toast.info('Review', 'Full document viewer coming soon.')}>
                          Review Docs
                        </Button>
                        <Button size="sm" variant="outline" icon={<CheckCircle size={13} />} onClick={() => approve(app.id)}>
                          Approve
                        </Button>
                        <Button size="sm" variant="danger" icon={<XCircle size={13} />} onClick={() => reject(app.id)}>
                          Reject
                        </Button>
                      </div>
                    ) : (
                      <Button variant="ghost" size="sm">View Record</Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* FLAGGED */}
          {activeTab === 'flagged' && (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Flagged Consultations</h2>
              {FLAGGED.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`glass rounded-2xl p-6 border flex items-center gap-5 flex-wrap ${
                    item.severity === 'high' ? 'border-[#FF5C5C]/30 bg-[#FF5C5C]/5' : 'border-[#FFB547]/30'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    item.severity === 'high' ? 'bg-[#FF5C5C]/10 text-[#FF5C5C]' : 'bg-[#FFB547]/10 text-[#FFB547]'
                  }`}>
                    <AlertTriangle size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-[#F0F4FF]">{item.type}</p>
                      <Badge variant={item.severity === 'high' ? 'error' : 'warning'}>
                        {item.severity === 'high' ? '⚠ High Priority' : 'Low Priority'}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#6B7A99]">Patient: {item.patient} · Doctor: {item.doctor}</p>
                    <p className="text-xs text-[#6B7A99] mt-0.5">{item.date}</p>
                    {item.severity === 'high' && (
                      <p className="text-xs text-[#FF5C5C] mt-1">🛡️ Safeguarding protocol triggered. Patient safety resources presented.</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">View Transcript</Button>
                    <Button variant="danger" size="sm">Escalate</Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* CONTENT */}
          {activeTab === 'content' && (
            <div className="flex flex-col gap-6">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Content Management</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Specialties */}
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <h3 className="font-bold mb-4">Specialty List</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['General Practice', 'Psychiatry', 'OB&GYN', 'Dermatology', 'Cardiology', 'Paediatrics'].map(s => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm">+ Add Specialty</Button>
                </div>

                {/* Pricing tiers */}
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <h3 className="font-bold mb-4">Pricing Tiers</h3>
                  {[{ name: 'Basic', price: '£15' }, { name: 'Standard', price: '£45' }, { name: 'Premium', price: '£75' }].map(t => (
                    <div key={t.name} className="flex items-center justify-between py-2 border-b border-[#1E2D45] last:border-0">
                      <span className="text-sm text-[#6B7A99]">{t.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#F0F4FF]">{t.price}</span>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Announcement banner */}
                <div className="glass rounded-2xl p-6 border border-[#1E2D45] md:col-span-2">
                  <h3 className="font-bold mb-4">Announcement Banner</h3>
                  <textarea
                    defaultValue="🎉 DiasporaDoc now has 48 verified doctors! Book your first consultation today."
                    rows={2}
                    className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3 text-sm text-[#F0F4FF] resize-none focus:outline-none focus:border-[#00C896]/60 mb-3"
                  />
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => toast.success('Banner published!', 'Visible to all users now.')}>Publish Banner</Button>
                    <Button variant="danger" size="sm">Remove Banner</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </PageTransition>
  )
}
