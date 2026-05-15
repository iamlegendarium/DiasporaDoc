export default function Input({
  label,
  error,
  hint,
  className = '',
  prefix,
  suffix,
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-[#F0F4FF]">{label}</label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-[#6B7A99] pointer-events-none">{prefix}</span>
        )}
        <input
          className={`
            w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3
            text-sm text-[#F0F4FF] placeholder-[#6B7A99]
            focus:outline-none focus:border-[#00C896]/60 focus:ring-1 focus:ring-[#00C896]/20
            transition-all duration-200
            ${prefix ? 'pl-9' : ''}
            ${suffix ? 'pr-9' : ''}
            ${error ? 'border-[#FF5C5C]/60' : ''}
          `}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 text-[#6B7A99] pointer-events-none">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs text-[#FF5C5C]">{error}</p>}
      {hint && !error && <p className="text-xs text-[#6B7A99]">{hint}</p>}
    </div>
  )
}

export function Textarea({ label, error, hint, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-[#F0F4FF]">{label}</label>}
      <textarea
        className={`
          w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3
          text-sm text-[#F0F4FF] placeholder-[#6B7A99] resize-none
          focus:outline-none focus:border-[#00C896]/60 focus:ring-1 focus:ring-[#00C896]/20
          transition-all duration-200
          ${error ? 'border-[#FF5C5C]/60' : ''}
        `}
        {...props}
      />
      {error && <p className="text-xs text-[#FF5C5C]">{error}</p>}
      {hint && !error && <p className="text-xs text-[#6B7A99]">{hint}</p>}
    </div>
  )
}

export function Select({ label, error, hint, children, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-[#F0F4FF]">{label}</label>}
      <select
        className={`
          w-full bg-[#0D1421] border border-[#1E2D45] rounded-xl px-4 py-3
          text-sm text-[#F0F4FF]
          focus:outline-none focus:border-[#00C896]/60 focus:ring-1 focus:ring-[#00C896]/20
          transition-all duration-200 cursor-pointer
          ${error ? 'border-[#FF5C5C]/60' : ''}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-[#FF5C5C]">{error}</p>}
      {hint && !error && <p className="text-xs text-[#6B7A99]">{hint}</p>}
    </div>
  )
}
