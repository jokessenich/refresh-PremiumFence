import { useState } from 'react'

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'clients', label: 'Clients' },
]

export default function Nav({ page, go, scrolled, openModal }) {
  const [mob, setMob] = useState(false)

  const nav = (p) => {
    go(p)
    setMob(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => nav('home')}>
          <div className="mark">B</div>
          Better Fence Website
        </div>

        <ul className="nav-links desktop">
          {PAGES.filter(p => p.id !== 'home').map(p => (
            <li key={p.id}>
              <button
                className={`nav-link ${page === p.id ? 'active' : ''}`}
                onClick={() => nav(p.id)}
              >
                {p.label}
              </button>
            </li>
          ))}
          <li>
            <button
              className="btn btn-p"
              style={{ padding: '10px 22px', fontSize: '11.5px' }}
              onClick={openModal}
            >
              Request Mockup
            </button>
          </li>
        </ul>

        <button className="mobile-toggle" onClick={() => setMob(!mob)}>
          {mob ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          )}
        </button>
      </nav>

      {mob && (
        <div className="mobile-menu">
          {PAGES.map(p => (
            <button
              key={p.id}
              className={`nav-link ${page === p.id ? 'active' : ''}`}
              onClick={() => nav(p.id)}
            >
              {p.label}
            </button>
          ))}
          <button
            className="btn btn-p"
            style={{ marginTop: 12 }}
            onClick={() => { setMob(false); openModal() }}
          >
            Request Mockup
          </button>
        </div>
      )}
    </>
  )
}
