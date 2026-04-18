import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '../components/Toast'
import ArtCard from '../components/ArtCard'
import FaqItem from '../components/FaqItem'
import BackToTop from '../components/BackToTop'
import {
  USE_CASES, AI_MODELS, ARTWORKS, FEATURES,
  TESTIMONIALS, FAQS_HOME, AI_TOOLS,
} from '../data'

const PRESS = ['TechCrunch','The Verge','Forbes','Wired','PCMag','Lifehacker']
const HERO_ARTWORKS = ARTWORKS.slice(0, 12)

export default function Home() {
  const showToast = useToast()
  const navigate  = useNavigate()

  return (
    <div className="page">

      {/* ── HERO ────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">✨ Trusted by 30M+ creators worldwide</div>
          <h1>
            Imagine it.<br />
            Create it.<br />
            <span className="gradient-text">Share it.</span>
          </h1>
          <p className="hero-subtitle">
            NightCafe is the AI Art Generator for artists, enthusiasts and content creators.
            All the best AI models in one place — free to start.
          </p>
          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary btn-xl">🎨 Start Creating</Link>
            <Link to="/explore" className="btn btn-ghost btn-xl">Explore Gallery</Link>
          </div>
          <p className="hero-note">No credit card required · Free credits every day</p>
          <div className="hero-stats">
            {[['30M+','Creators'],['#1','Community'],['50+','AI Models'],['Free','Daily Credits']].map(([v,l]) => (
              <div key={l} className="hero-stat">
                <div className="stat-value">{v}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AS SEEN IN ──────────────────────────────── */}
      <div className="as-seen-section">
        <div className="section-sm" style={{ padding: '24px' }}>
          <p className="press-label">As Seen In</p>
          <div className="press-logos">
            {PRESS.map(p => <span key={p} className="press-logo">{p}</span>)}
          </div>
        </div>
      </div>

      {/* ── WHAT DO YOU WANT TO CREATE ──────────────── */}
      <section className="section section-center">
        <p className="section-label">Endless Possibilities</p>
        <h2 className="section-title">What do you want to create?</h2>
        <p className="section-subtitle">Choose your use-case. NightCafe has you covered with the best AI models.</p>
        <div className="use-cases-grid">
          {USE_CASES.map(({ icon, title, desc, mode }) => (
            <div key={mode} className="use-case-card" onClick={() => navigate(`/create?mode=${mode}`)}>
              <div className="use-case-icon">{icon}</div>
              <h3 className="use-case-title">{title}</h3>
              <p className="use-case-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── POPULAR AI MODELS ───────────────────────── */}
      <div className="section-full" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section-full-inner">
          <div className="section-center" style={{ marginBottom: 48 }}>
            <p className="section-label">State of the Art</p>
            <h2 className="section-title">Popular AI Models</h2>
            <p className="section-subtitle">NightCafe has all the best AI models in one place. Click one to start creating.</p>
          </div>
          <div className="models-grid">
            {AI_MODELS.map(({ key, type, name, desc }) => (
              <div key={key} className="model-card" onClick={() => navigate(`/create?model=${key}`)}>
                <span className={`model-type ${type}`}>{type === 'image' ? '🖼 Image' : '🎬 Video'}</span>
                <div className="model-name">{name}</div>
                <p className="model-desc">{desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/create" className="btn btn-outline btn-lg">See All 50+ Models</Link>
          </div>
        </div>
      </div>

      {/* ── EXPLORE GALLERY ─────────────────────────── */}
      <section className="section section-center">
        <p className="section-label">Community Gallery</p>
        <h2 className="section-title">Explore AI Generated Art</h2>
        <p className="section-subtitle">Join millions of AI art enthusiasts and explore, like and comment on the top AI generated images.</p>
        <div className="masonry-grid" style={{ marginTop: 40 }}>
          {HERO_ARTWORKS.map(art => (
            <ArtCard key={art.id} art={art} onClick={() => showToast('Opening artwork...', 'success')} />
          ))}
        </div>
        <div style={{ marginTop: 40, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/create" className="btn btn-primary btn-lg">Start Creating</Link>
          <Link to="/explore" className="btn btn-ghost btn-lg">Explore More</Link>
        </div>
      </section>

      {/* ── TESTIMONIAL QUOTE ───────────────────────── */}
      <div style={{ padding: '0 24px 60px', maxWidth: 900, margin: '0 auto' }}>
        <div className="quote-block">
          <p>"I love it so much because I love art so much. And you literally gave me a way to be an artist. Where I did not have that before..."</p>
          <cite>— NightCafe Community Member</cite>
        </div>
      </div>

      {/* ── DAILY CHALLENGES ────────────────────────── */}
      <section className="section" id="challenges">
        <div className="section-center" style={{ marginBottom: 48 }}>
          <p className="section-label">Daily Challenges</p>
          <h2 className="section-title">🎯 AI Art Challenges</h2>
          <p className="section-subtitle">Every day there's a new theme to test your creativity and AI prompting skills. Thousands of creators enter and vote every day.</p>
        </div>
        <div className="challenge-card">
          <div className="challenge-info">
            <div className="challenge-badge">🏆 Latest Challenge</div>
            <h3 className="challenge-title">Kitsune</h3>
            <div className="challenge-stats">
              <div className="challenge-stat"><strong>5,006</strong> entries</div>
              <div className="challenge-stat"><strong>260,191</strong> total votes</div>
              <div className="challenge-stat">Won by <strong>Diamondart</strong></div>
            </div>
            <div className="challenge-actions">
              <Link to="/explore" className="btn btn-outline">View Results</Link>
              <Link to="/explore" className="btn btn-primary">More Challenges</Link>
            </div>
          </div>
          <div className="challenge-images">
            {['fox1','fox2','fox3','fox4','fox5','fox6'].map(s => (
              <img key={s} className="challenge-img" src={`https://picsum.photos/seed/${s}/200/200`} alt="Challenge entry" />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────── */}
      <div className="section-full" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section-full-inner">
          <div className="section-center" style={{ marginBottom: 48 }}>
            <p className="section-label">Everything You Need</p>
            <h2 className="section-title">AI Art Generator Features</h2>
            <p className="section-subtitle">All the features you need to make NightCafe your go-to AI Art Generator.</p>
          </div>
          <div className="features-grid">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="feature-card">
                <div className="feature-icon">{icon}</div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/create" className="btn btn-primary btn-lg">Start Creating</Link>
          </div>
        </div>
      </div>

      {/* ── STREAK STATS ────────────────────────────── */}
      <section className="streak-section">
        <div className="section section-center">
          <p className="section-label">Build a Creative Habit</p>
          <h2 className="section-title">The AI Art Generator You'll Use Every Day</h2>
          <p className="section-subtitle">At NightCafe, creativity isn't a one-off — it's a habit. The longest daily creation streaks are over 3 years straight.</p>
          <div className="streak-stats">
            {[['3+','Years longest streak'],['8,800+','Users with 100+ day streaks'],['30M+','Creators worldwide'],['365','Daily challenges per year']].map(([n,l]) => (
              <div key={l} className="streak-stat-item">
                <div className="big-num">{n}</div>
                <p>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY ───────────────────────────────── */}
      <section className="section" id="community">
        <div className="section-center" style={{ marginBottom: 48 }}>
          <p className="section-label">Come for the Art</p>
          <h2 className="section-title">Stay for the <span className="gradient-text">AI Art Community!</span></h2>
          <p className="section-subtitle">Share your creations, browse, like and comment on AI creations by other artists.</p>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map(({ stars, text, author, source }) => (
            <div key={author} className="testimonial-card">
              <div className="testimonial-stars">{stars}</div>
              <p className="testimonial-text">{text}</p>
              <div className="testimonial-author">{author}</div>
              {source && <div className="testimonial-source">{source}</div>}
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>Get Social With Us</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['💬 Discord','🐦 Twitter / X','🔴 Reddit','📘 Facebook'].map(s => (
              <button key={s} className="btn btn-ghost" onClick={() => showToast(`Join us on ${s.split(' ')[1]}!`, 'success')}>{s}</button>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI TOOLS ────────────────────────────────── */}
      <div className="section-full" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section-full-inner">
          <div className="section-center" style={{ marginBottom: 48 }}>
            <p className="section-label">Specialized Tools</p>
            <h2 className="section-title">AI Tools</h2>
            <p className="section-subtitle">Hundreds of AI tools in one place to power your creative workflow.</p>
          </div>
          <div className="tools-grid">
            {AI_TOOLS.map(({ icon, title, desc }) => (
              <div key={title} className="tool-card" onClick={() => navigate('/create')}>
                <h4>{icon} {title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ ─────────────────────────────────────── */}
      <section className="section section-center">
        <p className="section-label">Got Questions?</p>
        <h2 className="section-title">AI Art Generator FAQs</h2>
        <p className="section-subtitle">Frequently asked questions about AI Art and NightCafe.</p>
        <div className="faq-list" style={{ textAlign: 'left', marginTop: 40 }}>
          {FAQS_HOME.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="cta-section">
          <h2>Ready to unleash your creativity?</h2>
          <p>Join 30 million creators already making art with AI. It's free to start — no credit card required.</p>
          <div className="cta-actions">
            <Link to="/create" className="btn btn-primary btn-xl">🎨 Start Creating Now</Link>
            <Link to="/explore" className="btn btn-ghost btn-xl">Explore the Gallery</Link>
          </div>
        </div>
      </div>

      <BackToTop />
    </div>
  )
}
