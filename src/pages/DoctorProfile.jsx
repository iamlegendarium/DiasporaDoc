import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, MapPin, Clock, Video, MessageSquare, FileText,
  GraduationCap, Star, ChevronLeft, ChevronRight, Shield, Globe
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import StarRating from '../components/ui/StarRating'
import PageTransition from '../components/ui/PageTransition'
import { DOCTORS } from '../data/doctors'

const MOCK_REVIEWS = [
  { id: 1, name: 'Adaora M.', rating: 5, date: '12 May 2025', text: 'Absolutely brilliant consultation. The doctor was thorough, listened carefully and explained everything in a way I could understand. Will definitely book again.' },
  { id: 2, name: 'Kunle T.', rating: 5, date: '8 May 2025', text: 'Really appreciated the cultural understanding. No need to over-explain things that a Nigerian doctor just inherently understands. Very professional.' },
  { id: 3, name: 'Ngozi F.', rating: 4, date: '2 May 2025', text: 'Great experience overall. The video quality was excellent and the consultation was on time. The prescription was sent within an hour.' },
  { id: 4, name: 'Emeka C.', rating: 5, date: '28 Apr 2025', text: 'This service is a godsend for those of us who struggle to find culturally competent doctors in the UK. Highly recommend.' },
]

const TIMES = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM']

export default function DoctorProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const doctor = DOCTORS.find(d => d.id === Number(id)) || DOCTORS[0]

  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [reviewPage, setReviewPage] = useState(0)
  const [activeTab, setActiveTab] = useState('about')

  const today = new Date()
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return d
  })

  const reviewsPerPage = 2
  const reviewSlice = MOCK_REVIEWS.slice(reviewPage * reviewsPerPage, (reviewPage + 1) * reviewsPerPage)

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back */}
          <button
            onClick={() => navigate('/doctors')}
            className="flex items-center gap-2 text-sm text-[#6B7A99] hover:text-[#F0F4FF] transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Doctors
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Doctor header card */}
              <div className="glass rounded-2xl p-5 sm:p-8 border border-[#1E2D45]">
                <div className="flex flex-col sm:flex-row gap-6">
                  <Avatar name={doctor.name} initials={doctor.initials} color={doctor.color} size="2xl" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
                      <div>
                        <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                          {doctor.name}
                        </h1>
                        <p className="text-[#6B7A99] text-sm mt-0.5">{doctor.title}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant={doctor.location === 'uk' ? 'verified' : 'advisory'}>
                          <Shield size={11} /> {doctor.regBody} Verified
                        </Badge>
                        {doctor.advisory && <Badge variant="warning">Advisory Only</Badge>}
                      </div>
                    </div>

                    <p className="text-[#00C896] font-semibold mb-1">{doctor.specialty}</p>
                    {doctor.subSpecialty && <p className="text-sm text-[#6B7A99] mb-3">{doctor.subSpecialty}</p>}

                    <div className="flex flex-wrap gap-4 text-sm text-[#6B7A99] mb-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {doctor.location === 'uk' ? '🇬🇧 United Kingdom' : '🇳🇬 Nigeria'}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Globe size={14} />
                        {doctor.languages.join(', ')}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} />
                        30-min sessions
                      </div>
                    </div>

                    <StarRating rating={doctor.rating} count={doctor.reviewCount} />

                    <div className="flex flex-wrap gap-1 mt-4">
                      {doctor.consultationTypes.map(ct => (
                        <div key={ct} className="flex items-center gap-1.5 text-xs text-[#6B7A99] border border-[#1E2D45] px-3 py-1 rounded-full">
                          {ct === 'video' && <Video size={11} />}
                          {ct === 'chat' && <MessageSquare size={11} />}
                          {ct === 'async' && <FileText size={11} />}
                          {ct.charAt(0).toUpperCase() + ct.slice(1)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 bg-[#0D1421] rounded-xl p-1 overflow-x-auto no-scrollbar">
                {['about', 'expertise', 'education', 'reviews'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 px-4 sm:px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                      activeTab === tab
                        ? 'bg-[#00C896] text-[#04080F]'
                        : 'text-[#6B7A99] hover:text-[#F0F4FF]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="glass rounded-2xl p-5 sm:p-8 border border-[#1E2D45]">
                {activeTab === 'about' && (
                  <div>
                    <h2 className="text-lg font-bold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>About {doctor.name}</h2>
                    <p className="text-sm text-[#6B7A99] leading-7">{doctor.bio}</p>
                    <div className="mt-6 grid grid-cols-3 gap-4">
                      {[
                        { label: 'Consultations', value: '200+' },
                        { label: 'Rating', value: doctor.rating.toFixed(1) + '★' },
                        { label: 'Reg. Number', value: doctor.regNumber },
                      ].map(s => (
                        <div key={s.label} className="bg-[#0D1421] rounded-xl p-4 text-center">
                          <p className="font-mono text-lg font-bold text-[#00C896]">{s.value}</p>
                          <p className="text-xs text-[#6B7A99] mt-1">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'expertise' && (
                  <div>
                    <h2 className="text-lg font-bold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Areas of Expertise</h2>
                    <div className="flex flex-wrap gap-2">
                      {doctor.expertise.map(e => (
                        <span key={e} className="px-4 py-2 bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] rounded-full text-sm font-medium">
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'education' && (
                  <div>
                    <h2 className="text-lg font-bold mb-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Education & Qualifications</h2>
                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-px bg-[#1E2D45]" />
                      <div className="flex flex-col gap-6">
                        {doctor.education.map((edu, i) => (
                          <div key={i} className="pl-10 relative">
                            <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-[#00C896] border-2 border-[#04080F] -translate-x-1.5" />
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="font-semibold text-[#F0F4FF]">{edu.title}</p>
                                <p className="text-sm text-[#6B7A99] flex items-center gap-1.5 mt-0.5">
                                  <GraduationCap size={13} /> {edu.institution}
                                </p>
                              </div>
                              <span className="font-mono text-xs text-[#6B7A99] shrink-0 bg-[#1E2D45] px-2 py-1 rounded">{edu.year}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Patient Reviews</h2>
                      <StarRating rating={doctor.rating} count={doctor.reviewCount} />
                    </div>
                    <div className="flex flex-col gap-4">
                      {reviewSlice.map(review => (
                        <div key={review.id} className="bg-[#0D1421] rounded-xl p-5 border border-[#1E2D45]">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-[#1E2D45] flex items-center justify-center text-xs font-bold text-[#00C896]">
                                {review.name.split(' ')[0][0]}
                              </div>
                              <span className="text-sm font-semibold">{review.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex gap-0.5">
                                {Array.from({ length: review.rating }).map((_, j) => (
                                  <Star key={j} size={12} className="fill-[#FFB547] text-[#FFB547]" />
                                ))}
                              </div>
                              <span className="text-xs text-[#6B7A99]">{review.date}</span>
                            </div>
                          </div>
                          <p className="text-sm text-[#6B7A99] leading-relaxed">{review.text}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <button
                        onClick={() => setReviewPage(p => Math.max(0, p - 1))}
                        disabled={reviewPage === 0}
                        className="flex items-center gap-1 text-sm text-[#6B7A99] hover:text-[#F0F4FF] disabled:opacity-30 transition-colors"
                      >
                        <ChevronLeft size={16} /> Previous
                      </button>
                      <span className="text-xs text-[#6B7A99]">Page {reviewPage + 1} of {Math.ceil(MOCK_REVIEWS.length / reviewsPerPage)}</span>
                      <button
                        onClick={() => setReviewPage(p => Math.min(Math.ceil(MOCK_REVIEWS.length / reviewsPerPage) - 1, p + 1))}
                        disabled={(reviewPage + 1) * reviewsPerPage >= MOCK_REVIEWS.length}
                        className="flex items-center gap-1 text-sm text-[#6B7A99] hover:text-[#F0F4FF] disabled:opacity-30 transition-colors"
                      >
                        Next <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar — Booking */}
            <div className="lg:col-span-1">
              <div className="glass rounded-2xl p-6 border border-[#1E2D45] sticky top-24">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-mono text-3xl font-bold text-[#F0F4FF]">£{doctor.price}</span>
                  <span className="text-sm text-[#6B7A99]">/ 30-min session</span>
                </div>

                {/* Date picker */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-3">Select a Date</p>
                  <div className="grid grid-cols-4 gap-2">
                    {days.map((day, i) => {
                      const label = i === 0 ? 'Today' : day.toLocaleDateString('en-GB', { weekday: 'short' })
                      const num = day.getDate()
                      const selected = selectedDate?.toDateString() === day.toDateString()
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(day)}
                          className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs transition-all border ${
                            selected
                              ? 'bg-[#00C896] text-[#04080F] border-[#00C896] font-bold'
                              : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/40 hover:text-[#F0F4FF]'
                          }`}
                        >
                          <span>{label}</span>
                          <span className="font-bold text-sm mt-0.5">{num}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Time picker */}
                {selectedDate && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
                    <p className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-3">Select a Time (GMT)</p>
                    <div className="grid grid-cols-2 gap-2">
                      {TIMES.map(time => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 px-3 rounded-xl text-xs font-medium transition-all border ${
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

                <Button
                  className="w-full mb-3"
                  size="lg"
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => navigate(`/book/${doctor.id}`)}
                >
                  {selectedDate && selectedTime ? 'Book Consultation' : 'Select Date & Time'}
                </Button>
                <p className="text-[10px] text-center text-[#6B7A99]">
                  Free cancellation up to 4 hours before your appointment
                </p>

                {doctor.advisory && (
                  <div className="mt-4 p-3 bg-[#FFB547]/10 border border-[#FFB547]/20 rounded-xl">
                    <p className="text-xs text-[#FFB547] leading-relaxed">
                      ⚠️ This doctor provides <strong>advisory consultations only</strong>. They cannot prescribe medication for UK patients.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
