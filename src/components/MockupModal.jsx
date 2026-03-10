import { useState, useEffect } from 'react'
import { Arrow } from './shared'

export default function MockupModal({ open, close }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', website: '', revenue: '' })
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (open) setDone(false)
  }, [open])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  const up = (k, v) => setForm({ ...form, [k]: v })

  return (
    <div
      onClick={close}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--bdr2)',
          width: '100%', maxWidth: 520,
          padding: 'clamp(32px,4vw,48px)',
          position: 'relative',
          maxHeight: '90vh', overflowY: 'auto',
        }}
      >
        <button
          onClick={close}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: 'none', border: 'none',
            color: 'var(--t3)', fontSize: 26,
            cursor: 'pointer', lineHeight: 1,
          }}
        >
          ×
        </button>

        {!done ? (
          <>
            <div className="sec-label">Free Mockup</div>
            <h3 style={{
              fontFamily: 'var(--sf)', fontSize: 26,
              fontWeight: 400, color: 'var(--t1)', marginBottom: 8,
            }}>
              See your new site.
            </h3>
            <p style={{
              fontSize: 14, color: 'var(--t2)',
              marginBottom: 28, lineHeight: 1.6,
            }}>
              We'll design a custom mockup for your fence company — delivered
              within 3 business days. No cost, no obligation.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { k: 'name', l: 'Your Name', p: 'John Smith' },
                { k: 'email', l: 'Email', p: 'john@yourfencecompany.com', t: 'email' },
                { k: 'company', l: 'Company Name', p: 'Smith Fence Co.' },
                { k: 'website', l: 'Current Website (if any)', p: 'www.smithfence.com' },
              ].map(f => (
                <div className="field" key={f.k}>
                  <label>{f.l}</label>
                  <input
                    type={f.t || 'text'}
                    placeholder={f.p}
                    value={form[f.k]}
                    onChange={e => up(f.k, e.target.value)}
                  />
                </div>
              ))}

              <div className="field">
                <label>Annual Revenue Range</label>
                <select
                  value={form.revenue}
                  onChange={e => up('revenue', e.target.value)}
                  style={{ color: form.revenue ? 'var(--t1)' : 'var(--t3)' }}
                >
                  <option value="">Select range</option>
                  <option value="500k">$500K – $1M</option>
                  <option value="1m">$1M – $3M</option>
                  <option value="3m">$3M – $5M</option>
                  <option value="5m">$5M+</option>
                </select>
              </div>

              <button
                className="btn btn-p"
                onClick={() => setDone(true)}
                style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}
              >
                Request My Free Mockup <Arrow />
              </button>

              <p style={{ fontSize: 12, color: 'var(--t3)', textAlign: 'center' }}>
                No credit card required. Delivered in 3 business days.
              </p>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '28px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 16, color: 'var(--ac)' }}>✓</div>
            <h3 style={{
              fontFamily: 'var(--sf)', fontSize: 26,
              fontWeight: 400, color: 'var(--t1)', marginBottom: 12,
            }}>
              We're on it.
            </h3>
            <p style={{
              fontSize: 15, color: 'var(--t2)', lineHeight: 1.7,
              maxWidth: 360, margin: '0 auto 24px',
            }}>
              Your custom mockup is being designed. Expect it in your inbox
              within 3 business days.
            </p>
            <button className="btn btn-s" onClick={close}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
