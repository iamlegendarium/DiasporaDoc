export default function Avatar({ name, initials, color = '#00C896', size = 'md', className = '' }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-12 h-12 text-sm', lg: 'w-16 h-16 text-base', xl: 'w-20 h-20 text-xl', '2xl': 'w-24 h-24 text-2xl' }
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-bold text-[#04080F] shrink-0 ${className}`}
      style={{ background: `linear-gradient(135deg, ${color}cc, ${color}66)`, border: `2px solid ${color}40` }}
      aria-label={name}
    >
      {initials || (name ? name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : '?')}
    </div>
  )
}
