import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Star, ChevronRight, CheckCircle, ArrowRight, UserPlus, Search, Video
} from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import StarRating from '../components/ui/StarRating'
import PageTransition from '../components/ui/PageTransition'
import { DOCTORS, TESTIMONIALS, PRICING_TIERS, HOW_IT_WORKS } from '../data/doctors'

/* ─── Animated number ticker ─── */
function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="font-mono text-2xl sm:text-3xl font-bold text-[#00C896]">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

/* ─── Gradient background — fully clipped, no overflow ─── */
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full opacity-20"
        style={{
          width: 'min(800px, 100vw)',
          height: 'min(600px, 80vw)',
          background: 'radial-gradient(ellipse, #00C896 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/4 right-0 rounded-full opacity-10"
        style={{
          width: 'min(400px, 80vw)',
          height: 'min(400px, 80vw)',
          background: 'radial-gradient(ellipse, #5B7FFF 0%, transparent 70%)',
        }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00C896" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  )
}

/* ─── Section wrapper with fade-in ─── */
function Section({ children, className = '', id }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function Landing() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="bg-[#04080F] text-[#F0F4FF] overflow-x-hidden">

        {/* ═══════════ HERO ═══════════ */}
        <section className="relative overflow-hidden min-h-[calc(100vh-64px)] flex items-center hero-mesh">
          <HeroBackground />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              {/* Left — copy */}
              <div className="text-center lg:text-left">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <Badge variant="accent" className="mb-5 text-xs px-3 py-1.5 rounded-full inline-flex">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00C896] pulse-dot" />
                    Now live in the UK · 2,400+ consultations
                  </Badge>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight mb-5"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  Your Trusted{' '}
                  <span className="gradient-text">Nigerian Doctor.</span>
                  <br />
                  Available Now.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-base sm:text-lg text-[#6B7A99] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
                >
                  Premium telemedicine for the African diaspora in the UK — culturally familiar care, medically verified, available 24/7. Consult in English, Yoruba, Igbo, or Hausa.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-col sm:flex-row gap-3 mb-10 justify-center lg:justify-start"
                >
                  <Button size="lg" onClick={() => navigate('/register')} className="glow-accent w-full sm:w-auto">
                    Book a Consultation <ArrowRight size={18} />
                  </Button>
                  <Button size="lg" variant="ghost" onClick={() => navigate('/doctor-dashboard')} className="w-full sm:w-auto">
                    Are you a Doctor? Join us
                  </Button>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex justify-center lg:justify-start gap-6 sm:gap-10 flex-wrap"
                >
                  {[
                    { value: 2400, suffix: '+', label: 'Consultations' },
                    { value: 48, suffix: '', label: 'Verified Doctors' },
                    { value: 98, suffix: '%', label: 'Satisfaction' },
                  ].map(s => (
                    <div key={s.label} className="flex flex-col items-center lg:items-start">
                      <AnimatedCounter target={s.value} suffix={s.suffix} />
                      <span className="text-xs text-[#6B7A99] mt-0.5">{s.label}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Right — floating doctor cards (desktop only) */}
              <div className="hidden lg:block relative h-[500px]">
                {DOCTORS.slice(0, 4).map((doc, i) => (
                  <motion.div
                    key={doc.id}
                    style={{ position: 'absolute', top: `${[10, 35, 60, 20][i]}%`, left: `${[0, 40, 10, 55][i]}%` }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4 + i * 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                    className="glass rounded-2xl p-4 flex items-center gap-3 border border-[#1E2D45] min-w-[200px] shadow-2xl"
                  >
                    <Avatar name={doc.name} initials={doc.initials} color={doc.color} size="md" />
                    <div>
                      <p className="text-sm font-semibold text-[#F0F4FF] leading-tight">{doc.name}</p>
                      <p className="text-xs text-[#6B7A99]">{doc.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00D4AA] pulse-dot" />
                        <span className="text-[10px] text-[#00D4AA] font-medium">Available now</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-30"
                  style={{ background: 'radial-gradient(circle, #00C896 0%, transparent 70%)' }} />
              </div>

              {/* Mobile — doctor preview strip */}
              <div className="lg:hidden grid grid-cols-2 gap-3 mt-2">
                {DOCTORS.slice(0, 4).map((doc) => (
                  <div key={doc.id} className="glass rounded-xl p-3 border border-[#1E2D45] flex items-center gap-2">
                    <Avatar name={doc.name} initials={doc.initials} color={doc.color} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#F0F4FF] truncate">{doc.name.split(' ').slice(0,2).join(' ')}</p>
                      <p className="text-[10px] text-[#6B7A99] truncate">{doc.specialty}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <div className="w-1 h-1 rounded-full bg-[#00D4AA] pulse-dot" />
                        <span className="text-[9px] text-[#00D4AA]">Available</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ TRUST BAR ═══════════ */}
        <div className="border-y border-[#1E2D45] bg-[#0D1421]/50 py-4 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-start sm:justify-center gap-5 sm:gap-10 min-w-max sm:min-w-0">
              {['🏥 GMC Verified', '🇳🇬 MDCN Registered', '🔏 ICO Registered', '🛡️ GDPR Compliant', '🔐 Encrypted'].map(badge => (
                <div key={badge} className="flex items-center gap-2 text-xs sm:text-sm text-[#6B7A99] font-medium whitespace-nowrap">
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════ HOW IT WORKS ═══════════ */}
        <Section id="how-it-works" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <Badge variant="blue" className="mb-4">Simple &amp; Fast</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Start in <span className="gradient-text">3 easy steps</span>
            </h2>
            <p className="text-[#6B7A99] max-w-xl mx-auto text-sm sm:text-base">
              No waiting rooms. No travel. No cultural awkwardness.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const icons = [<UserPlus size={24} key="u" />, <Search size={24} key="s" />, <Video size={24} key="v" />]
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="glass rounded-2xl p-6 sm:p-8 card-hover text-center relative"
                >
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-gradient-to-br from-[#00C896]/20 to-[#5B7FFF]/20 flex items-center justify-center mx-auto mb-5 text-[#00C896] border border-[#00C896]/20">
                    {icons[i]}
                  </div>
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 font-mono text-3xl sm:text-4xl font-bold text-[#1E2D45]">{step.step}</div>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{step.title}</h3>
                  <p className="text-sm text-[#6B7A99] leading-relaxed">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </Section>

        {/* ═══════════ FEATURED DOCTORS ═══════════ */}
        <Section className="py-16 sm:py-24 bg-[#0D1421]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8 sm:mb-12">
              <div>
                <Badge variant="accent" className="mb-3 sm:mb-4">Verified Professionals</Badge>
                <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Meet our <span className="gradient-text">top doctors</span>
                </h2>
              </div>
              <Button variant="ghost" onClick={() => navigate('/doctors')} className="hidden sm:flex shrink-0 ml-4">
                View all <ChevronRight size={16} />
              </Button>
            </div>

            {/* Scrollable strip — cards constrained within parent overflow */}
            <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
              <div className="flex gap-4 sm:gap-6 w-max lg:w-auto">
                {DOCTORS.map((doc, i) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="glass rounded-2xl p-5 sm:p-6 card-hover cursor-pointer border border-[#1E2D45] w-[260px] sm:w-72 shrink-0 flex flex-col"
                    onClick={() => navigate(`/doctors/${doc.id}`)}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar name={doc.name} initials={doc.initials} color={doc.color} size="lg" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <p className="font-bold text-[#F0F4FF] text-sm leading-tight truncate">{doc.name}</p>
                          {doc.availableToday && <div className="w-1.5 h-1.5 rounded-full bg-[#00D4AA] pulse-dot shrink-0" />}
                        </div>
                        <p className="text-xs text-[#6B7A99] truncate">{doc.title}</p>
                        <p className="text-xs font-medium text-[#00C896] mt-0.5 truncate">{doc.specialty}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <StarRating rating={doc.rating} count={doc.reviewCount} />
                      <Badge variant={doc.location === 'uk' ? 'verified' : 'advisory'} className="text-[10px]">{doc.regBody}</Badge>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {doc.flags.map(f => <span key={f} className="text-sm">{f}</span>)}
                      {doc.languages.slice(0, 2).map(l => (
                        <span key={l} className="text-[10px] text-[#6B7A99] bg-[#1E2D45] px-2 py-0.5 rounded-full">{l}</span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#1E2D45] mt-auto">
                      <div>
                        <span className="font-mono text-lg font-bold text-[#F0F4FF]">£{doc.price}</span>
                        <span className="text-xs text-[#6B7A99]"> / 30 min</span>
                      </div>
                      <div className="text-[10px] text-[#00D4AA]">{doc.availableToday ? '● Today' : 'This week'}</div>
                    </div>

                    <Button size="sm" className="w-full mt-4" onClick={e => { e.stopPropagation(); navigate(`/book/${doc.id}`) }}>
                      Book Now
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-center sm:hidden">
              <Button variant="ghost" onClick={() => navigate('/doctors')}>View all doctors <ChevronRight size={16} /></Button>
            </div>
          </div>
        </Section>

        {/* ═══════════ WHY DIASPORADOC ═══════════ */}
        <Section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="blue" className="mb-4">Why DiasporaDoc</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Healthcare that <span className="gradient-text">understands you</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: '🩺', title: 'Culturally Familiar Care', desc: 'Doctors who speak your language and understand your cultural context.', color: '#00C896' },
              { icon: '🔒', title: 'Fully Encrypted & Private', desc: 'AES-256 encryption at rest, TLS 1.3 in transit. Your data is yours alone.', color: '#5B7FFF' },
              { icon: '⚡', title: 'Same-Day Appointments', desc: 'Most UK-based doctors have availability today. No waiting weeks.', color: '#FFB547' },
              { icon: '📋', title: 'NHS-Compatible Referrals', desc: 'UK doctors generate referral letters in NHS format for your GP.', color: '#00D4AA' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 sm:p-6 card-hover"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}>
                  {f.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{f.title}</h3>
                <p className="text-sm text-[#6B7A99] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ═══════════ TESTIMONIALS ═══════════ */}
        <Section className="py-16 sm:py-24 bg-[#0D1421]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="accent" className="mb-4">Patient Stories</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Trusted by the <span className="gradient-text">diaspora community</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 sm:p-6 card-hover flex flex-col"
                >
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-[#FFB547] text-[#FFB547]" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-[#6B7A99] leading-relaxed italic flex-1 mb-5">"{t.quote}"</blockquote>
                  <div className="flex items-center gap-3 pt-4 border-t border-[#1E2D45]">
                    <Avatar name={t.name} initials={t.initials} color={t.color} size="sm" />
                    <div>
                      <p className="text-sm font-semibold text-[#F0F4FF]">{t.name}</p>
                      <p className="text-xs text-[#6B7A99]">{t.city} · {t.specialty}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* ═══════════ PRICING ═══════════ */}
        <Section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="blue" className="mb-4">Simple Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Transparent, <span className="gradient-text">no hidden fees</span>
            </h2>
            <p className="text-[#6B7A99] mt-3 text-sm sm:text-base">You're only charged when you book. Cancel anytime.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 sm:gap-6 max-w-5xl mx-auto">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-2xl p-6 sm:p-8 flex flex-col relative card-hover ${tier.popular ? 'border-[#00C896]/40 glow-accent' : 'border-[#1E2D45]'}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="popular" className="px-4 py-1 text-xs font-bold whitespace-nowrap">⭐ Most Popular</Badge>
                  </div>
                )}
                <div className="mb-5">
                  <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{tier.name}</h3>
                  <p className="text-xs text-[#6B7A99] mb-4">{tier.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-[#F0F4FF]">£{tier.price}</span>
                    <span className="text-xs text-[#6B7A99]">{tier.period}</span>
                  </div>
                </div>
                <ul className="flex flex-col gap-2.5 flex-1 mb-7">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#6B7A99]">
                      <CheckCircle size={14} className="text-[#00C896] mt-0.5 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.popular ? 'primary' : 'ghost'} className="w-full" onClick={() => navigate('/register')}>
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ═══════════ FINAL CTA ═══════════ */}
        <Section className="py-16 sm:py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative glass rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center overflow-hidden border border-[#00C896]/20 glow-accent">
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, #00C896, transparent)' }} />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Your health deserves<br /><span className="gradient-text">a doctor who gets it.</span>
                </h2>
                <p className="text-[#6B7A99] mb-8 max-w-lg mx-auto text-sm sm:text-base">
                  Join thousands of Nigerians and Africans in the UK who've found their trusted doctor on DiasporaDoc.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={() => navigate('/register')} className="glow-accent w-full sm:w-auto">
                    Create your free account <ArrowRight size={18} />
                  </Button>
                  <Button size="lg" variant="ghost" onClick={() => navigate('/doctors')} className="w-full sm:w-auto">
                    Browse doctors
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Section>

      </div>
    </PageTransition>
  )
}
