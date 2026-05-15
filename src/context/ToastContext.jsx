import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

const ICONS = {
  success: <CheckCircle size={18} className="text-[#00D4AA]" />,
  error: <XCircle size={18} className="text-[#FF5C5C]" />,
  warning: <AlertTriangle size={18} className="text-[#FFB547]" />,
  info: <Info size={18} className="text-[#5B7FFF]" />,
}

const BORDER = {
  success: 'border-[#00D4AA]/30',
  error: 'border-[#FF5C5C]/30',
  warning: 'border-[#FFB547]/30',
  info: 'border-[#5B7FFF]/30',
}

function Toast({ id, type, title, message, onClose }) {
  return (
    <div
      className={`toast-enter glass rounded-xl p-4 flex items-start gap-3 min-w-[300px] max-w-[380px] border ${BORDER[type]} shadow-2xl`}
    >
      <div className="mt-0.5 shrink-0">{ICONS[type]}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#F0F4FF]">{title}</p>
        {message && <p className="text-xs text-[#6B7A99] mt-0.5 leading-relaxed">{message}</p>}
      </div>
      <button onClick={() => onClose(id)} className="shrink-0 text-[#6B7A99] hover:text-[#F0F4FF] transition-colors">
        <X size={14} />
      </button>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const toast = useCallback((type, title, message, duration = 4000) => {
    const id = ++idRef.current
    setToasts(prev => [...prev, { id, type, title, message }])
    if (duration > 0) {
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
    }
    return id
  }, [])

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const api = {
    success: (title, msg, dur) => toast('success', title, msg, dur),
    error:   (title, msg, dur) => toast('error',   title, msg, dur),
    warning: (title, msg, dur) => toast('warning', title, msg, dur),
    info:    (title, msg, dur) => toast('info',    title, msg, dur),
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
        {toasts.map(t => (
          <Toast key={t.id} {...t} onClose={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
