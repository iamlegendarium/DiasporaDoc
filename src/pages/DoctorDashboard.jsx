import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Calendar, Users, Clock, DollarSign, Video, MessageSquare,
  FileText, Stethoscope, ChevronRight, Plus, Edit2, Check,
  TrendingUp, Bell, Download, Send, PoundSterling, BarChart3
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import PageTransition from '../components/ui/PageTransition'
import { useToast } from '../context/ToastContext'

const QUEUE = [
  { id: 1, patient: 'Chisom O.', age: 34, reason: 'Hypertension review', type: 'video', time: '2:30 PM', initials: 'CO', color: '#00C896', urgent: false },
  { id: 2, patient: 'Temi A.', age: 28, reason: 'Anxiety & panic attacks', type: 'video', time: '4:00 PM', initials: 'TA', color: '#5B7FFF', urgent: false },
  { id: 3, patient: 'Ngozi F.', age: 45, reason: 'Fibroid pain management', type: 'chat', time: '5:30 PM', initials: 'NF', color: '#FFB547', urgent: true },
]

const WEEK_SLOTS = [
  { day: 'Mon', slots: ['9:00', '10:00', '11:00', '14:00', '15:00'] },
  { day: 'Tue', slots: ['9:00', '10:00', '14:00'] },
  { day: 'Wed', slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
  { day: 'Thu', slots: ['9:00', '11:00', '15:00'] },
  { day: 'Fri', slots: ['9:00', '10:00', '11:00', '14:00'] },
]

const PAYOUTS = [
  { date: '12 May 2025', amount: 810, sessions: 18, status: 'paid' },
  { date: '5 May 2025', amount: 675, sessions: 15, status: 'paid' },
  { date: '28 Apr 2025', amount: 945, sessions: 21, status: 'paid' },
]

function StatCard({ icon, label, value, sub, trend, color = '#00C896' }) {
  return (
    <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-xs text-[#00D4AA]">
            <TrendingUp size={12} />
            {trend}
          </div>
        )}
      </div>
      <p className="font-mono text-2xl font-bold text-[#F0F4FF]">{value}</p>
      <p className="text-sm text-[#6B7A99] mt-0.5">{label}</p>
      {sub && <p className="text-xs text-[#00C896] mt-1">{sub}</p>}
    </div>
  )
}

export default function DoctorDashboard() {
  const navigate = useNavigate()
  const toast = useToast()
  const [activeTab, setActiveTab] = useState('queue')
  const [notes, setNotes] = useState('')
  const [diagnosis, setDiagnosis] = useState('')

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-[#6B7A99]">Good afternoon, Doctor</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Dr. <span className="gradient-text">Adaeze Okonkwo</span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <Badge variant="verified">GMC 7842310</Badge>
                <Badge variant="accent">GP · London</Badge>
              </div>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button className="relative p-2.5 glass rounded-xl border border-[#1E2D45] hover:border-[#00C896]/30 transition-all">
                <Bell size={18} className="text-[#6B7A99]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF5C5C] rounded-full" />
              </button>
              <Button onClick={() => navigate('/consultation-room')} icon={<Video size={16} />} size="sm">
                Start Next Call
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={<Calendar size={18} />} label="Today's Appointments" value="6" sub="3 completed" trend="+2 vs yesterday" color="#00C896" />
            <StatCard icon={<Users size={18} />} label="Total Patients" value="284" sub="12 new this week" trend="+12" color="#5B7FFF" />
            <StatCard icon={<Stethoscope size={18} />} label="Pending Requests" value="3" sub="Awaiting confirmation" color="#FFB547" />
            <StatCard icon={<PoundSterling size={18} />} label="Monthly Earnings" value="£2,430" sub="Updated today" trend="+18%" color="#00D4AA" />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-[#0D1421] rounded-xl p-1 mb-6 overflow-x-auto no-scrollbar max-w-full">
            {['queue', 'schedule', 'notes', 'earnings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#00C896] text-[#04080F]' : 'text-[#6B7A99] hover:text-[#F0F4FF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* QUEUE */}
          {activeTab === 'queue' && (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Today's Patient Queue</h2>
              {QUEUE.map((patient, i) => (
                <motion.div
                  key={patient.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-5 border border-[#1E2D45]"
                >
                  {/* Patient info row */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative shrink-0">
                      <Avatar name={patient.patient} initials={patient.initials} color={patient.color} size="md" />
                      {patient.urgent && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF5C5C] rounded-full border-2 border-[#04080F] flex items-center justify-center text-[8px] font-bold text-white">!</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <p className="font-bold text-[#F0F4FF]">{patient.patient}</p>
                        <span className="text-xs text-[#6B7A99]">Age {patient.age}</span>
                        {patient.urgent && <Badge variant="error">Urgent</Badge>}
                      </div>
                      <p className="text-sm text-[#6B7A99]">{patient.reason}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-[#6B7A99]">
                        <span className="flex items-center gap-1">
                          {patient.type === 'video' ? <Video size={11} /> : <MessageSquare size={11} />}
                          {patient.type === 'video' ? 'Video' : 'Chat'}
                        </span>
                        <span className="flex items-center gap-1"><Clock size={11} /> {patient.time}</span>
                      </div>
                    </div>
                  </div>
                  {/* Action buttons — full width on mobile */}
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1 sm:flex-none">View Notes</Button>
                    <Button size="sm" className="flex-1 sm:flex-none" onClick={() => navigate('/consultation-room')} icon={<Video size={13} />}>
                      Start Call
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* SCHEDULE */}
          {activeTab === 'schedule' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Weekly Schedule</h2>
                <Button variant="ghost" size="sm" icon={<Plus size={14} />}>Add Availability</Button>
              </div>
              <div className="glass rounded-2xl p-4 sm:p-6 border border-[#1E2D45] overflow-x-auto">
                <div className="grid grid-cols-5 gap-3 min-w-[320px]">
                  {WEEK_SLOTS.map(day => (
                    <div key={day.day}>
                      <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-3 text-center">{day.day}</p>
                      <div className="flex flex-col gap-2">
                        {day.slots.map(slot => (
                          <div
                            key={slot}
                            className="text-xs text-center py-2 px-1 bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] rounded-lg font-medium cursor-pointer hover:bg-[#00C896]/20 transition-all"
                          >
                            {slot}
                          </div>
                        ))}
                        <button
                          className="text-xs text-center py-2 px-1 border border-dashed border-[#1E2D45] text-[#1E2D45] rounded-lg hover:border-[#00C896]/30 hover:text-[#00C896] transition-all"
                          onClick={() => toast.info('Add Slot', 'Availability editor coming soon.')}
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* NOTES EDITOR */}
          {activeTab === 'notes' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <h2 className="font-bold text-lg mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Consultation Notes</h2>
                <div className="glass rounded-2xl p-6 border border-[#1E2D45] flex flex-col gap-4">
                  <div className="p-3 bg-[#0D1421] rounded-xl border border-[#1E2D45] text-xs text-[#6B7A99] flex items-center gap-2">
                    <Avatar name="Chisom O." initials="CO" color="#00C896" size="sm" />
                    <span>Current patient: <strong className="text-[#F0F4FF]">Chisom O.</strong> · Age 34 · Hypertension</span>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Diagnosis</label>
                    <input
                      value={diagnosis}
                      onChange={e => setDiagnosis(e.target.value)}
                      placeholder="e.g. Hypertension Stage 1 (I10)"
                      className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Consultation Notes</label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      rows={6}
                      placeholder="Patient presents with... Examination findings... Plan of management..."
                      className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 resize-none transition-all"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-[#6B7A99]">Auto-saved · Encrypted</p>
                      <p className="text-xs text-[#6B7A99]">{notes.length} chars</p>
                    </div>
                  </div>
                  <Button onClick={() => toast.success('Notes saved!', 'Encrypted and timestamped.')} icon={<Check size={15} />}>
                    Save Notes
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {/* Prescription generator */}
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    💊 Generate Prescription
                  </h3>
                  <div className="flex flex-col gap-3">
                    <input placeholder="Drug name" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                    <div className="grid grid-cols-2 gap-3">
                      <input placeholder="Dosage (e.g. 5mg)" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                      <input placeholder="Duration (e.g. 28 days)" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                    </div>
                    <input placeholder="Instructions (e.g. Take once daily with food)" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                    <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={() => toast.success('Prescription generated!', 'PDF ready to download.')}>
                      Generate Prescription PDF
                    </Button>
                  </div>
                </div>

                {/* Referral generator */}
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    📋 NHS Referral Letter
                  </h3>
                  <div className="flex flex-col gap-3">
                    <input placeholder="Referred to specialty (e.g. Cardiology)" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                    <input placeholder="NHS Trust / Hospital" className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all" />
                    <textarea placeholder="Clinical reason for referral..." rows={3} className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 resize-none transition-all" />
                    <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={() => toast.success('Referral generated!', 'NHS-format letter ready.')}>
                      Generate Referral Letter
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* EARNINGS */}
          {activeTab === 'earnings' && (
            <div className="flex flex-col gap-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <p className="text-xs text-[#6B7A99] mb-1">This Month</p>
                  <p className="font-mono text-3xl font-bold text-[#00C896]">£2,430</p>
                  <p className="text-xs text-[#6B7A99] mt-1">54 sessions · Avg £45/session</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-[#00D4AA]"><TrendingUp size={12} /> +18% vs last month</div>
                </div>
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <p className="text-xs text-[#6B7A99] mb-1">Pending Payout</p>
                  <p className="font-mono text-3xl font-bold text-[#FFB547]">£810</p>
                  <p className="text-xs text-[#6B7A99] mt-1">Next payout: 19 May 2025</p>
                  <Button variant="outline" size="sm" className="mt-3">Request Early Payout</Button>
                </div>
                <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <p className="text-xs text-[#6B7A99] mb-1">Total Earned (All Time)</p>
                  <p className="font-mono text-3xl font-bold text-[#F0F4FF]">£24,750</p>
                  <p className="text-xs text-[#6B7A99] mt-1">Since January 2024</p>
                  <Button variant="ghost" size="sm" className="mt-3" icon={<Download size={13} />}>Tax Statement</Button>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 border border-[#1E2D45]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Payout History</h3>
                  <Button variant="ghost" size="sm" icon={<Download size={13} />}>Export CSV</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-[#6B7A99] uppercase tracking-wider">
                        <th className="text-left py-2 pr-4">Date</th>
                        <th className="text-left py-2 pr-4">Sessions</th>
                        <th className="text-left py-2 pr-4">Amount</th>
                        <th className="text-left py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2D45]">
                      {PAYOUTS.map(p => (
                        <tr key={p.date} className="text-sm">
                          <td className="py-3 pr-4 text-[#F0F4FF]">{p.date}</td>
                          <td className="py-3 pr-4 text-[#6B7A99]">{p.sessions}</td>
                          <td className="py-3 pr-4 font-mono font-bold text-[#F0F4FF]">£{p.amount}</td>
                          <td className="py-3">
                            <Badge variant="verified" className="text-[10px]">✓ Paid</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </PageTransition>
  )
}
