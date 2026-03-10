import { useState } from 'react'
import { FadeIn, Arrow, CTABand } from '../components/shared'

const PLANS = [
  {
    tier: 'Foundation', name: 'Market Ready', featured: false,
    desc: 'For established fence companies ready to replace their template site with something that actually converts.',
    price: '$297', period: '/month', setup: '$1,500 one-time build fee',
    features: [
      'Custom-designed 5–7 page website',
      'Mobile-first, hand-coded build',
      'On-page SEO & schema markup',
      'Google Business Profile optimization',
      'Contact form & click-to-call integration',
      'Monthly performance report',
      'Hosting, SSL & security included',
      '48-hour response SLA',
    ],
    cta: 'Get Started',
  },
  {
    tier: 'Growth', name: 'Market Leader', featured: true,
    desc: 'For ambitious contractors ready to be perceived as the premium choice in their service area.',
    price: '$597', period: '/month', setup: '$2,500 one-time build fee',
    features: [
      'Custom-designed 10–15 page website',
      'Advanced SEO architecture & strategy',
      'Service area & material-specific pages',
      'Conversion-optimized quote funnel',
      'AI search optimization & entity markup',
      'Monthly content & SEO updates',
      'Quarterly conversion audit',
      'Analytics dashboard with lead tracking',
      'Priority support — same-day response',
      'Review integration & social proof system',
    ],
    cta: 'Request Free Mockup',
  },
  {
    tier: 'Enterprise', name: 'Market Dominant', featured: false,
    desc: 'For multi-location or high-revenue fence companies that want complete digital authority in their region.',
    price: '$997', period: '/month', setup: 'Custom build fee',
    features: [
      'Unlimited custom pages',
      'Multi-location SEO strategy',
      'Dedicated content writer',
      'Advanced analytics & call tracking',
      'CRM & scheduling integration',
      'Bi-weekly optimization sprints',
      'Competitor monitoring dashboard',
      'Dedicated account strategist',
      'Review generation system',
      'Quarterly strategy sessions',
    ],
    cta: 'Contact Us',
  },
]

const COMPARISON = [
  { label: 'Code Quality', diy: 'Template', gen: 'WordPress theme', bfw: 'Hand-coded' },
  { label: 'PageSpeed', diy: '50–65', gen: '60–75', bfw: '95+' },
  { label: 'SEO Strategy', diy: 'Basic plugins', gen: 'Cookie-cutter', bfw: 'Custom architecture' },
  { label: 'AI Search Ready', diy: 'No', gen: 'No', bfw: 'Yes — entity markup' },
  { label: 'Ongoing Updates', diy: 'DIY', gen: 'Hourly billing', bfw: 'Included monthly' },
  { label: 'Conversion Focus', diy: 'None', gen: 'Minimal', bfw: 'A/B tested' },
  { label: 'Industry Expertise', diy: 'None', gen: 'General', bfw: 'Fence-specific' },
  { label: 'Time to Launch', diy: 'Weeks (DIY)', gen: '6–12 weeks', bfw: '14 days' },
]

const FAQS = [
  { q: 'Is there a contract or commitment?', a: 'Our build fees are one-time. Monthly plans are billed month-to-month after an initial 6-month commitment — enough time for SEO to gain traction and for you to see real results. After that, you stay because it\'s working, not because you\'re locked in.' },
  { q: 'Do I own my website?', a: 'You own your domain, your content, your images, and your brand assets — always. The custom code is licensed to you for as long as you\'re an active client. If you leave, we\'ll help you transition smoothly.' },
  { q: 'What if I already have a website?', a: 'Most of our clients come to us with an existing site. We\'ll audit it, identify what\'s working, and build something entirely new that incorporates your best content while fixing everything that\'s holding you back.' },
  { q: 'How is this different from a $49/month website builder?', a: 'Template builders give you a template. We give you a competitive advantage. Custom code, custom design, real SEO architecture, and ongoing optimization — the difference shows up in your search rankings, your lead quality, and your close rate.' },
  { q: 'Can you integrate with my CRM or scheduling tool?', a: 'Yes. We integrate with all major CRMs (HubSpot, Jobber, Salesforce), scheduling tools (Calendly, Acuity), and lead management systems. If your fence company uses it, we can connect it.' },
  { q: 'What does "ongoing optimization" actually mean?', a: 'It means your site gets better every month. We add content, refine conversion elements, monitor PageSpeed, update schema markup, and review analytics to find new opportunities. It\'s not maintenance — it\'s active improvement.' },
]

function FAQItem({ q, a, delay }) {
  const [open, setOpen] = useState(false)
  return (
    <FadeIn delay={delay}>
      <div style={{ borderBottom: '1px solid var(--bdr)' }}>
        <button onClick={() => setOpen(!open)} style={{
          width: '100%', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', padding: '20px 0', background: 'none',
          border: 'none', cursor: 'pointer', textAlign: 'left',
        }}>
          <span style={{ fontSize: 16, fontWeight: 500, color: 'var(--t1)', paddingRight: 20 }}>{q}</span>
          <span style={{
            color: 'var(--ac)', fontSize: 20, fontWeight: 300,
            transition: 'transform 0.3s',
            transform: open ? 'rotate(45deg)' : 'rotate(0)',
            flexShrink: 0,
          }}>+</span>
        </button>
        <div style={{
          maxHeight: open ? 300 : 0, overflow: 'hidden',
          transition: 'max-height 0.4s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.75, fontWeight: 300, paddingBottom: 20 }}>{a}</p>
        </div>
      </div>
    </FadeIn>
  )
}

export default function PricingPage({ openModal }) {
  return (
    <>
      <div className="page-hero">
        <FadeIn><div className="sec-label">Pricing</div></FadeIn>
        <FadeIn delay={0.1}><h1>Transparent pricing. <em>No</em> surprises.</h1></FadeIn>
        <FadeIn delay={0.2}>
          <p className="lead">
            Every package includes custom design, hand-coded development, SEO architecture,
            and ongoing optimization. Pick the scope that fits your growth.
          </p>
        </FadeIn>
      </div>
      <div className="divider" />

      {/* ═══ PRICING CARDS ═══ */}
      <section className="sec">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, alignItems: 'start' }}>
          {PLANS.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div style={{
                background: p.featured
                  ? 'linear-gradient(170deg, var(--bg3) 0%, rgba(200,168,100,0.04) 100%)'
                  : 'var(--bg3)',
                border: `1px solid ${p.featured ? 'var(--ac)' : 'var(--bdr)'}`,
                padding: 'clamp(32px,3vw,48px)',
                position: 'relative', transition: 'all 0.4s ease',
              }}>
                {p.featured && (
                  <div style={{
                    position: 'absolute', top: -1, left: 32, right: 32,
                    textAlign: 'center', padding: '6px 0',
                    background: 'var(--ac)', color: 'var(--bg)',
                    fontSize: 10, fontWeight: 600,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                  }}>Most Popular</div>
                )}
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ac)', marginBottom: 10 }}>{p.tier}</div>
                <div style={{ fontFamily: 'var(--sf)', fontSize: 26, fontWeight: 500, color: 'var(--t1)', marginBottom: 10 }}>{p.name}</div>
                <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.6, marginBottom: 28, fontWeight: 300 }}>{p.desc}</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--sf)', fontSize: 42, fontWeight: 400, color: 'var(--t1)', lineHeight: 1 }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: 'var(--t3)', fontWeight: 300 }}>{p.period}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--t2)', marginBottom: 32, paddingBottom: 28, borderBottom: '1px solid var(--bdr)' }}>{p.setup}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginBottom: 36 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ fontSize: 14, color: 'var(--t2)', display: 'flex', alignItems: 'flex-start', gap: 12, lineHeight: 1.5 }}>
                      <span style={{
                        width: 16, minWidth: 16, height: 16,
                        border: '1px solid var(--ac2)',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        marginTop: 2, background: 'rgba(200,168,100,0.06)',
                        fontSize: 9, color: 'var(--ac)',
                      }}>✓</span>
                      {f}
                    </div>
                  ))}
                </div>
                <button
                  className={`btn ${p.featured ? 'btn-p' : 'btn-s'}`}
                  onClick={openModal}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {p.cta} {p.featured && <Arrow />}
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ COMPARISON TABLE ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)' }}>
        <FadeIn>
          <div className="sec-label">Comparison</div>
          <h2 className="sec-h">How we compare to the <em>alternatives.</em></h2>
          <p className="sec-d">We're not the cheapest option. We're the one that actually works.</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ overflowX: 'auto' }}>
            <table className="comp-table">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--bdr)' }}>
                  <th></th>
                  <th>DIY Builders</th>
                  <th>Generic Agencies</th>
                  <th className="highlight">Better Fence Website</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((r, i) => (
                  <tr key={i}>
                    <td>{r.label}</td>
                    <td>{r.diy}</td>
                    <td>{r.gen}</td>
                    <td className="highlight">{r.bfw}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="sec">
        <FadeIn>
          <div className="sec-label">Common Questions</div>
          <h2 className="sec-h" style={{ marginBottom: 48 }}>No fine print. Just <em>clarity.</em></h2>
        </FadeIn>
        <div style={{ maxWidth: 720 }}>
          {FAQS.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} delay={i * 0.05} />
          ))}
        </div>
      </section>

      <CTABand openModal={openModal} />
    </>
  )
}
