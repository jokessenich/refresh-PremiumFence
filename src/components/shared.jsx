import { useState, useEffect, useRef } from 'react'

/* ═══ INTERSECTION OBSERVER HOOK ═══ */
export function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ═══ FADE IN ANIMATION WRAPPER ═══ */
export function FadeIn({ children, delay = 0, className = '', y = 36 }) {
  const [ref, visible] = useInView(0.08)
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

/* ═══ ICONS ═══ */
export const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

export const ArrowLong = () => (
  <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M0 6h18M14 1l5 5-5 5" />
  </svg>
)

/* ═══ CTA BAND (reusable across pages) ═══ */
export function CTABand({ openModal }) {
  return (
    <section
      className="sec"
      style={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg2) 50%, var(--bg) 100%)',
        padding: 'clamp(100px,14vh,180px) clamp(24px,8vw,160px)',
      }}
    >
      <FadeIn>
        <div className="sec-label" style={{ textAlign: 'center' }}>Ready?</div>
        <h2 className="sec-h" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 20px' }}>
          See what your website <em>should</em> look like.
        </h2>
        <p style={{
          fontSize: 16, color: 'var(--t2)', maxWidth: 480, margin: '0 auto 40px',
          fontWeight: 300, lineHeight: 1.7, textAlign: 'center',
        }}>
          Request a free mockup of your new site — designed specifically for your company, your market, and your services.
        </p>
        <button className="btn btn-p" onClick={openModal} style={{ fontSize: 13, padding: '18px 44px' }}>
          Request Your Free Mockup <Arrow />
        </button>
        <p style={{ marginTop: 16, fontSize: 13, color: 'var(--t3)' }}>
          Typically delivered within 3 business days
        </p>
      </FadeIn>
    </section>
  )
}

/* ═══ BROWSER MOCKUP (reusable visual) ═══ */
export function BrowserMockup({ color = '#1c1b17', size = 'md' }) {
  const scale = size === 'lg' ? 1 : 0.85
  return (
    <div style={{
      width: `${70 * scale}%`, maxWidth: 320 * scale,
      aspectRatio: '4/3', borderRadius: 6,
      background: 'linear-gradient(160deg, #222018, #1a1915)',
      border: '1px solid rgba(200,168,100,0.15)',
      boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        height: 22, background: 'rgba(200,168,100,0.08)',
        borderBottom: '1px solid rgba(200,168,100,0.1)',
        display: 'flex', alignItems: 'center', padding: '0 8px', gap: 4,
      }}>
        {[0.2, 0.15, 0.1].map((o, i) => (
          <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: `rgba(200,168,100,${o})` }} />
        ))}
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ width: '55%', height: 10, background: 'var(--ac)', opacity: 0.35, borderRadius: 1, marginBottom: 8 }} />
        <div style={{ width: '35%', height: 6, background: 'var(--bdr2)', borderRadius: 1, marginBottom: 20 }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[1, 2, 3, 4].map(n => (
            <div key={n} style={{ height: 36, background: 'rgba(200,168,100,0.05)', borderRadius: 2, border: '1px solid rgba(200,168,100,0.06)' }} />
          ))}
        </div>
        <div style={{ width: '45%', height: 24, background: 'var(--ac)', opacity: 0.2, borderRadius: 2 }} />
      </div>
    </div>
  )
}
