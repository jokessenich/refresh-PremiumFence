import { FadeIn, CTABand } from '../components/shared'

const DIFFS = [
  { n: '01', t: 'Bespoke, Not Templated', d: 'Every site is designed from a blank canvas for your market, your services, and your positioning. No themes. No page builders. Hand-coded and fully custom.' },
  { n: '02', t: 'SEO Architecture Built In', d: 'Schema markup, semantic HTML, local SEO structure, service-area pages, and AI search optimization — engineered into the foundation, not bolted on after.' },
  { n: '03', t: 'Sub-Second Load Times', d: 'Our sites consistently score 95+ on Google PageSpeed. Fast sites rank higher, convert better, and signal quality before a visitor reads a single word.' },
  { n: '04', t: 'Conversion Engineering', d: 'Strategic CTA placement, trust signal hierarchy, and friction-free contact flows based on 1,200+ A/B tests across the trades industry.' },
  { n: '05', t: 'AI Search Optimized', d: 'Structured data, entity markup, and content architecture built for Google SGE, ChatGPT Search, and the next generation of how customers find contractors.' },
  { n: '06', t: 'Ongoing Performance', d: 'Monthly content updates, quarterly conversion audits, and real-time analytics dashboards. Your site improves every month, not just the month it launches.' },
]

const PROCESS = [
  { n: '01', t: 'Discovery', sub: 'Days 1–2', d: 'We audit your current site, analyze your top 5 local competitors, and map the conversion architecture for your specific market. You\'ll receive a strategy document before we touch a pixel.' },
  { n: '02', t: 'Design', sub: 'Days 3–6', d: 'Custom design composed for your brand. You review a full interactive prototype — every page, every section, every interaction — before a single line of production code is written.' },
  { n: '03', t: 'Build', sub: 'Days 7–12', d: 'Hand-coded with SEO architecture, structured data, performance optimization, and conversion engineering baked into every page. We test across 12 device configurations.' },
  { n: '04', t: 'Launch', sub: 'Days 13–14', d: 'Go live with monitoring, analytics, and a 30-day performance review. Then ongoing monthly optimization — content, speed, conversions — keeps you ahead permanently.' },
]

const TECH = [
  'Next.js', 'React', 'Vercel Edge Network', 'Structured Data / Schema.org',
  'Core Web Vitals Optimized', 'Mobile-First CSS', 'Global CDN Delivery',
  'WebP / AVIF Images', 'Lazy Loading', 'Google Analytics 4',
  'Lighthouse CI', 'WCAG Accessibility',
]

const TEAM = [
  { init: 'JM', name: 'James Mercer', role: 'Founder & Creative Director', desc: '12 years in digital design. Former agency creative director who left to build something more focused — and more honest.' },
  { init: 'SR', name: 'Sarah Reeves', role: 'Lead Developer', desc: 'Full-stack engineer with a performance obsession. Every site she ships scores 95+ on Lighthouse. No exceptions.' },
  { init: 'TK', name: 'Tom Kowalski', role: 'SEO Strategist', desc: 'Spent 8 years at a top SEO agency before specializing in local search for service businesses. Knows what actually moves rankings.' },
  { init: 'AL', name: 'Amy Liu', role: 'UX & Conversion Design', desc: 'Behavioral design specialist. Turns visitor psychology into button clicks, form fills, and phone calls.' },
  { init: 'RC', name: 'Ryan Carter', role: 'Content Strategist', desc: 'Former journalist turned content architect. Writes copy that sounds like a confident business owner, not a marketing brochure.' },
  { init: 'MN', name: 'Maria Novak', role: 'Client Success', desc: 'Your single point of contact from day one through every monthly optimization. Responsive, organized, and genuinely invested in your growth.' },
]

const DONT = [
  'Use templates or themes',
  'Outsource design or development',
  'Write generic contractor copy',
  'Build on WordPress or Wix',
  'Charge by the hour',
  'Disappear after launch',
]

export default function ApproachPage({ openModal }) {
  return (
    <>
      <div className="page-hero">
        <FadeIn><div className="sec-label">Our Approach</div></FadeIn>
        <FadeIn delay={0.1}><h1>Built different because <em>different</em> is the point.</h1></FadeIn>
        <FadeIn delay={0.2}>
          <p className="lead">
            Most fence company websites are built on templates, stuffed with stock photos,
            and optimized for the agency's workflow — not your results. We do the opposite.
          </p>
        </FadeIn>
      </div>
      <div className="divider" />

      {/* ═══ PHILOSOPHY ═══ */}
      <section className="sec">
        <div className="grid-2" style={{ gap: 48, alignItems: 'start' }}>
          <FadeIn>
            <div>
              <div className="sec-label">Philosophy</div>
              <h2 style={{
                fontFamily: 'var(--sf)', fontSize: 'clamp(26px,3vw,40px)',
                fontWeight: 400, lineHeight: 1.2, color: 'var(--t1)', marginBottom: 24,
              }}>
                Your website is your highest-performing salesperson. It should look and perform like it.
              </h2>
              <p style={{ fontSize: 15, color: 'var(--t2)', lineHeight: 1.8, fontWeight: 300, marginBottom: 20 }}>
                Every design decision we make serves conversion. Every line of code serves performance.
                Every word serves positioning. There's no decoration for decoration's sake — just
                disciplined craft in service of your growth.
              </p>
              <p style={{ fontSize: 15, color: 'var(--t2)', lineHeight: 1.8, fontWeight: 300 }}>
                We don't work with hundreds of fence companies. We work with the ones that understand
                the difference between having a website and having a competitive advantage.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--bdr)', padding: 'clamp(28px,3vw,44px)' }}>
              <h3 style={{ fontFamily: 'var(--sf)', fontSize: 20, fontWeight: 500, color: 'var(--t1)', marginBottom: 24 }}>
                What We Don't Do
              </h3>
              {DONT.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 0',
                  borderBottom: i < DONT.length - 1 ? '1px solid var(--bdr)' : 'none',
                }}>
                  <span style={{ color: 'var(--ac)', fontSize: 16, fontWeight: 300 }}>×</span>
                  <span style={{ fontSize: 14, color: 'var(--t2)', fontWeight: 300 }}>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ DIFFERENTIATORS ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)' }}>
        <FadeIn>
          <div className="sec-label">The Difference</div>
          <h2 className="sec-h">Six things we do that <em>nobody else</em> in this space does.</h2>
        </FadeIn>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 1, background: 'var(--bdr)', border: '1px solid var(--bdr)', marginTop: 40,
        }}>
          {DIFFS.map((d, i) => (
            <FadeIn key={i} delay={i * 0.06}>
              <div style={{ background: 'var(--bg2)', padding: 'clamp(28px,3vw,44px)', position: 'relative' }}>
                <div style={{
                  fontFamily: 'var(--sf)', fontSize: 48,
                  color: 'rgba(200,168,100,0.08)', position: 'absolute',
                  top: 20, right: 24, lineHeight: 1,
                }}>{d.n}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--t1)', marginBottom: 10 }}>{d.t}</div>
                <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, fontWeight: 300 }}>{d.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ PROCESS ═══ */}
      <section className="sec">
        <FadeIn>
          <div className="sec-label">Process</div>
          <h2 className="sec-h">Four steps. Fourteen days.</h2>
          <p className="sec-d">
            From first call to live website in two weeks. No bloated timelines,
            no scope creep, no mystery.
          </p>
        </FadeIn>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          borderTop: '1px solid var(--bdr)', borderBottom: '1px solid var(--bdr)',
        }}>
          {PROCESS.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{ padding: 'clamp(28px,2.5vw,40px)', borderRight: '1px solid var(--bdr)' }}>
                <div style={{ fontFamily: 'var(--sf)', fontSize: 56, color: 'rgba(200,168,100,0.07)', lineHeight: 1, marginBottom: 16 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: 'var(--ac)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>{s.sub}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--t1)', marginBottom: 10 }}>{s.t}</div>
                <p style={{ fontSize: 13, color: 'var(--t2)', lineHeight: 1.7, fontWeight: 300 }}>{s.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ TECH STACK ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)', paddingBottom: 'clamp(40px,6vh,80px)' }}>
        <FadeIn>
          <div className="sec-label">Technology</div>
          <h2 className="sec-h">Modern infrastructure, <em>measurable</em> results.</h2>
          <p className="sec-d">
            We build on the same technology stack used by the world's fastest websites —
            because your fence company deserves the same performance as a Fortune 500 brand.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {TECH.map((t, i) => (
              <span key={i} style={{
                padding: '9px 20px', background: 'var(--bg4)',
                border: '1px solid var(--bdr)', fontSize: 12,
                color: 'var(--t2)', letterSpacing: '0.06em',
              }}>{t}</span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ═══ TEAM ═══ */}
      <section className="sec">
        <FadeIn>
          <div className="sec-label">The Team</div>
          <h2 className="sec-h">Small team. <em>Outsized</em> results.</h2>
          <p className="sec-d">
            We're a focused studio of designers, developers, and strategists who chose
            to specialize in one industry and master it completely.
          </p>
        </FadeIn>
        <div className="grid-3" style={{ gap: 1, background: 'var(--bdr)', border: '1px solid var(--bdr)' }}>
          {TEAM.map((m, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div style={{ background: 'var(--bg)', padding: 'clamp(24px,2.5vw,36px)' }}>
                <div style={{
                  width: 56, height: 56, background: 'var(--bg4)',
                  border: '1px solid var(--bdr2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--sf)', fontSize: 20, color: 'var(--ac)',
                  marginBottom: 20,
                }}>{m.init}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--t1)', marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ac)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>{m.role}</div>
                <p style={{ fontSize: 13, color: 'var(--t2)', lineHeight: 1.7, fontWeight: 300 }}>{m.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTABand openModal={openModal} />
    </>
  )
}
