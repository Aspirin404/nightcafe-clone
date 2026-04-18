import { useEffect, useRef } from 'react'
import { useToast } from './Toast'

export default function ArtModal({ art, onClose }) {
  const showToast = useToast()
  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!art) return null

  return (
    <div
      ref={overlayRef}
      className="modal-overlay open"
      onClick={(e) => { if (e.target === overlayRef.current) onClose() }}
    >
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-image-wrap">
          <img
            src={`https://picsum.photos/seed/${art.seed}/600/${art.h * 2}`}
            alt="Artwork"
          />
        </div>
        <div className="modal-info">
          <button className="modal-close-btn" onClick={onClose}>×</button>

          <div>
            {art.badge && (
              <div style={{ marginBottom: 8 }}>
                <span className={`art-card-badge ${art.badge.cls}`} style={{ position: 'static', display: 'inline-flex' }}>
                  {art.badge.text}
                </span>
              </div>
            )}
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
              {art.prompt.substring(0, 50)}...
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Model: {art.model}</p>
          </div>

          <div className="modal-author-row">
            <img className="modal-author-avatar" src={`https://picsum.photos/seed/${art.author}/80/80`} alt={art.author} />
            <div>
              <div className="modal-author-name">{art.author}</div>
              <div className="modal-author-role">AI Artist</div>
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => showToast('❤️ Liked!', 'success')}>
              ❤️ {art.likes}
            </button>
            <button className="btn btn-ghost" onClick={() => showToast('💬 Comments coming soon!', 'success')}>💬</button>
            <button className="btn btn-ghost" onClick={() => { navigator.clipboard?.writeText(window.location.href); showToast('🔗 Link copied!', 'success') }}>🔗</button>
          </div>

          <div>
            <div className="modal-prompt-label">PROMPT</div>
            <p className="modal-prompt-text">{art.prompt}</p>
          </div>

          <div className="modal-tags">
            {art.tags.map(t => <span key={t} className="tag">#{t}</span>)}
          </div>

          <a href="/create" className="btn btn-primary btn-full">🎨 Create Similar</a>
        </div>
      </div>
    </div>
  )
}
