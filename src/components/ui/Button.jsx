import { motion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-[#00C896] text-[#04080F] font-semibold hover:bg-[#00D4AA] active:scale-95',
  secondary:
    'bg-[#5B7FFF] text-white font-semibold hover:bg-[#7094FF] active:scale-95',
  ghost:
    'border border-[#1E2D45] text-[#F0F4FF] hover:border-[#00C896]/50 hover:text-[#00C896] active:scale-95',
  danger:
    'bg-[#FF5C5C]/10 border border-[#FF5C5C]/30 text-[#FF5C5C] hover:bg-[#FF5C5C]/20 active:scale-95',
  outline:
    'border border-[#00C896]/50 text-[#00C896] hover:bg-[#00C896]/10 active:scale-95',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-xl',
  xl: 'px-10 py-4 text-lg rounded-2xl',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  loading = false,
  disabled = false,
  shimmer = true,
  icon,
  ...props
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`
        inline-flex items-center justify-center gap-2 font-medium
        transition-all duration-200 cursor-pointer select-none
        disabled:opacity-40 disabled:cursor-not-allowed
        ${shimmer ? 'btn-shimmer' : ''}
        ${VARIANTS[variant]} ${SIZES[size]} ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  )
}
