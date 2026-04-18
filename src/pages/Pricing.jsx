import { useState } from 'react'
import { Link } from 'react-router-dom'
import FaqItem from '../components/FaqItem'
import BackToTop from '../components/BackToTop'
import { useToast } from '../components/Toast'
import { PRICING_PLANS, CREDIT_PACKS, FAQS_PRICING } from '../data'

const BILLING_OPTS = [
  { key: 'monthly',   label: 'Pay Monthly',    badge: null       },
  { key: 'quarterly', label: 'Pay Quarterly',  badge: 'Save 15%' },
  { key: 'annual',    label: 'Pay Annually',   badge: 'Save 40%' },
]

const COMPARISON_ROWS = [
  { category: 'Credits & Generation' },
  { label: 'Fast Credits /month',         values: ['5/day','200','500','850','1,400'] },
  { label: 'Relax Credits',               values: ['✓','✓ 600+','✓ 600+','✓ 600+','✓ 600+'], check: [false,true,true,true,true] },
  { label: 'First creation each day free',values: ['✓','✓','✓','✓','✓'], check: [true,true,true,true,true] },
  { label: 'Credits expire',              values: ['Daily','Never','Never','Never','Never'] },
  { category: 'AI Models' },
  { label: 'Basic image models (SDXL)',   values: ['✓','✓','✓','✓','✓'], check:[true,true,true,true,true] },
  { label: 'All PRO image models',        values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Basic video models',          values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'All video models',            values: ['✗','✗','✓','✓','✓'], check:[false,false,true,true,true] },
  { label: 'Unlimited models included',   values: ['✗','2 models','7 models','7 models','12 models'] },
  { category: 'Community & Features' },
  { label: 'No ads',                      values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'PRO badge on profile',        values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Advanced public search',      values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Search private creations',    values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Tip other creators',          values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Community fine-tuned models', values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Animate creations',           values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Skip the queue',              values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { category: 'Subscription Management' },
  { label: 'Pause subscription',          values: ['—','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Cancel any time',             values: ['—','✓','✓','✓','✓'], check:[false,true,true,true,true] },
  { label: 'Top up credits any time',     values: ['✗','✓','✓','✓','✓'], check:[false,true,true,true,true] },
]

export default function Pricing() {
  const showToast = useToast()
  const [billing, setBilling] = useState('annual')

  return (
    <div className="page">

      {/* ── HERO ───────────────────────────────────── */}
      <section className="section section-center" style={{ paddingBottom: 40 }}>
        <p className="section-label">NightCafe PRO</p>
        <h1 className="section-title">Bring your imagination to life</h1>
        <p className="section-subtitle">Unlock PRO models, skip the queue, and create without limits. Cancel any time.</p>

        {/* Billing toggle */}
        <div className="pricing-toggle">
          {BILLING_OPTS.map(({ key, label, badge }) => (
            <button
              key={key}
              className={`pricing-toggle-btn ${billing === key ? 'active' : ''}`}
              onClick={() => setBilling(key)}
            >
              {label}
              {badge && <span className="save-badge">{badge}</span>}
            </button>
          ))}
        </div>

        {/* Plan cards */}
        <div className="pricing-grid">
          {PRICING_PLANS.map(plan => (
            <div key={plan.id} className={`pricing-card ${plan.cardClass}`}>
              {plan.badge && (
                <div className={`pricing-badge ${plan.badgeCls}`}>{plan.badge}</div>
              )}
              <div className="pricing-tier">{plan.tier}</div>
              <div className="pricing-name">{plan.name}</div>
              <div className="pricing-tagline">{plan.tagline}</div>

              <div className="pricing-price">
                {plan.originals[billing] && (
                  <span className="price-original">{plan.originals[billing]}</span>
                )}
                <span className="price-amount">{plan.prices[billing]}</span>
                <span className="price-period"> USD/mo*</span>
              </div>
              <div className="pricing-billing">{plan.billings[billing]}</div>

              <button
                className={`btn ${plan.btnClass} pricing-cta`}
                onClick={() => showToast('Redirecting to checkout...', 'success')}
              >
                Upgrade Now
              </button>

              <div className="pricing-credits">{plan.credits}</div>

              <ul className="pricing-features">
                {plan.features.map(f => <li key={f}>{f}</li>)}
              </ul>

              <p className="pricing-cpp">{plan.cpp}</p>
            </div>
          ))}
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 24 }}>
          🎁 Buying as a gift?{' '}
          <a href="#packs" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
            Check out Gift Cards →
          </a>
        </p>
      </section>

      {/* ── TESTIMONIALS + PRESS ────────────────────── */}
      <div style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '60px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16, marginBottom: 40 }}>
            {[
              { text: '"Thank you for this, the experience I\'ve had today with NightCafe has given me a huge dopamine rush a lot like I received from the early days of the internet!"', author: '@Itsmetrenton' },
              { text: '"This is the most fun I\'ve had on the internet in a long long time. It\'s an absolute blast, I am blasting through credits and loving every new surprise."', author: 'u/DocJawbone', source: 'Reddit' },
            ].map(({ text, author, source }) => (
              <div key={author} className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">{text}</p>
                <div className="testimonial-author">{author}</div>
                {source && <div className="testimonial-source">{source}</div>}
              </div>
            ))}
          </div>

          {/* Press */}
          <div style={{ textAlign: 'center' }}>
            <p className="press-label">As Seen In</p>
            <div className="press-logos">
              {['TechCrunch','The Verge','Forbes','Wired','PCMag'].map(p => (
                <span key={p} className="press-logo">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── SECURE PAYMENT ─────────────────────────── */}
      <div className="section-sm" style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="secure-payment">
          {['🔒 Secure Payments','PCI compliant via Paddle','PayPal supported','Cancel any time','No hidden fees'].map(b => (
            <div key={b} className="payment-badge">{b}</div>
          ))}
        </div>
      </div>

      {/* ── CREDIT PACKS ───────────────────────────── */}
      <section className="section section-center" id="packs">
        <p className="section-label">No Subscription Needed</p>
        <h2 className="section-title">Fast Credit Packs</h2>
        <p className="section-subtitle">Buy fast credits with no ongoing commitments. Credit packs include limited-time access to PRO perks.</p>

        <div style={{ marginBottom: 24 }}>
          <button className="btn btn-ghost" onClick={() => showToast('Gift card mode selected!', 'success')}>
            🎁 Buy as a Gift
          </button>
        </div>

        <div className="credit-packs-grid">
          {CREDIT_PACKS.map(({ amount, bonus, price, cpp, featured }) => (
            <div key={amount} className="credit-pack">
              <div className="credit-pack-amount">{amount}</div>
              <div className="credit-pack-bonus">{bonus}</div>
              <div className="credit-pack-price">{price}</div>
              <div className="credit-pack-cpp">{cpp}</div>
              <button
                className={`btn ${featured ? 'btn-primary' : 'btn-outline'} btn-full`}
                onClick={() => showToast('Redirecting to checkout...', 'success')}
              >
                Buy
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMPARISON TABLE ───────────────────────── */}
      <div className="section-full" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="section-full-inner">
          <div className="section-center" style={{ marginBottom: 48 }}>
            <p className="section-label">Compare Plans</p>
            <h2 className="section-title">Feature Comparison</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Free</th>
                  <th>Hobbyist</th>
                  <th style={{ color: 'var(--accent)' }}>Enthusiast</th>
                  <th style={{ color: '#a78bfa' }}>Creator</th>
                  <th>Artist</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => {
                  if (row.category) {
                    return (
                      <tr key={i} className="feature-category">
                        <td colSpan={6}>{row.category}</td>
                      </tr>
                    )
                  }
                  return (
                    <tr key={i}>
                      <td>{row.label}</td>
                      {row.values.map((v, j) => (
                        <td key={j}>
                          {v === '✓' ? <span className="check">✓</span>
                           : v === '✗' ? <span className="cross">✗</span>
                           : v}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── FAQ ────────────────────────────────────── */}
      <section className="section section-center">
        <p className="section-label">Got Questions?</p>
        <h2 className="section-title">Pricing FAQs</h2>
        <div className="faq-list" style={{ textAlign: 'left', marginTop: 40 }}>
          {FAQS_PRICING.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="cta-section">
          <h2>Start creating for free today</h2>
          <p>Join 30 million creators. Free credits every day. No credit card required.</p>
          <div className="cta-actions">
            <Link to="/create" className="btn btn-primary btn-xl">🎨 Start Creating Free</Link>
            <Link to="/explore" className="btn btn-ghost btn-xl">Explore the Gallery</Link>
          </div>
        </div>
      </div>

      <BackToTop />
    </div>
  )
}
