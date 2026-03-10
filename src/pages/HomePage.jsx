import { FadeIn, Arrow, ArrowLong, CTABand } from '../components/shared'

const MARQUEE = [
  'Custom-Coded Websites', 'Schema Markup', 'Core Web Vitals',
  'Mobile-First', 'AI Search Ready', 'Conversion-Engineered',
  'Custom-Coded Websites', 'Schema Markup', 'Core Web Vitals',
  'Mobile-First', 'AI Search Ready', 'Conversion-Engineered',
]

const SERVICES = [
  {
    icon: '◇', title: 'Custom Website Design',
    desc: 'Bespoke layouts designed from blank canvas for your brand, market, and services. No themes, no page builders.',
  },
  {
    icon: '△', title: 'SEO & Local Search',
    desc: 'Schema markup, service-area pages, and content architecture built for Google, AI search, and Maps visibility.',
  },
  {
    icon: '○', title: 'Conversion Engineering',
    desc: 'Strategic CTA placement, trust signal hierarchy, and friction-free contact flows that turn visitors into calls.',
  },
]

const CASE_STUDIES = [
  { name: 'Summit Fence Co.', loc: 'Denver, CO', leads: '+218%', speed: '97' },
  { name: 'Iron Rail Fencing', loc: 'Austin, TX', leads: '+340%', speed: '98' },
]

export default function HomePage({ openModal, go }) {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: 'clamp(120px,15vh,200px) clamp(24px,8vw,160px) clamp(80px,10vh,140px)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 50% at 80% 20%, rgba(200,168,100,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 10% 80%, rgba(200,168,100,0.03) 0%, transparent 60%)',
        }} />
        {[{ left: '8vw' }, { right: '8vw' }].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: 0, bottom: 0, width: 1, background: 'var(--bdr)', pointerEvents: 'none', ...s }} />
        ))}

        <FadeIn>
          <div style={{
            fontSize: 12, fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase',
            color: 'var(--ac)', marginBottom: 32, display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <span style={{ width: 40, height: 1, background: 'var(--ac)', display: 'inline-block' }} />
            Websites for Fence Contractors
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 style={{
            fontFamily: 'var(--sf)', fontSize: 'clamp(42px,6.5vw,88px)',
            fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.02em',
            maxWidth: 900, marginBottom: 32,
          }}>
            Your website should close before your crew{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--ac)' }}>arrives.</em>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{
            fontSize: 'clamp(16px,1.4vw,19px)', fontWeight: 300,
            lineHeight: 1.7, color: 'var(--t2)', maxWidth: 560, marginBottom: 48,
          }}>
            We build websites that make established fence companies look like the obvious
            choice in their market — engineered to rank, designed to convert, and crafted
            to feel unmistakably premium.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button className="btn btn-p" onClick={openModal}>
              Request a Free Mockup <Arrow />
            </button>
            <button className="btn btn-s" onClick={() => { go('work'); window.scrollTo({ top: 0, behavior: 'auto' }) }}>
              View Transformations
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.45}>
          <div className="stat-bar" style={{ marginTop: 'clamp(60px,8vh,100px)' }}>
            {[
              { n: '3.2×', l: 'Avg. lead increase' },
              { n: '96', l: 'Google PageSpeed score' },
              { n: '14', l: 'Day build timeline' },
              { n: '100%', l: 'Custom coded' },
            ].map((s, i) => (
              <div className="stat" key={i}>
                <div className="num">{s.n}</div>
                <div className="lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <div className="mq-wrap">
        <div className="mq-track">
          {MARQUEE.map((m, i) => (
            <span key={i} className="mq-item">
              {m} <span className="mq-dot">&nbsp;◆&nbsp;</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══ SERVICES ═══ */}
      <section className="sec">
        <FadeIn>
          <div className="sec-label">What We Build</div>
          <h2 className="sec-h">Websites that work as hard as <em>you do.</em></h2>
          <p className="sec-d">
            Every site is custom-coded, conversion-engineered, and built on modern
            architecture that ranks — not a template with your logo swapped in.
          </p>
        </FadeIn>
        <div className="grid-3">
          {SERVICES.map((s, i) => (
            <FadeIn delay={i * 0.1} key={i}>
              <div className="card" style={{ padding: 'clamp(28px,3vw,44px)' }}>
                <div style={{ fontSize: 28, color: 'var(--ac)', marginBottom: 20, fontFamily: 'var(--sf)' }}>{s.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--t1)', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, fontWeight: 300, marginBottom: 20 }}>{s.desc}</p>
                <button className="btn btn-t" onClick={() => { go('approach'); window.scrollTo({ top: 0, behavior: 'auto' }) }}>
                  Learn more <ArrowLong />
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ FEATURED WORK ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)' }}>
        <FadeIn>
          <div className="sec-label">Recent Work</div>
          <h2 className="sec-h">From overlooked to <em>first call.</em></h2>
          <p className="sec-d">Real fence companies, rebuilt from the ground up.</p>
        </FadeIn>
        <div className="grid-2">
          {CASE_STUDIES.map((c, i) => (
            <FadeIn delay={i * 0.1} key={i}>
              <div className="card" style={{ overflow: 'hidden' }}>
                <div style={{
                  height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `linear-gradient(135deg, ${i === 0 ? '#1c1b17' : '#17191c'} 0%, #2a2820 100%)`,
                }}>
                  <div style={{
                    width: '70%', height: '70%', borderRadius: 6,
                    background: 'linear-gradient(160deg, #222018, #1a1915)',
                    border: '1px solid rgba(200,168,100,0.15)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
                    overflow: 'hidden',
                  }}>
                    <div style={{ height: 24, background: 'rgba(200,168,100,0.08)', borderBottom: '1px solid rgba(200,168,100,0.1)' }} />
                    <div style={{ padding: 12 }}>
                      <div style={{ width: '60%', height: 8, background: 'var(--ac)', opacity: 0.4, borderRadius: 1, marginBottom: 8 }} />
                      <div style={{ width: '40%', height: 6, background: 'var(--bdr2)', borderRadius: 1, marginBottom: 16 }} />
                      <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ flex: 1, height: 40, background: 'rgba(200,168,100,0.06)', borderRadius: 2 }} />
                        <div style={{ flex: 1, height: 40, background: 'rgba(200,168,100,0.06)', borderRadius: 2 }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '24px 28px' }}>
                  <h3 style={{ fontFamily: 'var(--sf)', fontSize: 20, fontWeight: 500, marginBottom: 4 }}>{c.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--t3)', marginBottom: 16 }}>{c.loc}</p>
                  <div style={{ display: 'flex', gap: 24, paddingTop: 16, borderTop: '1px solid var(--bdr)' }}>
                    <div>
                      <div style={{ fontFamily: 'var(--sf)', fontSize: 22, color: 'var(--ac)' }}>{c.leads}</div>
                      <div style={{ fontSize: 11, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Leads</div>
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--sf)', fontSize: 22, color: 'var(--ac)' }}>{c.speed}</div>
                      <div style={{ fontSize: 11, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>PageSpeed</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <div style={{ marginTop: 40 }}>
            <button className="btn btn-t" onClick={() => { go('work'); window.scrollTo({ top: 0, behavior: 'auto' }) }}>
              View all case studies <ArrowLong />
            </button>
          </div>
        </FadeIn>
      </section>

      {/* ═══ TESTIMONIAL HIGHLIGHT ═══ */}
      <section className="sec">
        <FadeIn>
          <div style={{ maxWidth: 700 }}>
            <div style={{ fontSize: 14, color: 'var(--ac)', letterSpacing: 4, marginBottom: 28 }}>★ ★ ★ ★ ★</div>
            <blockquote style={{
              fontFamily: 'var(--sf)', fontSize: 'clamp(22px,2.5vw,34px)',
              fontWeight: 400, fontStyle: 'italic', color: 'var(--t1)',
              lineHeight: 1.45, marginBottom: 28,
            }}>
              "Our old site looked like every other fence company. Now customers call
              expecting to pay premium prices. It changed the entire sales conversation."
            </blockquote>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, background: 'var(--bg4)', border: '1px solid var(--bdr2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--sf)', fontSize: 17, color: 'var(--ac)',
              }}>DC</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>David Chen</div>
                <div style={{ fontSize: 13, color: 'var(--t3)' }}>Pacific Fence & Rail · Portland, OR</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <CTABand openModal={openModal} />
    </>
  )
}
