import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Calendar, Clock, Video, MessageSquare, FileText, Pill,
  ChevronRight, Download, Send, Bell, Activity, Users,
  Mail, Plus, RefreshCw, AlertCircle
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import PageTransition from '../components/ui/PageTransition'
import { useToast } from '../context/ToastContext'
import { DOCTORS } from '../data/doctors'

const APPOINTMENTS = [
  {
    id: 1,
    doctor: DOCTORS[0],
    date: new Date(Date.now() + 2 * 60 * 60 * 1000),
    type: 'video',
    status: 'upcoming',
    reason: 'Hypertension review and medication check',
    joinable: true,
  },
  {
    id: 2,
    doctor: DOCTORS[2],
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    type: 'video',
    status: 'upcoming',
    reason: 'PCOS follow-up consultation',
    joinable: false,
  },
]

const PAST_CONSULTS = [
  { id: 1, doctor: DOCTORS[0], date: new Date('2025-05-01'), type: 'video', diagnosis: 'Hypertension Stage 1', notes: 'Lifestyle changes recommended. Medication adjusted.' },
  { id: 2, doctor: DOCTORS[1], date: new Date('2025-04-15'), type: 'chat', diagnosis: 'Generalised Anxiety Disorder', notes: 'CBT referral suggested. Follow-up in 4 weeks.' },
  { id: 3, doctor: DOCTORS[4], date: new Date('2025-03-28'), type: 'video', diagnosis: 'Post-inflammatory hyperpigmentation', notes: 'Topical hydroquinone prescribed. Sun protection advised.' },
]

const PRESCRIPTIONS = [
  { id: 1, drug: 'Amlodipine 5mg', dosage: '1 tablet daily', duration: '3 months', doctor: DOCTORS[0], date: new Date('2025-05-01'), active: true },
  { id: 2, drug: 'Sertraline 50mg', dosage: '1 tablet in the morning', duration: '6 months', doctor: DOCTORS[1], date: new Date('2025-04-15'), active: true },
]

const MESSAGES = [
  { id: 1, doctor: DOCTORS[0], preview: 'Your blood pressure readings look better this week. Keep up with...', time: '2h ago', unread: 2 },
  { id: 2, doctor: DOCTORS[1], preview: 'Following up on our session — have you had a chance to try the...', time: '1d ago', unread: 0 },
]

function StatCard({ icon, label, value, sub, color = '#00C896', onClick }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="glass rounded-2xl p-6 border border-[#1E2D45] card-hover cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
        <ChevronRight size={16} className="text-[#1E2D45]" />
      </div>
      <p className="font-mono text-2xl font-bold text-[#F0F4FF]">{value}</p>
      <p className="text-sm text-[#6B7A99] mt-0.5">{label}</p>
      {sub && <p className="text-xs text-[#00C896] mt-1">{sub}</p>}
    </motion.div>
  )
}

function CountdownTimer({ targetDate }) {
  const diff = Math.max(0, targetDate - Date.now())
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  return (
    <span className="font-mono text-[#00C896] font-bold">
      {h}h {m}m
    </span>
  )
}

export default function PatientDashboard() {
  const navigate = useNavigate()
  const toast = useToast()
  const [activeTab, setActiveTab] = useState('appointments')
  const [messageInput, setMessageInput] = useState('')
  const [activeConversation, setActiveConversation] = useState(null)

  const nextAppt = APPOINTMENTS[0]

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-[#6B7A99]">Good afternoon,</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Welcome back, <span className="gradient-text">Chioma</span> 👋
              </h1>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button className="relative p-2.5 glass rounded-xl border border-[#1E2D45] hover:border-[#00C896]/30 transition-all">
                <Bell size={18} className="text-[#6B7A99]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF5C5C] rounded-full" />
              </button>
              <Button onClick={() => navigate('/book')} icon={<Plus size={16} />} size="sm">
                Book Consultation
              </Button>
            </div>
          </div>

          {/* Next appointment banner */}
          {nextAppt && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-5 sm:p-6 border border-[#00C896]/30 glow-accent mb-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar name={nextAppt.doctor.name} initials={nextAppt.doctor.initials} color={nextAppt.doctor.color} size="lg" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge variant="accent" className="text-[10px]">Next Appointment</Badge>
                      {nextAppt.joinable && <Badge variant="verified" className="text-[10px] pulse-dot">● Joinable Now</Badge>}
                    </div>
                    <p className="font-bold text-[#F0F4FF]">{nextAppt.doctor.name}</p>
                    <p className="text-sm text-[#6B7A99]">{nextAppt.doctor.specialty}</p>
                    <div className="flex flex-wrap gap-3 mt-1 text-xs text-[#6B7A99]">
                      <span className="flex items-center gap-1"><Calendar size={11} /> {nextAppt.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {nextAppt.date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} GMT</span>
                      <span className="flex items-center gap-1"><Video size={11} /> Video</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  {!nextAppt.joinable && (
                    <div className="text-center">
                      <p className="text-xs text-[#6B7A99]">Starts in</p>
                      <CountdownTimer targetDate={nextAppt.date} />
                    </div>
                  )}
                  <Button
                    disabled={!nextAppt.joinable}
                    onClick={() => navigate('/consultation-room')}
                    icon={<Video size={16} />}
                    size="sm"
                  >
                    {nextAppt.joinable ? 'Join Call' : 'Waiting Room'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => toast.info('Reschedule', 'Contact support to reschedule.')}>
                    Reschedule
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={<Calendar size={18} />} label="Upcoming Appointments" value={APPOINTMENTS.length} sub="Next in 2 hours" color="#00C896" onClick={() => setActiveTab('appointments')} />
            <StatCard icon={<Activity size={18} />} label="Past Consultations" value={PAST_CONSULTS.length} sub="Last: 14 days ago" color="#5B7FFF" onClick={() => setActiveTab('records')} />
            <StatCard icon={<Pill size={18} />} label="Active Prescriptions" value={PRESCRIPTIONS.filter(p => p.active).length} sub="2 active" color="#FFB547" onClick={() => setActiveTab('prescriptions')} />
            <StatCard icon={<Mail size={18} />} label="Unread Messages" value={MESSAGES.reduce((a, m) => a + m.unread, 0)} sub="From Dr. Okonkwo" color="#FF5C5C" onClick={() => setActiveTab('messages')} />
          </div>

          {/* Main tabs */}
          <div className="flex gap-1 bg-[#0D1421] rounded-xl p-1 mb-6 overflow-x-auto no-scrollbar max-w-full">
            {['appointments', 'records', 'prescriptions', 'messages'].map(tab => (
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

          {/* Tab content */}
          {activeTab === 'appointments' && (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Upcoming Appointments</h2>
              {APPOINTMENTS.map(appt => (
                <div key={appt.id} className="glass rounded-2xl p-6 border border-[#1E2D45] flex items-center gap-5 flex-wrap">
                  <Avatar name={appt.doctor.name} initials={appt.doctor.initials} color={appt.doctor.color} size="lg" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#F0F4FF]">{appt.doctor.name}</p>
                    <p className="text-sm text-[#6B7A99]">{appt.reason}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-[#6B7A99]">
                      <span className="flex items-center gap-1"><Calendar size={11} /> {appt.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {appt.date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="flex items-center gap-1"><Video size={11} /> Video Call</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {appt.joinable
                      ? <Button onClick={() => navigate('/consultation-room')} icon={<Video size={14} />}>Join Now</Button>
                      : <Button variant="ghost" disabled>Join Call</Button>
                    }
                    <Button variant="ghost" size="sm">Cancel</Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'records' && (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Consultation History</h2>
              {PAST_CONSULTS.map(c => (
                <div key={c.id} className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <div className="flex items-start gap-4 flex-wrap">
                    <Avatar name={c.doctor.name} initials={c.doctor.initials} color={c.doctor.color} size="md" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                        <p className="font-bold text-[#F0F4FF]">{c.doctor.name}</p>
                        <span className="text-xs text-[#6B7A99]">{c.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#00C896] mb-1">{c.diagnosis}</p>
                      <p className="text-sm text-[#6B7A99]">{c.notes}</p>
                      <div className="flex gap-2 mt-3">
                        <Button variant="ghost" size="sm" icon={<Download size={13} />}>Download Notes PDF</Button>
                        <Button variant="ghost" size="sm" icon={<RefreshCw size={13} />}>Book Follow-up</Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Active Prescriptions</h2>
              {PRESCRIPTIONS.map(rx => (
                <div key={rx.id} className="glass rounded-2xl p-6 border border-[#1E2D45]">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FFB547]/10 border border-[#FFB547]/20 flex items-center justify-center">
                        <Pill size={18} className="text-[#FFB547]" />
                      </div>
                      <div>
                        <p className="font-bold text-[#F0F4FF]">{rx.drug}</p>
                        <p className="text-sm text-[#6B7A99]">{rx.dosage}</p>
                        <p className="text-xs text-[#6B7A99] mt-0.5">Duration: {rx.duration} · Prescribed: {rx.date.toLocaleDateString('en-GB')}</p>
                        <p className="text-xs text-[#6B7A99]">By: {rx.doctor.name}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {rx.active && <Badge variant="verified">Active</Badge>}
                      <Button variant="ghost" size="sm" icon={<Download size={13} />}>Download</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="grid md:grid-cols-3 gap-4 min-h-[500px]">
              {/* Conversation list — hidden on mobile when a thread is open */}
              <div className={`${activeConversation ? 'hidden md:flex' : 'flex'} flex-col glass rounded-2xl border border-[#1E2D45] overflow-hidden`}>
                <div className="p-4 border-b border-[#1E2D45] shrink-0">
                  <p className="font-semibold text-sm">Messages</p>
                </div>
                <div className="overflow-y-auto flex-1">
                  {MESSAGES.map(msg => (
                    <div
                      key={msg.id}
                      onClick={() => setActiveConversation(msg)}
                      className={`p-4 cursor-pointer hover:bg-[#1E2D45]/30 transition-all border-b border-[#1E2D45] ${activeConversation?.id === msg.id ? 'bg-[#1E2D45]/30' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar name={msg.doctor.name} initials={msg.doctor.initials} color={msg.doctor.color} size="sm" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold text-[#F0F4FF] truncate">{msg.doctor.name}</p>
                            {msg.unread > 0 && <span className="bg-[#00C896] text-[#04080F] text-[9px] font-bold rounded-full px-1.5">{msg.unread}</span>}
                          </div>
                          <p className="text-[10px] text-[#6B7A99] truncate">{msg.preview}</p>
                          <p className="text-[10px] text-[#3A4A60] mt-0.5">{msg.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message thread — full width on mobile when open, hidden when no selection */}
              <div className={`${activeConversation ? 'flex' : 'hidden md:flex'} md:col-span-2 glass rounded-2xl border border-[#1E2D45] flex-col`}>
                {activeConversation ? (
                  <>
                    <div className="p-4 border-b border-[#1E2D45] flex items-center gap-3">
                      {/* Back button on mobile */}
                      <button
                        onClick={() => setActiveConversation(null)}
                        className="md:hidden p-1.5 -ml-1 text-[#6B7A99] hover:text-[#F0F4FF] transition-colors"
                        aria-label="Back to conversations"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
                      </button>
                      <Avatar name={activeConversation.doctor.name} initials={activeConversation.doctor.initials} color={activeConversation.doctor.color} size="sm" />
                      <div>
                        <p className="text-sm font-semibold">{activeConversation.doctor.name}</p>
                        <p className="text-[10px] text-[#6B7A99]">{activeConversation.doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
                      <div className="flex gap-2 max-w-xs sm:max-w-sm">
                        <Avatar name={activeConversation.doctor.name} initials={activeConversation.doctor.initials} color={activeConversation.doctor.color} size="sm" />
                        <div className="bg-[#1E2D45] rounded-2xl rounded-tl-sm px-4 py-3">
                          <p className="text-xs text-[#F0F4FF]">{activeConversation.preview}</p>
                          <p className="text-[9px] text-[#6B7A99] mt-1">{activeConversation.time}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 max-w-xs sm:max-w-sm ml-auto flex-row-reverse">
                        <Avatar name="You" initials="CO" color="#00C896" size="sm" />
                        <div className="bg-[#00C896]/10 border border-[#00C896]/20 rounded-2xl rounded-tr-sm px-4 py-3">
                          <p className="text-xs text-[#F0F4FF]">Thank you doctor, I'll try those exercises. Should I also continue the medication?</p>
                          <p className="text-[9px] text-[#6B7A99] mt-1">1h ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-t border-[#1E2D45] flex gap-2">
                      <input
                        value={messageInput}
                        onChange={e => setMessageInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-2.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all"
                        onKeyDown={e => { if (e.key === 'Enter' && messageInput.trim()) { toast.success('Sent!'); setMessageInput('') } }}
                      />
                      <Button size="sm" onClick={() => { if (messageInput.trim()) { toast.success('Message sent!'); setMessageInput('') } }} icon={<Send size={15} />}>
                        Send
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-center p-8">
                    <div>
                      <MessageSquare size={40} className="text-[#1E2D45] mx-auto mb-3" />
                      <p className="font-semibold text-[#6B7A99]">Select a conversation</p>
                      <p className="text-xs text-[#6B7A99] mt-1">Choose a doctor to view your messages</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Safeguarding banner — would be triggered by crisis keyword detection */}
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:w-96 z-40">
          {/* This would appear automatically based on keyword detection */}
        </div>
      </div>
    </PageTransition>
  )
}
