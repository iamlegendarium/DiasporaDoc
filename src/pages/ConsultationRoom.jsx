import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mic, MicOff, Video, VideoOff, Phone, MessageSquare,
  FileText, Maximize, Wifi, Clock, Send, X, Download,
  ChevronRight, Shield, Activity
} from 'lucide-react'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import { useToast } from '../context/ToastContext'
import { DOCTORS } from '../data/doctors'

const doctor = DOCTORS[0]

const CHAT_MESSAGES = [
  { id: 1, from: 'doctor', text: 'Hello! How are you feeling today?', time: '14:30' },
  { id: 2, from: 'patient', text: 'I\'ve been having some dizziness in the mornings.', time: '14:31' },
  { id: 3, from: 'doctor', text: 'I see. Is this happening every morning or intermittently?', time: '14:31' },
]

function VideoPlaceholder({ name, initials, color, label, isSmall = false }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 bg-[#0D1421] rounded-2xl ${isSmall ? 'h-full' : 'h-full'} relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at center, ${color}, transparent 70%)` }} />
      <Avatar name={name} initials={initials} color={color} size={isSmall ? 'lg' : '2xl'} />
      <p className={`text-[#6B7A99] ${isSmall ? 'text-xs' : 'text-sm'} font-medium`}>{name}</p>
      {!isSmall && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0D1421]/80 rounded-full border border-[#1E2D45] text-xs text-[#6B7A99]">
          <Activity size={10} className="text-[#00C896]" />
          Connecting...
        </div>
      )}
      <div className="absolute bottom-3 left-3 text-xs text-[#6B7A99] bg-[#04080F]/60 px-2 py-1 rounded-lg">{label}</div>
    </div>
  )
}

export default function ConsultationRoom() {
  const navigate = useNavigate()
  const toast = useToast()
  const [muted, setMuted] = useState(false)
  const [cameraOn, setCameraOn] = useState(true)
  const [chatOpen, setChatOpen] = useState(true)
  const [notesOpen, setNotesOpen] = useState(false)
  const [messages, setMessages] = useState(CHAT_MESSAGES)
  const [input, setInput] = useState('')
  const [elapsed, setElapsed] = useState(0)
  const [callActive, setCallActive] = useState(true)
  const [quality, setQuality] = useState(4)
  const [notes, setNotes] = useState('')
  const [showEndConfirm, setShowEndConfirm] = useState(false)
  const chatRef = useRef(null)

  useEffect(() => {
    if (!callActive) return
    const timer = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(timer)
  }, [callActive])

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages])

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const sendMessage = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), from: 'patient', text: input, time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'doctor', text: 'Thank you for sharing that. Let me address each point.', time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) }])
    }, 1500)
  }

  const endCall = () => {
    setCallActive(false)
    setShowEndConfirm(false)
    toast.success('Call ended', `Duration: ${formatTime(elapsed)}`)
    setTimeout(() => navigate('/dashboard'), 2000)
  }

  if (!callActive) {
    return (
      <div className="min-h-screen bg-[#04080F] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 flex items-center justify-center mx-auto mb-4">
            <Phone size={28} className="text-[#FF5C5C]" />
          </div>
          <h2 className="text-xl font-bold mb-2">Call ended</h2>
          <p className="text-[#6B7A99] text-sm">Duration: {formatTime(elapsed)} · Redirecting...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-[#04080F] flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-[#0D1421] border-b border-[#1E2D45] z-10 shrink-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#00D4AA] pulse-dot" />
            <span className="text-xs sm:text-sm font-semibold text-[#F0F4FF] hidden xs:block">Live Consultation</span>
          </div>
          <div className="flex items-center gap-1 text-xs sm:text-sm font-mono text-[#FFB547]">
            <Clock size={13} />
            {formatTime(elapsed)}
          </div>
          <div className="hidden sm:flex items-center gap-1 text-xs text-[#6B7A99]">
            <Wifi size={12} className={quality >= 3 ? 'text-[#00D4AA]' : 'text-[#FF5C5C]'} />
            {quality >= 4 ? 'Excellent' : 'Good'}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Avatar name={doctor.name} initials={doctor.initials} color={doctor.color} size="sm" />
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-[#F0F4FF]">{doctor.name}</p>
            <p className="text-[10px] text-[#6B7A99]">{doctor.specialty}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 text-[10px] text-[#6B7A99] border border-[#1E2D45] px-2 py-1 rounded-full">
            <Shield size={10} className="text-[#00C896]" /> Encrypted
          </div>
        </div>
      </div>

      {/* Main room layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left panel — patient summary (desktop side panel / mobile bottom sheet) */}
        <AnimatePresence>
          {notesOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="hidden md:block bg-[#0D1421] border-r border-[#1E2D45] overflow-y-auto shrink-0"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-bold">Patient Summary</p>
                  <button onClick={() => setNotesOpen(false)} className="text-[#6B7A99] hover:text-[#F0F4FF]">
                    <X size={14} />
                  </button>
                </div>
                <div className="flex flex-col gap-3 text-xs">
                  {[
                    { label: 'Patient', value: 'Chisom O., 34' },
                    { label: 'NHS No.', value: 'Not provided' },
                    { label: 'Conditions', value: 'Hypertension' },
                    { label: 'Medications', value: 'Amlodipine 5mg' },
                    { label: 'Allergies', value: 'Penicillin' },
                    { label: 'Reason', value: 'BP review, medication check' },
                  ].map(r => (
                    <div key={r.label} className="bg-[#04080F] rounded-lg p-3 border border-[#1E2D45]">
                      <p className="text-[#6B7A99] mb-0.5">{r.label}</p>
                      <p className="text-[#F0F4FF] font-medium">{r.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2">Live Notes</p>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={6}
                    placeholder="Type notes here..."
                    className="w-full bg-[#04080F] border border-[#1E2D45] rounded-xl p-3 text-xs text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 resize-none"
                  />
                  <p className="text-[10px] text-[#6B7A99] mt-1">Auto-saved · Encrypted</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Centre — video */}
        <div className="flex-1 flex flex-col gap-2 p-2 sm:p-3 overflow-hidden min-h-0">
          {/* Main video — doctor */}
          <div className="flex-1 relative rounded-2xl overflow-hidden border border-[#1E2D45]">
            <VideoPlaceholder
              name={doctor.name}
              initials={doctor.initials}
              color={doctor.color}
              label="Dr. Adaeze Okonkwo · Camera simulated"
            />
            {/* PiP — patient */}
            <div className="absolute bottom-4 right-4 w-36 h-24 rounded-xl border border-[#1E2D45] overflow-hidden shadow-2xl">
              <VideoPlaceholder
                name="You"
                initials="AO"
                color="#5B7FFF"
                label="You"
                isSmall
              />
              {!cameraOn && (
                <div className="absolute inset-0 bg-[#04080F] flex items-center justify-center">
                  <VideoOff size={20} className="text-[#6B7A99]" />
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 py-1 sm:py-2 flex-wrap">
            <button
              onClick={() => setMuted(v => !v)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${
                muted ? 'bg-[#FF5C5C]/10 border-[#FF5C5C]/30 text-[#FF5C5C]' : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/30 hover:text-[#F0F4FF]'
              }`}
            >
              {muted ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            <button
              onClick={() => setCameraOn(v => !v)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${
                !cameraOn ? 'bg-[#FF5C5C]/10 border-[#FF5C5C]/30 text-[#FF5C5C]' : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/30 hover:text-[#F0F4FF]'
              }`}
            >
              {cameraOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            <button
              onClick={() => setShowEndConfirm(true)}
              className="w-14 h-14 rounded-full bg-[#FF5C5C] flex items-center justify-center text-white shadow-lg hover:bg-[#ff7070] transition-all"
            >
              <Phone size={22} className="rotate-[135deg]" />
            </button>

            <button
              onClick={() => { setChatOpen(v => !v); setNotesOpen(false) }}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border relative ${
                chatOpen ? 'bg-[#5B7FFF]/10 border-[#5B7FFF]/30 text-[#5B7FFF]' : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#5B7FFF]/30'
              }`}
            >
              <MessageSquare size={20} />
            </button>

            <button
              onClick={() => { setNotesOpen(v => !v); setChatOpen(false) }}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${
                notesOpen ? 'bg-[#00C896]/10 border-[#00C896]/30 text-[#00C896]' : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/30'
              }`}
            >
              <FileText size={20} />
            </button>
          </div>
        </div>

        {/* Right panel — chat (side on desktop, bottom sheet on mobile) */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-[#0D1421] border-t md:border-t-0 md:border-l border-[#1E2D45] flex flex-col md:w-[300px] md:shrink-0 h-[240px] md:h-auto"
            >
              <div className="p-4 border-b border-[#1E2D45] flex items-center justify-between">
                <p className="text-sm font-bold">In-call Chat</p>
                <button onClick={() => setChatOpen(false)} className="text-[#6B7A99] hover:text-[#F0F4FF]">
                  <X size={14} />
                </button>
              </div>

              <div ref={chatRef} className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex flex-col gap-1 ${msg.from === 'patient' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                      msg.from === 'patient'
                        ? 'bg-[#00C896]/10 border border-[#00C896]/20 text-[#F0F4FF]'
                        : 'bg-[#1E2D45] text-[#F0F4FF]'
                    }`}>
                      {msg.text}
                    </div>
                    <p className="text-[10px] text-[#6B7A99] px-1">{msg.time}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-[#1E2D45] flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 bg-[#04080F] border border-[#1E2D45] rounded-xl px-3 py-2 text-xs text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all"
                />
                <button
                  onClick={sendMessage}
                  className="w-9 h-9 rounded-xl bg-[#00C896] text-[#04080F] flex items-center justify-center hover:bg-[#00D4AA] transition-all"
                >
                  <Send size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* End call confirmation modal */}
      <AnimatePresence>
        {showEndConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#04080F]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl p-8 max-w-sm w-full border border-[#1E2D45] text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 flex items-center justify-center mx-auto mb-4">
                <Phone size={24} className="text-[#FF5C5C] rotate-[135deg]" />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>End Consultation?</h3>
              <p className="text-sm text-[#6B7A99] mb-6">
                Duration so far: <span className="font-mono text-[#FFB547]">{formatTime(elapsed)}</span>.
                Your consultation notes and any prescriptions will be saved.
              </p>
              <div className="flex gap-3">
                <Button variant="ghost" className="flex-1" onClick={() => setShowEndConfirm(false)}>
                  Keep Going
                </Button>
                <Button variant="danger" className="flex-1" onClick={endCall}>
                  End Call
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
