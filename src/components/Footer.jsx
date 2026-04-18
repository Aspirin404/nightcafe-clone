import { Link } from 'react-router-dom'

const COLS = [
  {
    title: 'Create',
    links: [
      { to: '/create',          label: 'Create Image'     },
      { to: '/create?mode=video',     label: 'Create Video'     },
      { to: '/create?mode=character', label: 'Create Character' },
      { to: '/create?mode=edit',      label: 'Edit Image'       },
    ],
  },
  {
    title: 'Explore',
    links: [
      { to: '/explore',           label: 'Gallery'    },
      { to: '/explore?q=hottest', label: 'Hot'        },
      { to: '/explore?q=new',     label: 'New'        },
      { to: '/#challenges',       label: 'Challenges' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '#', label: 'About Us' },
      { to: '#', label: 'Blog'     },
      { to: '#', label: 'Press'    },
      { to: '#', label: 'Careers'  },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '#', label: 'Terms of Service' },
      { to: '#', label: 'Privacy Policy'   },
      { to: '#', label: 'Refund Policy'    },
      { to: '#', label: 'Cookie Policy'    },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="nav-logo" style={{ fontSize: 18 }}>
            <div className="nav-logo-icon">🌙</div>
            NightCafe
          </Link>
          <p>The original AI Art Generator. Founded in 2019. Trusted by 30M+ creators worldwide.</p>
          <div className="footer-social">
            {['💬','🐦','📸','🔴','▶️'].map((icon, i) => (
              <div key={i} className="social-icon" title="Social">{icon}</div>
            ))}
          </div>
        </div>

        {COLS.map(({ title, links }) => (
          <div key={title} className="footer-col">
            <h4>{title}</h4>
            <ul>
              {links.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© 2019–2026 NightCafe Studio. All rights reserved.</p>
        <p>Founded in 2019 · The Original Text-to-Image AI Generator</p>
      </div>
    </footer>
  )
}
