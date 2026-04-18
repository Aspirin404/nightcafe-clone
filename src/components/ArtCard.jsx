export default function ArtCard({ art, onClick }) {
  return (
    <div className="art-card" onClick={() => onClick?.(art)}>
      <img
        src={`https://picsum.photos/seed/${art.seed}/300/${art.h}`}
        alt="AI Art"
        loading="lazy"
      />
      {art.badge && (
        <div className={`art-card-badge ${art.badge.cls}`}>
          {art.badge.text}
        </div>
      )}
      <div className="art-card-overlay">
        <div className="art-card-title">
          {art.prompt.substring(0, 60)}...
        </div>
        <div className="art-card-meta">
          <div className="art-card-likes">❤️ {art.likes}</div>
          <img
            className="art-card-avatar"
            src={`https://picsum.photos/seed/${art.author}/40/40`}
            alt={art.author}
          />
        </div>
      </div>
    </div>
  )
}
