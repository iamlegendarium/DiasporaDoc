import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Mail, Lock, Phone, Calendar, Shield, CreditCard,
  ChevronRight, ChevronLeft, CheckCircle, Eye, EyeOff, Plus, X,
  AlertTriangle
} from 'lucide-react'
import Button from '../components/ui/Button'
import Input, { Textarea, Select } from '../components/ui/Input'
import PageTransition from '../components/ui/PageTransition'
import { useToast } from '../context/ToastContext'

const STEPS = [
  { id: 1, label: 'Account',  icon: <User size={16} /> },
  { id: 2, label: 'Personal', icon: <Calendar size={16} /> },
  { id: 3, label: 'Medical',  icon: <Shield size={16} /> },
  { id: 4, label: 'Consent',  icon: <CheckCircle size={16} /> },
  { id: 5, label: 'Payment',  icon: <CreditCard size={16} /> },
]

const CONDITIONS = [
  'Hypertension', 'Type 2 Diabetes', 'Type 1 Diabetes', 'Asthma', 'Sickle Cell',
  'HIV/AIDS', 'Heart Disease', 'Kidney Disease', 'Mental Health Condition',
  'Cancer (current/history)', 'Epilepsy', 'Arthritis', 'Obesity', 'Thyroid Disorder',
]

/* ─── Tag Input ─── */
function TagInput({ label, placeholder, tags, onChange }) {
  const [input, setInput] = useState('')
  const add = () => {
    const v = input.trim()
    if (v && !tags.includes(v)) { onChange([...tags, v]); setInput('') }
  }
  return (
    <div>
      {label && <label className="text-sm font-medium text-[#F0F4FF] mb-1.5 block">{label}</label>}
      <div className="bg-[#0D1421] border border-[#1E2D45] rounded-xl p-3 focus-within:border-[#00C896]/60 transition-all min-h-[56px]">
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map(tag => (
            <span key={tag} className="chip">
              {tag}
              <button onClick={() => onChange(tags.filter(t => t !== tag))} className="hover:text-[#FF5C5C] transition-colors">
                <X size={10} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm text-[#F0F4FF] placeholder-[#6B7A99] outline-none"
          />
          <button onClick={add} className="text-[#00C896] hover:text-[#00D4AA] transition-colors">
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Steps ─── */
function Step1({ data, onChange }) {
  const [showPw, setShowPw] = useState(false)
  return (
    <div className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="First Name" placeholder="Adaeze" value={data.firstName} onChange={e => onChange('firstName', e.target.value)} />
        <Input label="Last Name" placeholder="Okafor" value={data.lastName} onChange={e => onChange('lastName', e.target.value)} />
      </div>
      <Input label="Email Address" type="email" placeholder="adaeze@example.com" prefix={<Mail size={15} />} value={data.email} onChange={e => onChange('email', e.target.value)} />
      <Input label="Phone Number" type="tel" placeholder="+44 7700 000000" prefix={<Phone size={15} />} value={data.phone} onChange={e => onChange('phone', e.target.value)} hint="We'll send your OTP to this number" />
      <div className="relative">
        <Input
          label="Password"
          type={showPw ? 'text' : 'password'}
          placeholder="At least 8 characters"
          prefix={<Lock size={15} />}
          suffix={
            <button onClick={() => setShowPw(v => !v)} type="button">
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          }
          value={data.password}
          onChange={e => onChange('password', e.target.value)}
        />
      </div>
      {data.phone && (
        <div className="bg-[#5B7FFF]/10 border border-[#5B7FFF]/20 rounded-xl p-4 flex items-center gap-3">
          <Phone size={16} className="text-[#5B7FFF] shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#5B7FFF]">OTP Verification</p>
            <p className="text-xs text-[#6B7A99]">In production, a 6-digit OTP will be sent via SMS (Twilio) to verify your number.</p>
          </div>
        </div>
      )}
    </div>
  )
}

function Step2({ data, onChange }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Date of Birth" type="date" value={data.dob} onChange={e => onChange('dob', e.target.value)} />
        <Select label="Gender" value={data.gender} onChange={e => onChange('gender', e.target.value)}>
          <option value="">Select gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Non-binary</option>
          <option>Prefer not to say</option>
        </Select>
      </div>
      <Select label="Ethnicity (optional)" value={data.ethnicity} onChange={e => onChange('ethnicity', e.target.value)}>
        <option value="">Prefer not to say</option>
        <option>Nigerian</option>
        <option>Ghanaian</option>
        <option>Kenyan</option>
        <option>South African</option>
        <option>Other African</option>
        <option>Mixed African heritage</option>
        <option>Other</option>
      </Select>
      <Input label="NHS Number (optional)" placeholder="xxx xxx xxxx" value={data.nhsNumber} onChange={e => onChange('nhsNumber', e.target.value)} hint="Found on your NHS letters, prescriptions, or NHS app" />
      <Select label="Country of Residence" value={data.country} onChange={e => onChange('country', e.target.value)}>
        <option value="">Select country</option>
        <option>United Kingdom</option>
        <option>Nigeria</option>
        <option>Ghana</option>
        <option>Other</option>
      </Select>
      <div className="border-t border-[#1E2D45] pt-5">
        <p className="text-sm font-semibold text-[#F0F4FF] mb-4">Emergency Contact</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Emergency Contact Name" placeholder="Chioma Okafor" value={data.emergencyName} onChange={e => onChange('emergencyName', e.target.value)} />
          <Input label="Emergency Contact Number" type="tel" placeholder="+44 7700 000001" value={data.emergencyPhone} onChange={e => onChange('emergencyPhone', e.target.value)} />
        </div>
      </div>
    </div>
  )
}

function Step3({ data, onChange }) {
  const toggleCondition = (c) => {
    const curr = data.conditions || []
    onChange('conditions', curr.includes(c) ? curr.filter(x => x !== c) : [...curr, c])
  }
  return (
    <div className="flex flex-col gap-6">
      <TagInput
        label="Current Medications"
        placeholder="Type medication name and press Enter..."
        tags={data.medications || []}
        onChange={v => onChange('medications', v)}
      />
      <TagInput
        label="Known Allergies"
        placeholder="Type allergy and press Enter..."
        tags={data.allergies || []}
        onChange={v => onChange('allergies', v)}
      />
      <div>
        <label className="text-sm font-medium text-[#F0F4FF] mb-3 block">Pre-existing Conditions</label>
        <div className="grid grid-cols-2 gap-2">
          {CONDITIONS.map(c => {
            const checked = (data.conditions || []).includes(c)
            return (
              <label key={c} className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${checked ? 'border-[#00C896]/40 bg-[#00C896]/10' : 'border-[#1E2D45] hover:border-[#1E2D45]'}`}>
                <input type="checkbox" checked={checked} onChange={() => toggleCondition(c)} className="accent-[#00C896]" />
                <span className="text-xs text-[#6B7A99]">{c}</span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Step4({ data, onChange }) {
  const [scrolledTerms, setScrolledTerms] = useState(false)
  const termsRef = useRef(null)
  const handleScroll = () => {
    const el = termsRef.current
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 20) setScrolledTerms(true)
  }
  return (
    <div className="flex flex-col gap-5">
      {/* GDPR */}
      <label className="flex items-start gap-3 p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45] cursor-pointer hover:border-[#00C896]/30 transition-all">
        <input type="checkbox" checked={data.gdpr || false} onChange={e => onChange('gdpr', e.target.checked)} className="accent-[#00C896] mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#F0F4FF]">GDPR Consent</p>
          <p className="text-xs text-[#6B7A99] mt-0.5 leading-relaxed">I consent to DiasporaDoc processing my personal and health data as described in the Privacy Policy. I understand I can withdraw consent at any time.</p>
        </div>
      </label>

      {/* Telemedicine consent + scrollable terms */}
      <div>
        <p className="text-sm font-semibold text-[#F0F4FF] mb-2">Telemedicine Consent Form</p>
        <div
          ref={termsRef}
          onScroll={handleScroll}
          className="bg-[#0D1421] border border-[#1E2D45] rounded-xl p-4 h-48 overflow-y-auto text-xs text-[#6B7A99] leading-relaxed mb-3"
        >
          <p className="font-semibold text-[#F0F4FF] mb-2">DiasporaDoc Telemedicine Consent Agreement</p>
          <p className="mb-2">By using DiasporaDoc's telemedicine services, you acknowledge and consent to the following:</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">1. Nature of Service:</strong> DiasporaDoc provides remote medical consultations via video call, chat, and asynchronous messaging. These consultations may not replicate the full experience of an in-person examination.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">2. Limitations:</strong> Telemedicine has inherent limitations. Your doctor may determine that your condition requires an in-person examination and will refer you accordingly.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">3. Emergency Care:</strong> DiasporaDoc is not an emergency service. In a medical emergency, call 999 immediately.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">4. Data Security:</strong> All consultations are end-to-end encrypted. Your health data is stored securely in compliance with UK GDPR and NHS data standards.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">5. Data Retention:</strong> Medical records are retained for a minimum of 8 years in accordance with NHS standard guidelines.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">6. Nigeria-Based Doctors:</strong> Doctors registered with the MDCN provide advisory consultations only and cannot prescribe medication for UK patients.</p>
          <p className="mb-2"><strong className="text-[#F0F4FF]">7. Recording:</strong> Consultations are not recorded unless explicitly agreed by both parties in writing.</p>
          <p>I have read and understood this consent form in its entirety and agree to proceed on this basis.</p>
        </div>
        <label className={`flex items-start gap-3 p-3 bg-[#0D1421] rounded-xl border cursor-pointer transition-all ${scrolledTerms ? 'border-[#1E2D45] hover:border-[#00C896]/30' : 'border-[#1E2D45] opacity-50 cursor-not-allowed'}`}>
          <input type="checkbox" disabled={!scrolledTerms} checked={data.teleconsent || false} onChange={e => onChange('teleconsent', e.target.checked)} className="accent-[#00C896] mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#F0F4FF]">Telemedicine Consent</p>
            <p className="text-xs text-[#6B7A99] mt-0.5">{!scrolledTerms ? '↑ Scroll to the bottom of the form to enable this checkbox' : 'I consent to receiving medical care via telemedicine as described above.'}</p>
          </div>
        </label>
      </div>

      {/* Data retention */}
      <label className="flex items-start gap-3 p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45] cursor-pointer hover:border-[#00C896]/30 transition-all">
        <input type="checkbox" checked={data.dataRetention || false} onChange={e => onChange('dataRetention', e.target.checked)} className="accent-[#00C896] mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#F0F4FF]">Data Retention Acknowledgement</p>
          <p className="text-xs text-[#6B7A99] mt-0.5">I acknowledge that my medical records will be retained for 8 years in line with NHS data retention standards, after which I may request erasure.</p>
        </div>
      </label>

      {/* Terms */}
      <label className="flex items-start gap-3 p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45] cursor-pointer hover:border-[#00C896]/30 transition-all">
        <input type="checkbox" checked={data.terms || false} onChange={e => onChange('terms', e.target.checked)} className="accent-[#00C896] mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#F0F4FF]">Terms of Service</p>
          <p className="text-xs text-[#6B7A99] mt-0.5">I have read and agree to the <span className="text-[#00C896] underline cursor-pointer">Terms of Service</span> and <span className="text-[#00C896] underline cursor-pointer">Privacy Policy</span>.</p>
        </div>
      </label>

      <div className="p-4 bg-[#FF5C5C]/10 border border-[#FF5C5C]/20 rounded-xl flex items-start gap-3">
        <AlertTriangle size={16} className="text-[#FF5C5C] shrink-0 mt-0.5" />
        <p className="text-xs text-[#6B7A99]">
          <strong className="text-[#FF5C5C]">Emergency Disclaimer:</strong> DiasporaDoc is not a substitute for emergency care. If you or someone else is in immediate danger, call <strong className="text-[#F0F4FF]">999</strong>. For mental health crises, contact the Samaritans on <strong className="text-[#F0F4FF]">116 123</strong>.
        </p>
      </div>
    </div>
  )
}

function Step5({ data, onChange }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#00C896]/10 border border-[#00C896]/20 rounded-xl p-4">
        <p className="text-sm font-semibold text-[#00C896]">💳 Payment Setup — Secure via Stripe</p>
        <p className="text-xs text-[#6B7A99] mt-1">You won't be charged until you book a consultation. Your card details are encrypted and handled by Stripe.</p>
      </div>

      {/* Mock Stripe card element */}
      <div className="bg-[#0D1421] border border-[#1E2D45] rounded-xl p-5">
        <p className="text-xs text-[#6B7A99] mb-4 font-semibold uppercase tracking-wider">Card Details</p>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-[#6B7A99] mb-1 block">Card Number</label>
            <div className="bg-[#04080F] border border-[#1E2D45] rounded-lg px-4 py-3 text-sm text-[#6B7A99] flex items-center justify-between">
              <span>4242 4242 4242 4242</span>
              <span className="text-[#5B7FFF] font-bold text-xs">VISA</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#6B7A99] mb-1 block">Expiry</label>
              <div className="bg-[#04080F] border border-[#1E2D45] rounded-lg px-4 py-3 text-sm text-[#6B7A99]">12 / 28</div>
            </div>
            <div>
              <label className="text-xs text-[#6B7A99] mb-1 block">CVC</label>
              <div className="bg-[#04080F] border border-[#1E2D45] rounded-lg px-4 py-3 text-sm text-[#6B7A99]">•••</div>
            </div>
          </div>
          <Input label="Name on card" placeholder="Adaeze Okafor" value={data.cardName || ''} onChange={e => onChange('cardName', e.target.value)} />
        </div>
        <div className="mt-4 pt-4 border-t border-[#1E2D45] flex items-center gap-2">
          <Shield size={14} className="text-[#00C896]" />
          <p className="text-xs text-[#6B7A99]">Secured by Stripe · PCI DSS Level 1 Compliant · 256-bit SSL encryption</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45]">
        <div className="flex gap-2 text-2xl">💳 🏦 📱</div>
        <div>
          <p className="text-sm font-semibold text-[#F0F4FF]">Multiple payment options</p>
          <p className="text-xs text-[#6B7A99]">Visa, Mastercard, Apple Pay, Google Pay, Bank Transfer</p>
        </div>
      </div>
    </div>
  )
}

export default function PatientRegistration() {
  const navigate = useNavigate()
  const toast = useToast()
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '',
    dob: '', gender: '', ethnicity: '', nhsNumber: '', country: 'United Kingdom',
    emergencyName: '', emergencyPhone: '',
    medications: [], allergies: [], conditions: [],
    gdpr: false, teleconsent: false, dataRetention: false, terms: false,
    cardName: '',
  })
  const [loading, setLoading] = useState(false)

  const update = (key, val) => setData(prev => ({ ...prev, [key]: val }))

  const canNext = () => {
    if (step === 1) return data.firstName && data.email && data.password && data.phone
    if (step === 2) return data.dob && data.gender && data.country
    if (step === 4) return data.gdpr && data.teleconsent && data.dataRetention && data.terms
    return true
  }

  const next = () => {
    if (step < 5) {
      setStep(s => s + 1)
      toast.success(`Step ${step} complete!`, `Moving to ${STEPS[step].label}`)
    }
  }

  const submit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    toast.success('Account created!', 'Welcome to DiasporaDoc. Let\'s find you a doctor.')
    navigate('/dashboard')
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F] flex flex-col items-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-xl">
          {/* Header */}
          <div className="text-center mb-7 sm:mb-10">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Create your <span className="gradient-text">DiasporaDoc</span> account
            </h1>
            <p className="text-[#6B7A99] text-sm">Secure, GDPR-compliant. Takes about 3 minutes.</p>
          </div>

          {/* Step indicators — icons only on mobile, labels on sm+ */}
          <div className="flex items-center mb-6 sm:mb-8">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    step > s.id ? 'bg-[#00C896] border-[#00C896] text-[#04080F]'
                    : step === s.id ? 'bg-[#00C896]/10 border-[#00C896] text-[#00C896]'
                    : 'bg-transparent border-[#1E2D45] text-[#6B7A99]'
                  }`}>
                    {step > s.id ? <CheckCircle size={14} /> : s.icon}
                  </div>
                  <span className={`hidden sm:block text-[10px] mt-1 ${step >= s.id ? 'text-[#00C896]' : 'text-[#6B7A99]'}`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px mx-1 sm:mx-2 transition-all" style={{ background: step > s.id ? '#00C896' : '#1E2D45' }} />
                )}
              </div>
            ))}
          </div>

          {/* Mobile step label */}
          <p className="sm:hidden text-center text-xs text-[#6B7A99] mb-5">
            Step {step} of {STEPS.length} — <span className="text-[#00C896] font-semibold">{STEPS[step - 1].label}</span>
          </p>

          {/* Form card */}
          <div className="glass rounded-2xl border border-[#1E2D45] p-5 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {['Create your account', 'Personal details', 'Medical background', 'Consent & agreements', 'Payment setup'][step - 1]}
                </h2>
                <p className="text-sm text-[#6B7A99] mb-6">
                  {['Your login credentials and contact info.', 'Help us personalise your care.', 'This helps doctors provide better care. All data is encrypted.', 'Required for compliance. Please read carefully.', 'Securely save a card for future bookings.'][step - 1]}
                </p>

                {step === 1 && <Step1 data={data} onChange={update} />}
                {step === 2 && <Step2 data={data} onChange={update} />}
                {step === 3 && <Step3 data={data} onChange={update} />}
                {step === 4 && <Step4 data={data} onChange={update} />}
                {step === 5 && <Step5 data={data} onChange={update} />}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#1E2D45]">
              <Button
                variant="ghost"
                onClick={() => setStep(s => s - 1)}
                disabled={step === 1}
                icon={<ChevronLeft size={16} />}
              >
                Back
              </Button>
              <span className="text-xs text-[#6B7A99]">Step {step} of {STEPS.length}</span>
              {step < 5 ? (
                <Button
                  disabled={!canNext()}
                  onClick={next}
                >
                  Continue <ChevronRight size={16} />
                </Button>
              ) : (
                <Button loading={loading} onClick={submit}>
                  Complete Registration
                </Button>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-[#6B7A99] mt-5 pb-6">
            Already have an account?{' '}
            <button onClick={() => navigate('/dashboard')} className="text-[#00C896] hover:underline">Sign in</button>
          </p>
        </div>
      </div>
    </PageTransition>
  )
}
