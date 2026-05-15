import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Video, MessageSquare, FileText, Calendar, Clock, Upload,
  CheckCircle, ChevronLeft, ChevronRight, Download, Bell
} from 'lucide-react'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import PageTransition from '../components/ui/PageTransition'
import { useToast } from '../context/ToastContext'
import { DOCTORS } from '../data/doctors'

const CONSULT_TYPES = [
  { id: 'video', label: 'Video Call', icon: <Video size={20} />, desc: 'Live 30-minute video consultation', price: 0 },
  { id: 'chat', label: 'Live Chat', icon: <MessageSquare size={20} />, desc: 'Real-time text consultation', price: -15 },
  { id: 'async', label: 'Async Message', icon: <FileText size={20} />, desc: 'Written response within 24 hours', price: -25 },
]

const TIMES = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM', '7:00 PM']
const STEPS = ['Type', 'Schedule', 'Details', 'Review', 'Confirmed']

function BookingStep({ title, subtitle, children }) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.25 }}
    >
      <h2 className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{title}</h2>
      <p className="text-sm text-[#6B7A99] mb-8">{subtitle}</p>
      {children}
    </motion.div>
  )
}

export default function BookingFlow() {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const doctor = DOCTORS.find(d => d.id === Number(doctorId)) || DOCTORS[0]

  const [step, setStep] = useState(1)
  const [consultType, setConsultType] = useState('video')
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [bookingRef] = useState('DD-' + Math.random().toString(36).toUpperCase().slice(2, 8))

  const today = new Date()
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return d
  })

  const selectedTypeData = CONSULT_TYPES.find(c => c.id === consultType)
  const finalPrice = doctor.price + (selectedTypeData?.price || 0)

  const confirm = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2500))
    setLoading(false)
    setStep(5)
    setConfirmed(true)
    toast.success('Booking confirmed!', `Ref: ${bookingRef}`)
  }

  if (confirmed) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-[#04080F] flex items-center justify-center px-4">
          <div className="w-full max-w-lg text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.5 }}>
              <div className="w-24 h-24 rounded-full bg-[#00C896]/10 border-2 border-[#00C896] flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-[#00C896]" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h1 className="text-3xl font-extrabold mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Booking <span className="gradient-text">Confirmed!</span>
              </h1>
              <p className="text-[#6B7A99] mb-8">Your consultation has been booked successfully.</p>

              <div className="glass rounded-2xl p-6 text-left mb-6 border border-[#1E2D45]">
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-[#1E2D45]">
                  <Avatar name={doctor.name} initials={doctor.initials} color={doctor.color} size="lg" />
                  <div>
                    <p className="font-bold text-[#F0F4FF]">{doctor.name}</p>
                    <p className="text-sm text-[#6B7A99]">{doctor.specialty}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Booking Ref', value: bookingRef },
                    { label: 'Type', value: selectedTypeData?.label },
                    { label: 'Date', value: selectedDate?.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }) },
                    { label: 'Time', value: `${selectedTime} (GMT)` },
                    { label: 'Duration', value: '30 minutes' },
                    { label: 'Amount Paid', value: `£${finalPrice}` },
                  ].map(row => (
                    <div key={row.label}>
                      <p className="text-xs text-[#6B7A99]">{row.label}</p>
                      <p className="text-sm font-semibold text-[#F0F4FF] font-mono">{row.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#5B7FFF]/10 border border-[#5B7FFF]/20 rounded-xl mb-6 text-left">
                <Bell size={16} className="text-[#5B7FFF] shrink-0" />
                <p className="text-sm text-[#6B7A99]">You'll receive a reminder <strong className="text-[#F0F4FF]">1 hour before</strong> your appointment via email and SMS.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="ghost" icon={<Download size={16} />} className="flex-1">
                  Download .ics
                </Button>
                <Button onClick={() => navigate('/dashboard')} className="flex-1">
                  Go to Dashboard
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F] px-4 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Doctor summary header */}
          <div className="glass rounded-2xl p-4 sm:p-5 border border-[#1E2D45] mb-6 sm:mb-8 flex items-center gap-3 sm:gap-4">
            <Avatar name={doctor.name} initials={doctor.initials} color={doctor.color} size="md" />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[#F0F4FF] text-sm sm:text-base truncate">{doctor.name}</p>
              <p className="text-xs sm:text-sm text-[#6B7A99]">{doctor.specialty} · {doctor.regBody}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-lg sm:text-xl font-bold text-[#F0F4FF]">£{finalPrice}</p>
              <p className="text-xs text-[#6B7A99]">per session</p>
            </div>
          </div>

          {/* Step indicators — numbers only on mobile */}
          <div className="flex items-center mb-6 sm:mb-10">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    step > i + 1 ? 'bg-[#00C896] border-[#00C896] text-[#04080F]'
                    : step === i + 1 ? 'bg-[#00C896]/10 border-[#00C896] text-[#00C896]'
                    : 'border-[#1E2D45] text-[#6B7A99]'
                  }`}>
                    {step > i + 1 ? <CheckCircle size={12} /> : i + 1}
                  </div>
                  <span className={`hidden sm:block text-[10px] mt-1 ${step >= i + 1 ? 'text-[#00C896]' : 'text-[#6B7A99]'}`}>{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px mx-1 sm:mx-1 mt-[-12px] sm:mt-[-14px] transition-all" style={{ background: step > i + 1 ? '#00C896' : '#1E2D45' }} />
                )}
              </div>
            ))}
          </div>

          {/* Mobile step label */}
          <p className="sm:hidden text-center text-xs text-[#6B7A99] mb-5 -mt-3">
            Step {step} of 4 — <span className="text-[#00C896] font-semibold">{STEPS[step - 1]}</span>
          </p>

          {/* Form */}
          <div className="glass rounded-2xl p-5 sm:p-8 border border-[#1E2D45]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <BookingStep key="1" title="Consultation type" subtitle="Choose how you'd like to consult.">
                  <div className="flex flex-col gap-4">
                    {CONSULT_TYPES.map(ct => {
                      const available = doctor.consultationTypes.includes(ct.id)
                      return (
                        <label
                          key={ct.id}
                          className={`flex items-center gap-4 p-5 rounded-xl border cursor-pointer transition-all ${
                            !available ? 'opacity-40 cursor-not-allowed' :
                            consultType === ct.id
                              ? 'border-[#00C896]/50 bg-[#00C896]/10'
                              : 'border-[#1E2D45] hover:border-[#00C896]/30'
                          }`}
                        >
                          <input type="radio" name="consult" value={ct.id} checked={consultType === ct.id} onChange={() => available && setConsultType(ct.id)} className="accent-[#00C896]" />
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${consultType === ct.id ? 'bg-[#00C896]/20 text-[#00C896]' : 'bg-[#1E2D45] text-[#6B7A99]'}`}>
                            {ct.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-[#F0F4FF]">{ct.label}</p>
                            <p className="text-xs text-[#6B7A99]">{ct.desc}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-bold text-[#F0F4FF]">£{doctor.price + ct.price}</p>
                            {ct.price < 0 && <p className="text-xs text-[#00D4AA]">Save £{Math.abs(ct.price)}</p>}
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </BookingStep>
              )}

              {step === 2 && (
                <BookingStep key="2" title="Pick your slot" subtitle="All times shown in GMT. Doctor is also in WAT (GMT+1).">
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-3">Select a Date</p>
                    {/* Scrollable row on mobile, grid on desktop */}
                    <div className="flex sm:grid sm:grid-cols-7 gap-2 overflow-x-auto no-scrollbar pb-1">
                      {days.map((day, i) => {
                        const isToday = i === 0
                        const selected = selectedDate?.toDateString() === day.toDateString()
                        return (
                          <button
                            key={i}
                            onClick={() => setSelectedDate(day)}
                            className={`flex flex-col items-center py-2.5 sm:py-3 rounded-xl text-xs border transition-all shrink-0 w-12 sm:w-auto ${
                              selected
                                ? 'bg-[#00C896] text-[#04080F] border-[#00C896] font-bold'
                                : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/40'
                            }`}
                          >
                            <span className="text-[9px] sm:text-xs">{isToday ? 'Today' : day.toLocaleDateString('en', { weekday: 'short' })}</span>
                            <span className="font-bold text-sm mt-0.5">{day.getDate()}</span>
                            <span className="text-[9px] mt-0.5">{day.toLocaleDateString('en', { month: 'short' })}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {selectedDate && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                      <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-3">Available Times</p>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {TIMES.map(time => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all ${
                              selectedTime === time
                                ? 'bg-[#00C896]/10 border-[#00C896]/60 text-[#00C896]'
                                : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/30'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </BookingStep>
              )}

              {step === 3 && (
                <BookingStep key="3" title="Consultation details" subtitle="Help your doctor prepare for your appointment.">
                  <div className="flex flex-col gap-5">
                    <div>
                      <label className="text-sm font-medium text-[#F0F4FF] mb-1.5 block">Reason for consultation</label>
                      <textarea
                        value={reason}
                        onChange={e => setReason(e.target.value)}
                        placeholder="Please describe your symptoms or reason for booking. The more detail you provide, the better your doctor can prepare..."
                        rows={5}
                        className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 resize-none transition-all"
                      />
                      <p className="text-xs text-[#6B7A99] mt-1">{reason.length} / 1000 characters</p>
                    </div>

                    <div className="border-2 border-dashed border-[#1E2D45] rounded-xl p-6 text-center hover:border-[#00C896]/30 transition-all cursor-pointer">
                      <Upload size={24} className="text-[#6B7A99] mx-auto mb-2" />
                      <p className="text-sm font-medium text-[#F0F4FF]">Upload test results or images</p>
                      <p className="text-xs text-[#6B7A99] mt-1">PDF, JPG, PNG — max 10MB. End-to-end encrypted.</p>
                      <Button variant="ghost" size="sm" className="mt-4">Choose Files</Button>
                    </div>
                  </div>
                </BookingStep>
              )}

              {step === 4 && (
                <BookingStep key="4" title="Review & confirm" subtitle="Please review your booking details before paying.">
                  <div className="flex flex-col gap-4">
                    <div className="bg-[#0D1421] rounded-xl border border-[#1E2D45] overflow-hidden">
                      <div className="px-5 py-4 border-b border-[#1E2D45]">
                        <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider">Booking Summary</p>
                      </div>
                      <div className="divide-y divide-[#1E2D45]">
                        {[
                          { label: 'Doctor', value: doctor.name },
                          { label: 'Specialty', value: doctor.specialty },
                          { label: 'Type', value: selectedTypeData?.label },
                          { label: 'Date', value: selectedDate?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) },
                          { label: 'Time', value: `${selectedTime} GMT` },
                          { label: 'Duration', value: '30 minutes' },
                        ].map(row => (
                          <div key={row.label} className="flex items-center justify-between px-5 py-3">
                            <span className="text-sm text-[#6B7A99]">{row.label}</span>
                            <span className="text-sm font-medium text-[#F0F4FF]">{row.value}</span>
                          </div>
                        ))}
                        <div className="flex items-center justify-between px-5 py-4 bg-[#00C896]/5">
                          <span className="font-semibold text-[#F0F4FF]">Total</span>
                          <span className="font-mono text-xl font-bold text-[#00C896]">£{finalPrice}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45] flex gap-3 items-start">
                      <CheckCircle size={16} className="text-[#00C896] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#6B7A99]">
                        <strong className="text-[#F0F4FF]">Cancellation policy:</strong> Free cancellation up to 4 hours before your appointment. Within 4 hours, a 50% cancellation fee applies.
                      </p>
                    </div>

                    {doctor.advisory && (
                      <div className="p-4 bg-[#FFB547]/10 border border-[#FFB547]/20 rounded-xl">
                        <p className="text-xs text-[#FFB547]">
                          ⚠️ <strong>Advisory only:</strong> This doctor cannot prescribe medication for UK patients.
                        </p>
                      </div>
                    )}
                  </div>
                </BookingStep>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#1E2D45]">
              <Button variant="ghost" size="sm" onClick={() => { if (step > 1) setStep(s => s - 1) }} disabled={step <= 1} icon={<ChevronLeft size={15} />}>
                Back
              </Button>
              <span className="text-xs text-[#6B7A99]">{step} of 4</span>
              {step < 4 ? (
                <Button
                  size="sm"
                  disabled={
                    (step === 2 && (!selectedDate || !selectedTime)) ||
                    (step === 3 && !reason.trim())
                  }
                  onClick={() => setStep(s => s + 1)}
                >
                  Continue <ChevronRight size={15} />
                </Button>
              ) : (
                <Button size="sm" loading={loading} onClick={confirm} className="glow-accent">
                  Pay £{finalPrice}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
