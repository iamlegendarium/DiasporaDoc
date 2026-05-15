export default function Badge({ children, variant = 'accent', className = '' }) {
  const variants = {
    accent:    'bg-[#00C896]/10 text-[#00C896] border border-[#00C896]/20',
    blue:      'bg-[#5B7FFF]/10 text-[#5B7FFF] border border-[#5B7FFF]/20',
    warning:   'bg-[#FFB547]/10 text-[#FFB547] border border-[#FFB547]/20',
    error:     'bg-[#FF5C5C]/10 text-[#FF5C5C] border border-[#FF5C5C]/20',
    muted:     'bg-[#1E2D45] text-[#6B7A99] border border-[#1E2D45]',
    verified:  'bg-[#00D4AA]/10 text-[#00D4AA] border border-[#00D4AA]/20',
    advisory:  'bg-[#FFB547]/10 text-[#FFB547] border border-[#FFB547]/20',
    popular:   'bg-gradient-to-r from-[#00C896] to-[#5B7FFF] text-[#04080F]',
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
