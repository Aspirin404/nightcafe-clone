import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useToast } from './Toast'

const LINKS = [
  { to: '/explore',   label: 'Explore'    },
  { to: '/create',    label: 'Create'     },
  { to: '/#challenges', label: 'Challenges' },
  { to: '/#community',  label: 'Community'  },
  { to: '/pricing',   label: 'Pricing'    },
]

export default function Navbar() {
  const showToast = useToast()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="nav-logo">
          <div className="nav-logo-icon">🌙</div>
          NightCafe
        </Link>

        <div className="nav-links">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => showToast('Login coming soon!', 'success')}>
            Log In
          </button>
          <button className="btn btn-primary" onClick={() => showToast('Sign up coming soon!', 'success')}>
            Sign Up Free
          </button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <div className="mobile-menu-actions">
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { showToast('Login coming soon!', 'success'); setMenuOpen(false) }}>Log In</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { showToast('Sign up coming soon!', 'success'); setMenuOpen(false) }}>Sign Up</button>
        </div>
      </div>
    </>
  )
}
