import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import StarRating from '../components/ui/StarRating'
import PageTransition from '../components/ui/PageTransition'
import { DoctorCardSkeleton } from '../components/ui/Skeleton'
import { DOCTORS, SPECIALTIES } from '../data/doctors'

const CONSULT_TYPES = [
  { id: 'video', label: 'Video' },
  { id: 'chat', label: 'Chat' },
  { id: 'async', label: 'Async' },
]

const AVAILABILITY = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'any', label: 'Any' },
]

function FilterPanelContent({ specialty, setSpecialty, availability, setAvailability, consultType, setConsultType, locationFilter, setLocationFilter, maxPrice, setMaxPrice, minRating, setMinRating }) {
  return (
    <>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Specialty</label>
        <select value={specialty} onChange={e => setSpecialty(e.target.value)}
          className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-3 py-2.5 text-sm text-[#F0F4FF] focus:outline-none focus:border-[#00C896]/60">
          <option value="">All specialties</option>
          {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Availability</label>
        <div className="flex flex-col gap-2">
          {[{ id: 'any', label: 'Any' }, { id: 'today', label: 'Today' }, { id: 'week', label: 'This Week' }].map(a => (
            <label key={a.id} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="avail" value={a.id} checked={availability === a.id} onChange={() => setAvailability(a.id)} className="accent-[#00C896]" />
              <span className="text-sm text-[#6B7A99]">{a.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Consultation Type</label>
        <div className="flex gap-2 flex-wrap">
          {[{ id: 'video', label: 'Video' }, { id: 'chat', label: 'Chat' }, { id: 'async', label: 'Async' }].map(ct => (
            <button key={ct.id} onClick={() => setConsultType(consultType === ct.id ? '' : ct.id)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${consultType === ct.id ? 'bg-[#00C896]/10 border-[#00C896]/40 text-[#00C896]' : 'border-[#1E2D45] text-[#6B7A99] hover:border-[#00C896]/30'}`}>
              {ct.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Doctor Location</label>
        <div className="flex flex-col gap-2">
          {[{ id: '', label: 'All' }, { id: 'uk', label: '🇬🇧 UK (GMC)' }, { id: 'nigeria', label: '🇳🇬 Nigeria (MDCN)' }].map(l => (
            <label key={l.id} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="loc" value={l.id} checked={locationFilter === l.id} onChange={() => setLocationFilter(l.id)} className="accent-[#00C896]" />
              <span className="text-sm text-[#6B7A99]">{l.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">
          Max Price: <span className="font-mono text-[#F0F4FF]">£{maxPrice}</span>
        </label>
        <input type="range" min={10} max={200} step={5} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-[#00C896]" />
        <div className="flex justify-between text-xs text-[#6B7A99] mt-1"><span>£10</span><span>£200</span></div>
      </div>
      <div>
        <label className="text-xs font-semibold text-[#6B7A99] uppercase tracking-wider mb-2 block">Rating</label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={minRating === 4} onChange={e => setMinRating(e.target.checked ? 4 : 0)} className="accent-[#00C896]" />
          <span className="text-sm text-[#6B7A99]">4★ and above</span>
        </label>
      </div>
    </>
  )
}

export default function DoctorDirectory() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [availability, setAvailability] = useState('any')
  const [consultType, setConsultType] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [maxPrice, setMaxPrice] = useState(200)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    return DOCTORS.filter(d => {
      if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.specialty.toLowerCase().includes(search.toLowerCase())) return false
      if (specialty && d.specialty !== specialty) return false
      if (availability === 'today' && !d.availableToday) return false
      if (consultType && !d.consultationTypes.includes(consultType)) return false
      if (locationFilter && d.location !== locationFilter) return false
      if (d.rating < minRating) return false
      if (d.price > maxPrice) return false
      return true
    })
  }, [search, specialty, availability, consultType, locationFilter, minRating, maxPrice])

  const clearFilters = () => {
    setSearch('')
    setSpecialty('')
    setAvailability('any')
    setConsultType('')
    setLocationFilter('')
    setMinRating(0)
    setMaxPrice(200)
  }

  const activeFilters = [specialty, availability !== 'any' ? availability : '', consultType, locationFilter].filter(Boolean).length

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#04080F]">
        {/* Header */}
        <div className="bg-[#0D1421]/50 border-b border-[#1E2D45] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Badge variant="accent" className="mb-4">48 Verified Doctors</Badge>
            <h1 className="text-4xl font-extrabold mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Find your <span className="gradient-text">perfect doctor</span>
            </h1>
            <p className="text-[#6B7A99] mb-8">
              Browse GMC-verified UK doctors and MDCN-registered Nigerian specialists.
            </p>

            {/* Search bar */}
            <div className="flex gap-3 max-w-2xl">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7A99]" />
                <input
                  className="w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl pl-11 pr-4 py-3.5 text-sm text-[#F0F4FF] placeholder-[#6B7A99] focus:outline-none focus:border-[#00C896]/60 transition-all"
                  placeholder="Search by name, specialty, or condition..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <Button
                variant={showFilters ? 'primary' : 'ghost'}
                onClick={() => setShowFilters(v => !v)}
                icon={<SlidersHorizontal size={16} />}
              >
                Filters
                {activeFilters > 0 && (
                  <span className="ml-1 bg-[#00C896] text-[#04080F] text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {activeFilters}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#04080F]/80 z-40 md:hidden"
              onClick={() => setShowFilters(false)}
            />
          )}
          {showFilters && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0D1421] border-t border-[#1E2D45] rounded-t-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="p-5 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#F0F4FF]">Filters</h3>
                  <div className="flex items-center gap-3">
                    <button onClick={clearFilters} className="text-xs text-[#6B7A99] hover:text-[#00C896] transition-colors">Clear all</button>
                    <button onClick={() => setShowFilters(false)} className="text-[#6B7A99] hover:text-[#F0F4FF]"><X size={18} /></button>
                  </div>
                </div>
                <FilterPanelContent
                  specialty={specialty} setSpecialty={setSpecialty}
                  availability={availability} setAvailability={setAvailability}
                  consultType={consultType} setConsultType={setConsultType}
                  locationFilter={locationFilter} setLocationFilter={setLocationFilter}
                  maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                  minRating={minRating} setMinRating={setMinRating}
                />
                <Button className="w-full" onClick={() => setShowFilters(false)}>Apply Filters</Button>
                <div className="h-4" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex gap-8">
            {/* Filter sidebar — desktop only */}
            <motion.aside
              initial={false}
              animate={{ width: showFilters ? 280 : 0, opacity: showFilters ? 1 : 0 }}
              className="shrink-0 overflow-hidden hidden md:block"
            >
              <div className="glass rounded-2xl p-6 w-[280px] flex flex-col gap-6 sticky top-24">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#F0F4FF]">Filters</h3>
                  <button onClick={clearFilters} className="text-xs text-[#6B7A99] hover:text-[#00C896] transition-colors">Clear all</button>
                </div>
                <FilterPanelContent
                  specialty={specialty} setSpecialty={setSpecialty}
                  availability={availability} setAvailability={setAvailability}
                  consultType={consultType} setConsultType={setConsultType}
                  locationFilter={locationFilter} setLocationFilter={setLocationFilter}
                  maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                  minRating={minRating} setMinRating={setMinRating}
                />
              </div>
            </motion.aside>

            {/* Doctor grid */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-[#6B7A99]">
                  <span className="text-[#F0F4FF] font-semibold">{filtered.length}</span> doctors found
                </p>
              </div>

              {filtered.length === 0 ? (
                <div className="glass rounded-2xl p-16 text-center">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold mb-2">No doctors found</h3>
                  <p className="text-[#6B7A99] mb-6">Try adjusting your filters or search terms.</p>
                  <Button variant="ghost" onClick={clearFilters}>Clear all filters</Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((doc, i) => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="glass rounded-2xl p-6 card-hover cursor-pointer border border-[#1E2D45] flex flex-col"
                      onClick={() => navigate(`/doctors/${doc.id}`)}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <Avatar name={doc.name} initials={doc.initials} color={doc.color} size="lg" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bold text-[#F0F4FF] text-sm leading-tight">{doc.name}</p>
                              <p className="text-xs text-[#6B7A99] mt-0.5">{doc.title}</p>
                            </div>
                            {doc.availableToday && (
                              <div className="flex items-center gap-1 shrink-0">
                                <div className="w-2 h-2 rounded-full bg-[#00D4AA] pulse-dot" />
                                <span className="text-[10px] text-[#00D4AA] font-medium">Today</span>
                              </div>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-[#00C896] mt-1">{doc.specialty}</p>
                          {doc.subSpecialty && <p className="text-[10px] text-[#6B7A99]">{doc.subSpecialty}</p>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <StarRating rating={doc.rating} count={doc.reviewCount} size={12} />
                        <Badge variant={doc.location === 'uk' ? 'verified' : 'advisory'} className="text-[10px]">
                          {doc.regBody}
                          {doc.advisory && ' · Advisory'}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {doc.languages.map(lang => (
                          <span key={lang} className="text-[10px] text-[#6B7A99] bg-[#1E2D45] px-2 py-0.5 rounded-full">{lang}</span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {doc.expertise.slice(0, 3).map(e => (
                          <span key={e} className="chip">{e}</span>
                        ))}
                        {doc.expertise.length > 3 && (
                          <span className="chip">+{doc.expertise.length - 3}</span>
                        )}
                      </div>

                      <div className="mt-auto pt-4 border-t border-[#1E2D45] flex items-center justify-between">
                        <div>
                          <span className="font-mono text-xl font-bold text-[#F0F4FF]">£{doc.price}</span>
                          <span className="text-xs text-[#6B7A99]"> / 30 min</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-[#6B7A99]">Next available</p>
                          <p className="text-xs font-medium text-[#00D4AA]">{doc.nextSlot}</p>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        className="w-full mt-3"
                        onClick={e => { e.stopPropagation(); navigate(`/book/${doc.id}`) }}
                      >
                        Book Now
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Advisory disclaimer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="glass rounded-xl p-4 border-l-4 border-[#FFB547]">
            <p className="text-xs text-[#6B7A99]">
              <span className="text-[#FFB547] font-semibold">Advisory Notice:</span>{' '}
              Nigeria-based doctors (MDCN) provide advisory consultations only and cannot prescribe medication for UK patients.
              UK-based doctors (GMC) operate under full UK medical law and can prescribe where clinically appropriate.
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
