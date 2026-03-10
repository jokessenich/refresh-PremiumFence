import { FadeIn, CTABand, BrowserMockup } from '../components/shared'

const STUDIES = [
  {
    name: 'Summit Fence Co.', loc: 'Denver, CO', color: '#1c1b17',
    desc: 'A 15-year-old company with strong word-of-mouth but zero digital presence. Their dated template site was losing them every online lead to newer competitors who simply looked more professional.',
    result: 'From invisible to dominant — 218% more qualified leads within 90 days. Their average project value increased by $2,400 as the site attracted homeowners willing to invest in quality.',
    leads: '+218%', speed: '97', time: '12 days',
  },
  {
    name: 'Iron Rail Fencing', loc: 'Austin, TX', color: '#17191c',
    desc: 'Fast-growing company stuck with a generic WordPress theme that didn\'t reflect their craftsmanship or premium positioning. Leads were high-volume but low-quality — price shoppers, not project-ready homeowners.',
    result: 'Phone calls quadrupled, but more importantly, the quality shifted. Homeowners were calling with budgets, not fishing for the lowest bid. Close rate jumped from 22% to 41%.',
    leads: '+340%', speed: '98', time: '10 days',
  },
  {
    name: 'Precision Fence & Gate', loc: 'Charlotte, NC', color: '#191c17',
    desc: 'Multi-crew operation doing $2M+/year but their website looked like a solo operator. Competitors with half the experience were winning the first impression online.',
    result: 'Repositioned as the premium choice in Charlotte. Average job value increased 35%, and they were able to raise prices 15% with zero pushback — the site set the expectation.',
    leads: '+185%', speed: '95', time: '14 days',
  },
  {
    name: 'Heritage Fence Works', loc: 'Nashville, TN', color: '#1c1917',
    desc: 'Family-owned since 1998 with an impeccable reputation but a website built in 2014. They were losing commercial bids because property managers couldn\'t take them seriously online.',
    result: 'Landed their first $120K commercial contract within 60 days of launch. The site\'s professionalism opened an entirely new revenue stream they\'d been chasing for years.',
    leads: '+290%', speed: '96', time: '11 days',
  },
  {
    name: 'Pacific Fence & Rail', loc: 'Portland, OR', color: '#171c19',
    desc: 'High-end residential specialist whose old site undersold their work. They were competing on price when they should have been competing on craftsmanship and materials.',
    result: 'Completely eliminated price-shopper inquiries. Every lead that comes through the site now expects premium pricing. They stopped giving free estimates to unqualified buyers.',
    leads: '+155%', speed: '99', time: '13 days',
  },
  {
    name: 'Patriot Fence Co.', loc: 'Richmond, VA', color: '#19171c',
    desc: 'Three-location operation that needed one cohesive brand experience. Three separate websites, three different looks, no consistency. Confusing for customers and impossible to manage.',
    result: 'Unified brand across all locations with location-specific SEO. Organic traffic up 420% combined. Now expanding to a fourth location with the digital infrastructure to support it.',
    leads: '+420%', speed: '97', time: '18 days',
  },
]

export default function WorkPage({ openModal }) {
  return (
    <>
      <div className="page-hero">
        <FadeIn><div className="sec-label">Our Work</div></FadeIn>
        <FadeIn delay={0.1}><h1>Every project is a <em>transformation.</em></h1></FadeIn>
        <FadeIn delay={0.2}>
          <p className="lead">
            Not a redesign. Not a refresh. A fundamental shift in how your market perceives
            your company — built one pixel, one line of code, one strategic decision at a time.
          </p>
        </FadeIn>
      </div>
      <div className="divider" />

      {/* RESULTS BAR */}
      <section className="sec" style={{ paddingBottom: 0 }}>
        <FadeIn>
          <div className="stat-bar" style={{ borderTop: 'none', paddingTop: 0 }}>
            {[
              { n: '40+', l: 'Fence companies transformed' },
              { n: '3.2×', l: 'Average lead increase' },
              { n: '96+', l: 'Average PageSpeed score' },
              { n: '14', l: 'Average days to launch' },
            ].map((s, i) => (
              <div className="stat" key={i}>
                <div className="num">{s.n}</div>
                <div className="lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* CASE STUDIES */}
      <section className="sec">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {STUDIES.map((s, i) => (
            <FadeIn key={i} delay={0.05}>
              <div className="card case-study-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
                <div style={{
                  background: `linear-gradient(135deg, ${s.color} 0%, #2a2820 100%)`,
                  minHeight: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40,
                }}>
                  <BrowserMockup color={s.color} size="lg" />
                </div>
                <div style={{ padding: 'clamp(28px,3vw,48px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--t3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{s.loc}</div>
                  <h3 style={{ fontFamily: 'var(--sf)', fontSize: 'clamp(22px,2vw,30px)', fontWeight: 500, color: 'var(--t1)', marginBottom: 16 }}>{s.name}</h3>
                  <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, fontWeight: 300, marginBottom: 16 }}>{s.desc}</p>
                  <p style={{ fontSize: 14, color: 'var(--t1)', lineHeight: 1.7, fontWeight: 400, marginBottom: 24 }}>{s.result}</p>
                  <div style={{ display: 'flex', gap: 28, paddingTop: 20, borderTop: '1px solid var(--bdr)' }}>
                    {[
                      { v: s.leads, l: 'Leads' },
                      { v: s.speed, l: 'PageSpeed' },
                      { v: s.time, l: 'Built in' },
                    ].map((m, j) => (
                      <div key={j}>
                        <div style={{ fontFamily: 'var(--sf)', fontSize: 24, color: 'var(--ac)', lineHeight: 1 }}>{m.v}</div>
                        <div style={{ fontSize: 11, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>{m.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTABand openModal={openModal} />
    </>
  )
}
