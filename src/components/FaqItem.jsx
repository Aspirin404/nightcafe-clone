import { useState } from 'react'

export default function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(o => !o)}>
        {q}
        <span className={`faq-arrow ${open ? 'open' : ''}`}>⌄</span>
      </button>
      <div className={`faq-answer ${open ? 'open' : ''}`}>
        <div className="faq-answer-inner">{a}</div>
      </div>
    </div>
  )
}
