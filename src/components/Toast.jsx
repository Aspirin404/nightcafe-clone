import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastCtx = createContext(null)

export function useToast() {
  return useContext(ToastCtx)
}

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState({ msg: '', type: 'success', visible: false })
  const timerRef = useRef(null)

  const showToast = useCallback((msg, type = 'success') => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToast({ msg, type, visible: true })
    timerRef.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000)
  }, [])

  return (
    <ToastCtx.Provider value={showToast}>
      {children}
      <div className={`toast ${toast.type} ${toast.visible ? 'show' : ''}`}>
        {toast.msg}
      </div>
    </ToastCtx.Provider>
  )
}
